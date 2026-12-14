/**
 * Genera el ZIP de despliegue con atributos Unix correctos.
 *
 * ¿Por qué no usar Compress-Archive ni git archive?
 * En Windows escriben las entradas como MS-DOS (made by = 0), sin bits de permiso
 * (mode = 000) y a veces con separador "\". Al descomprimir en Linux, ciertas
 * herramientas aplican mode 000 a los directorios y el build de Next falla con:
 *   EACCES: permission denied, scandir '.../src/app/api/tour-status'
 *
 * Este script escribe un ZIP estándar: rutas con "/", made by = Unix (0x0314),
 * directorios 0755 y archivos 0644.
 *
 * Uso: npm run zip
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = process.cwd();
const outFile = path.join(root, 'freetour-santiago.zip');

// Todo lo que necesita el servidor para instalar y compilar.
const items = [
  'src',
  'public',
  'hostinger-backend',
  'package.json',
  'package-lock.json',
  'next.config.mjs',
  'postcss.config.mjs',
  'tailwind.config.ts',
  'tsconfig.json',
  'next-env.d.ts',
  'eslint.config.mjs',
  'server.js',
  '.gitignore',
  'README.md',
  'DEPLOY_HOSTINGER.md',
];

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

const entries = [];
function walk(p) {
  const stat = fs.statSync(p);
  const rel = path.relative(root, p).split(path.sep).join('/');
  if (stat.isDirectory()) {
    entries.push({ name: rel + '/', dir: true });
    for (const child of fs.readdirSync(p).sort()) walk(path.join(p, child));
  } else {
    entries.push({ name: rel, dir: false, file: p, mtime: stat.mtime });
  }
}

for (const item of items) {
  const p = path.join(root, item);
  if (!fs.existsSync(p)) {
    console.warn('AVISO: falta', item);
    continue;
  }
  walk(p);
}
entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

function dosDateTime(d) {
  const time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() / 2) & 31);
  const date = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
  return { time, date };
}

const chunks = [];
const central = [];
let offset = 0;

for (const e of entries) {
  const nameBuf = Buffer.from(e.name, 'utf8');
  const { time, date } = dosDateTime(e.dir ? new Date() : e.mtime);

  let data = Buffer.alloc(0);
  let method = 0;
  let crc = 0;
  let csize = 0;
  let usize = 0;

  if (!e.dir) {
    const raw = fs.readFileSync(e.file);
    usize = raw.length;
    crc = crc32(raw);
    data = zlib.deflateRawSync(raw, { level: 9 });
    method = 8;
    csize = data.length;
    if (csize >= usize) {
      data = raw;
      method = 0;
      csize = usize;
    }
  }

  const mode = e.dir ? 0o40755 : e.name === 'server.js' ? 0o100755 : 0o100644;
  const externalAttrs = ((mode << 16) | (e.dir ? 0x10 : 0x20)) >>> 0;

  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // nombres en UTF-8
  local.writeUInt16LE(method, 8);
  local.writeUInt16LE(time, 10);
  local.writeUInt16LE(date, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(csize, 18);
  local.writeUInt32LE(usize, 22);
  local.writeUInt16LE(nameBuf.length, 26);
  local.writeUInt16LE(0, 28);

  chunks.push(local, nameBuf, data);

  const cen = Buffer.alloc(46);
  cen.writeUInt32LE(0x02014b50, 0);
  cen.writeUInt16LE(0x0314, 4); // made by: Unix, v2.0
  cen.writeUInt16LE(20, 6);
  cen.writeUInt16LE(0x0800, 8);
  cen.writeUInt16LE(method, 10);
  cen.writeUInt16LE(time, 12);
  cen.writeUInt16LE(date, 14);
  cen.writeUInt32LE(crc, 16);
  cen.writeUInt32LE(csize, 20);
  cen.writeUInt32LE(usize, 24);
  cen.writeUInt16LE(nameBuf.length, 28);
  cen.writeUInt16LE(0, 30);
  cen.writeUInt16LE(0, 32);
  cen.writeUInt16LE(0, 34);
  cen.writeUInt16LE(0, 36);
  cen.writeUInt32LE(externalAttrs, 38);
  cen.writeUInt32LE(offset, 42);

  central.push(cen, nameBuf);
  offset += local.length + nameBuf.length + data.length;
}

const centralBuf = Buffer.concat(central);
const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(0x06054b50, 0);
eocd.writeUInt16LE(0, 4);
eocd.writeUInt16LE(0, 6);
eocd.writeUInt16LE(entries.length, 8);
eocd.writeUInt16LE(entries.length, 10);
eocd.writeUInt32LE(centralBuf.length, 12);
eocd.writeUInt32LE(offset, 16);
eocd.writeUInt16LE(0, 20);

fs.writeFileSync(outFile, Buffer.concat([...chunks, centralBuf, eocd]));

const total = fs.statSync(outFile).size;
console.log(`ZIP generado: ${outFile}`);
console.log(`Entradas: ${entries.length} | ${(total / 1024 / 1024).toFixed(2)} MB`);
console.log('Directorio raiz: package.json en la raiz del ZIP (sin carpeta contenedora).');
