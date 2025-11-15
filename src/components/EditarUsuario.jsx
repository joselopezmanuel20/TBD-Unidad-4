import React from "react";

function EditarUsuario({ userId, onUsuarioEditado }) {
  const handleEditarClick = async () => {
    try {
      // Obtener datos actuales
      const res = await fetch(`http://localhost:3000/users/${userId}`);
      if (!res.ok) throw new Error(`Error HTTP! estado: ${res.status}`);

      const [userData] = await res.json(); // 👈 el getUserById devuelve un array
      if (!userData) {
        alert("No se encontró el usuario.");
        return;
      }

      const nuevoNombre = prompt("Introduce el nuevo nombre:", userData.name);
      const nuevoEmail = prompt("Introduce el nuevo email:", userData.email);

      if (nuevoNombre && nuevoEmail) {
        const updateRes = await fetch(`http://localhost:3000/users/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: nuevoNombre, email: nuevoEmail }),
        });

        if (!updateRes.ok) throw new Error(`Error HTTP! estado: ${updateRes.status}`);

        const updatedUser = await updateRes.json();
        onUsuarioEditado(updatedUser); // Notifica al padre
        alert("✅ Usuario editado correctamente");
      }
    } catch (error) {
      console.error("Error al editar usuario:", error);
      alert("Error al editar usuario. Revisa la consola para más detalles.");
    }
  };

  return (
    <button onClick={handleEditarClick} style={{ marginRight: "10px" }}>
      Editar Usuario
    </button>
  );
}

export default EditarUsuario;
