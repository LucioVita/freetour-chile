/**
 * Archivo de arranque para el hosting Node.js de Hostinger.
 *
 * Hostinger (hPanel → Avanzado → Node.js) pide un "Application startup file".
 * Este archivo levanta Next.js en el puerto que el hosting asigne por variable
 * de entorno (PORT). No se usa en local: ahí seguimos con `npm run dev`.
 */
const { createServer } = require("http");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const hostname = process.env.HOSTNAME || "0.0.0.0";

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
        console.log(`> Listo en http://${hostname}:${port}`);
    });
});
