import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data);
        setUsuarios(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al obtener datos:", err);
        setCargando(false);
      });
  }, []);

 
  if (cargando) {
    return <h2 style={{ textAlign: "center" }}>Cargando usuarios...</h2>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Usuarios desde la API</h1>

      
      {usuarios.length === 0 ? (
        <p>No hay usuarios disponibles</p>
      ) : (
        <table
          style={{
            margin: "20px auto",
            borderCollapse: "collapse",
            width: "70%",
          }}
        >
          <thead>
            <tr>
              <th style={estiloEncabezado}>ID</th>
              <th style={estiloEncabezado}>Nombre</th>
              <th style={estiloEncabezado}>Email</th>
              <th style={estiloEncabezado}>Fecha de creación</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td style={estiloCelda}>{usuario.id}</td>
                <td style={estiloCelda}>{usuario.name}</td>
                <td style={estiloCelda}>{usuario.email}</td>
                <td style={estiloCelda}>
                  {new Date(usuario.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const estiloEncabezado = {
  border: "1px solid #ccc",
  padding: "10px",
  background: "#333",
  color: "white",
  fontWeight: "bold",
};

const estiloCelda = {
  border: "1px solid #ccc",
  padding: "8px",
  textAlign: "center",
};

export default Gallery;











/*
import { useState, useEffect } from "react";

const Gallery = () => {
    // Definición del estado
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        // Llamada a la API
        fetch("http://localhost:3000/users")
            .then((res) => res.json())
            .then((data) => {
                console.log("Datos recibidos:", data);
                setUsuarios(data);
            })
            .catch((err) => console.error("Error al obtener datos:", err));
    }, []);

    // Renderizado condicional
    if (usuarios.length === 0) {
        return <>
            <h2>Cargando usuarios...</h2>
        </>
    }
/*
    //Mostramos los productos
    return (

        <div>
            <h1>Usuarios desde la API</h1>
            <ul>
                {usuarios.map((user) => (
                    <li key={user.id || user._id}>{user.nombre || user.name}</li>
                ))}
            </ul>
        </div>
        /*
        <>
            <div className="grid place-items-center w-full bg-base-200">
                <div className="max-w-5xl py-24 content-center justify-center">
                    <h1 className="text-4xl  text-center font-bold">Our Services</h1>
                    <div className="grid mt-12 md:grid-cols-3 grid-cols-1 gap-8">
                        {
                            listaProductos.map((users) => {
                                 <li key={user.id}>{user.nombre}</li>
                                return <Product key={i} product={p}></Product>
                            })
                        }
                    </div>
                </div>
            </div>
        </>
        
    )

}



export default Gallery
*/
