// Cargar variables de entorno
require("dotenv").config();

// Importar la aplicación Express
const app = require("./app");

// Configurar el puerto
const PORT = process.env.PORT || 3000;

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`🚀 API funcionando en http://localhost:${PORT}`);
    console.log(`📊 Health: http://localhost:${PORT}/api/health`);
    console.log(`🥋 Personajes: http://localhost:${PORT}/api/personajes`);
    console.log(`🌍 Lugares: http://localhost:${PORT}/api/lugares`);
});