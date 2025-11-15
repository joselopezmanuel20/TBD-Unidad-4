// src/controllers/users.controllers.js
/*export const getUsers = (req, res) => {
  res.json([{ id: 1, nombre: "Juan" }, { id: 2, nombre: "Ana" }]);
};

export const createUser = (req, res) => {
  res.json({ message: "Usuario creado correctamente" });
};
*/


import { pool } from "../db.js"; // Importa la conexión a la base de datos

export const getUsers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users"); // Ejecuta la consulta a la base de datos
    res.json(result.rows); // Devuelve los usuarios en la respuesta
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener los usuarios" }); // Maneja los errores
  }
}
export const getUserById = async (req, res) => {
  const id = parseInt(req.params.id);
  const response = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  res.json(response.rows);
};
export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const { rows } = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
  
};

//
export const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const { rows } = await pool.query(
      "UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *",
      [name, email, id]
    );

    // 🔹 Si no se encontró ningún usuario con ese ID
    if (rows.length === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // 🔹 Devuelve el usuario actualizado
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Error en updateUser:", error.message);
    res.status(500).json({ error: "Error al actualizar el usuario" });
  }
};
