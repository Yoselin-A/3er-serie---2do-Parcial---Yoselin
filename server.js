const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const path = require("path");
const Usuario = require("./models/usuario");

const app = express();
app.use(express.json());
app.use(cors());

// Servir el frontend desde /public
app.use(express.static(path.join(__dirname, "public")));

// Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/miapp")
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error al conectar MongoDB:", err));

// Ruta POST /registro
app.post("/registro", async (req, res) => {
  try {
    const { nombre, email, contraseña } = req.body;

    if (!nombre || !email || !contraseña) {
      return res.status(400).json({ error: "Todos los campos son requeridos" });
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(contraseña, 10);

    // Crear usuario
    const nuevoUsuario = new Usuario({
      nombre,
      email,
      contraseña: hash
    });

    await nuevoUsuario.save();

    res.status(201).json({
      mensaje: "Usuario registrado con éxito",
      usuario: { nombre, email }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});