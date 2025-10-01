const mongoose = require("mongoose");
const validator = require("validator");

const UsuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    validate: {
      validator: validator.isEmail,
      message: "Email no válido"
    }
  },
  contraseña: { type: String, required: true }
});

module.exports = mongoose.model("Usuario", UsuarioSchema);