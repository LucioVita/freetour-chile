# 🚀 Despliegue en Hostinger (hosting compartido con Node.js)

Este proyecto es una app **Next.js 15 (15.5.29)** con rutas dinámicas (`/tours/[slug]`) y una
API route (`/api/tour-status`), así que **no** se puede publicar como sitio estático: necesita
un proceso Node corriendo.

> **¿Por qué Next 15 y no 16?** Los binarios nativos de SWC que trae Next 16 exigen
> `GLIBC >= 2.30`, y el contenedor de build de Hostinger tiene glibc 2.28: el compilador
> cae al fallback WASM y el build muere con `Build error occurred`. Los binarios de Next 15
> solo piden `GLIBC 2.17`, así que compilan nativo sin problemas. **No actualizar a Next 16
> en este hosting.**

---

## 1. Requisitos previos

| Cosa | Detalle |
|---|---|
| Plan de Hostinger | Business / Cloud (los planes con **Node.js** en hPanel) |
| Versión de Node | **20** o **22** (Next 15 exige ≥ 18.18) |
| Dominio | Apuntando al plan (DNS ya configurado) |
| Archivos | `server.js` en la raíz del proyecto (ya está en el repo) |

---

## 2. Subir el código

### Opción A — Git + SSH (recomendado)

1. hPanel → **Avanzado → Acceso SSH** → activar y copiar host, usuario y puerto.
2. Conectarse:
   ```bash
   ssh usuario@host -p 65002
   ```
3. Clonar dentro de la carpeta que uses como raíz de la app:
   ```bash
   cd ~/domains/tudominio.com
   git clone https://github.com/LucioVita/freetour-chile.git app
   cd app
   ```
   > El repo es público, así que el clone funciona sin token.

### Opción B — FTP / File Manager

Subir el proyecto **excluyendo** `node_modules/`, `.next/`, `imagenes-tour-1/` y `.git/`
(son pesados o se regeneran). El resto de archivos, incluido `public/`, va completo.

> **Generá el ZIP con `npm run zip`, nunca con "Compress-Archive".**
> El compresor de Windows escribe las carpetas sin bits de permiso (`mode 000`) y con
> separador `\`. Al descomprimir en el servidor de Hostinger esas carpetas quedan
> ilegibles y el build muere con
> `EACCES: permission denied, scandir '.../src/app/api/tour-status'`.
> El script `scripts/package-zip.cjs` genera un ZIP con `made by = Unix`, rutas con `/`
> y permisos `0755` (carpetas) / `0644` (archivos).

---

## 3. Configurar la app Node en hPanel

hPanel → **Avanzado → Node.js** → *Crear aplicación*:

| Campo | Valor |
|---|---|
| Versión de Node.js | **20** o **22** |
| Application root | la carpeta donde quedó el proyecto (ej. `domains/tudominio.com/app`) |
| Application URL | `tudominio.com` (o el subdominio que corresponda) |
| Application startup file | **`server.js`** |

Guardar.

> `server.js` levanta Next.js en el puerto que Hostinger inyecta por `process.env.PORT`,
> así que no hay que fijar ningún puerto a mano.

---

## 4. Instalar dependencias y compilar

Desde SSH (dentro de la carpeta de la app):

```bash
npm install
npm run build
```

Si el hPanel muestra un botón **"Run NPM Install"**, sirve para el primer paso; el
`npm run build` igual conviene hacerlo por SSH.

Luego, en hPanel → Node.js → **Restart** (o *Reiniciar aplicación*).

---

## 5. Verificar

```bash
curl -I https://tudominio.com
curl -I https://tudominio.com/tours/tour-barrio-italia-mut
```

Ambas deben devolver `200`. Revisar en el navegador:

- Carrusel del Tour 1 pasando las 3 fotos (sin 404).
- Bloque en inglés en cursiva después del divisor.
- Botón flotante de WhatsApp abriendo `wa.me/56983072325`.
- Formulario de reserva abriendo WhatsApp con los datos cargados.

---

## 6. Actualizaciones futuras

```bash
cd ~/domains/tudominio.com/app
git pull
npm install        # solo si cambió package.json
npm run build
```

Y **Restart** desde hPanel (el proceso no recarga el nuevo build solo).

---

## ⚠️ Puntos importantes

1. **`.next` se genera en el servidor.** Nunca subas la carpeta `.next` de tu PC: el build
   debe hacerse en el hosting para que coincida el sistema operativo.
2. **La API webhook escribe en disco:** `src/app/api/tour-status/route.ts` guarda
   en `src/data/tours-status.json`. Necesita permisos de escritura (por defecto suelen estar
   bien en hosting compartido). Si n8n recibe un 500, revisar permisos de esa carpeta.
3. **Ese archivo de estado conserva slugs viejos** (`free-tour-santiago-imprescindible`, etc.).
   No rompe nada, pero si n8n sigue enviando slugs antiguos, no cambiará nada en la web:
   hay que actualizar los slugs en n8n a `tour-barrio-italia-mut` y `tour-teleferico-mut`.
4. **`imagenes-tour-1/` no va al repo** (es el material original); las fotos que sirve el
   sitio están en `public/tours/tour-1/`.
5. **Memoria:** en planes compartidos el `npm run build` puede quedarse corto de RAM. Si
   falla, se puede compilar en local y subir `.next` + `node_modules` como plan B (o mover
   el frontend a Vercel, que ya está documentado en `DEPLOY_HIBRIDO.md`).
