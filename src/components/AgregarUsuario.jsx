import React, { useState } from "react";

function AgregarUsuario({ onUsuarioAgregado }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !email) {
      alert("Completa todos los campos");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nombre, email }),
      });

      const nuevoUsuario = await res.json();
      onUsuarioAgregado(nuevoUsuario); // Actualiza el estado en Gallery

      setNombre("");
      setEmail("");
    } catch (err) {
      console.error("Error al agregar usuario:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: "center", marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button type="submit">Agregar Usuario</button>
    </form>
  );
}

export default AgregarUsuario;
