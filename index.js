const express = require("express");
const rutas = require("./routes");

const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Usar las rutas
app.use("/", rutas);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});