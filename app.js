const form = document.getElementById("registro-form");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const contraseña = document.getElementById("contraseña").value;

  try {
    const res = await fetch("http://localhost:3000/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, contraseña })
    });

    const data = await res.json();

    if (res.ok) {
      resultado.innerHTML = `<p style="color:green;"> ${data.mensaje}</p>`;
      form.reset();
    } else {
      resultado.innerHTML = `<p style="color:red;"> Error: ${data.error}</p>`;
    }
  } catch (err) {
    resultado.innerHTML = `<p style="color:red;"> Error de conexión con el servidor</p>`;
  }
});