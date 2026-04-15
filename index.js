const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
app.use(express.json());

let pets = [];

// CONFIG SWAGGER (TEM QUE VIR ANTES)
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Pet Shop",
      version: "1.0.0",
      description: "Sistema de cadastro de pets",
    },
  },
  apis: ["./index.js"],
};

const swaggerSpec = swaggerJsdoc(options);

// ROTAS
app.get('/', (req,res) => {
  res.send("API Pet shop funcionando!");
});

app.get("/pets", (req, res) => {
  res.json(pets);
});

app.post("/pets", (req, res) => {
  const pet = req.body;
  pets.push(pet);
  res.json(pet);
});

// SWAGGER
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// SERVIDOR
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});