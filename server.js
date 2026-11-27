const http = require("http");

const estudiantes = [
    { id: 1, nombre: "Juan Pérez" },
    { id: 2, nombre: "María Rodríguez" },
    { id: 3, nombre: "Pedro Gómez" },
    { id: 4, nombre: "Ana Martínez" },
    { id: 5, nombre: "Luis Fernández" }
];

const servidor = http.createServer((req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    if (req.url === "/api/estudiantes" && req.method === "GET") {
        res.writeHead(200);

        return res.end(JSON.stringify({
            mensaje: "Consulta exitosa",
            total: estudiantes.length,
            estudiantes: estudiantes
        }));
    }

    if (req.url === "/api/salud" && req.method === "GET") {
        res.writeHead(200);

        return res.end(JSON.stringify({
            estado: "API funcionando correctamente"
        }));
    }

    res.writeHead(404);

    res.end(JSON.stringify({
        error: "Ruta no encontrada"
    }));
});

servidor.listen(3000, () => {
    console.log("API funcionando en http://localhost:3000");
    console.log("Consulta: http://localhost:3000/api/estudiantes");
});


