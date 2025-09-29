import express from "express";

const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());

// Ruta básica
app.get("/", (req, res) => {
  res.send("Servidor Express con pnpm 🚀");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
