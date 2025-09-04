/**
 * @fileoverview Punto de entrada principal de la aplicación.
 * Configura el servidor Express, las rutas de la API y la conexión a la base de datos con Sequelize.
 * 
 * @module server
 */

/** Importar el archivo de conexión a la base de datos */
const sequelize = require("./src/models/database/dbconnection");

/**Cargar el archivo de modelos */
require("./src/models/associations");

const express = require("express");
const cors = require("cors");
const app = express();

// --------------------
// Configuración de CORS
// --------------------
app.use(cors({
  origin: "https://mybook-frontend-clase27.vercel.app", // dominio de tu frontend
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware para responder preflight
// Responder a preflight para todas las rutas
app.options(/.*/, cors());


// --------------------
// Middleware para parsear JSON
// --------------------
app.use(express.json());

// --------------------
// Importar las rutas de la API
// --------------------
const routes = require("./src/routes/api.routes");
app.use("/api", routes);

// --------------------
// Inicializar servidor
// --------------------
app.listen(3000, () => {
  console.log("Servidor ejecutándose de forma correcta en el puerto 3000");

  sequelize
    .sync({ alter: true })
    .then(() => {
      console.log("Conectado con éxito a la base de datos");
    })
    .catch((error) => {
      console.error(`Error conectándose a la base de datos. El error es: ${error}`);
    });
});


