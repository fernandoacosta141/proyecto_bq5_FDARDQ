const express = require("express");
const cors = require("cors");

// Importar las rutas
const personajesRoutes = require("./routes/personajes.routes");
const lugaresRoutes = require("./routes/lugares.routes");

// Crear la aplicación Express
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir la carpeta public/img como estática
// Esto permite acceder a las imágenes desde http://localhost:3000/img/...
app.use("/img", express.static("public/img"));

// Rutas
app.get("/api/health", (req, res) => {
    res.json({ ok: true });
});

// Rutas de personajes
app.use("/api/personajes", personajesRoutes);

// Rutas de lugares
app.use("/api/lugares", lugaresRoutes);

module.exports = app;