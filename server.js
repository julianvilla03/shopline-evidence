const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./paas/db");
const analytics = require("./saas/analytics");

const app = express();

app.use(cors());
app.use(express.json());

// ARCHIVOS ESTÁTICOS
app.use(express.static(path.join(__dirname, "public")));

// IaaS – Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// PaaS – API REST simulada
app.get("/inventario", (req, res) => {
  res.json(db.data.inventario);
});

app.get("/usuarios", (req, res) => {
  res.json(db.data.usuarios);
});

app.get("/ventas", (req, res) => {
  res.json(db.data.ventas);
});

// SaaS – Analítica automática
app.get("/analytics", (req, res) => {
  res.json(analytics.generate(db.data));
});

// ⛔ ESTE ERA EL PROBLEMA: SOLO ESCUCHABAS EN 3000
// ⬇️ SOLUCIÓN PARA RENDER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✔ Servidor corriendo correctamente en el puerto ${PORT}`);
});
