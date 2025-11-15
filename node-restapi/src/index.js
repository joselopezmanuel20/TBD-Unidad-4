import express from "express";
import usersRoutes from "./routes/users.routes.js";
import cors from "cors";


const app = express();


app.use(cors());
app.use(express.json());
app.use( usersRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000/users");
});









/*import express from "express";
import usersRoutes from "./routes/users.routes.js";
import morgan from "morgan";
import { PORT } from "./config.js";
import cors from 'cors'; // Importa cors

const app = express();

app.use(usersRoutes); 

// Configuración de CORS
const corsOptions = {
  origin: 'http://localhost:5173', // Reemplaza con el dominio de tu app React
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true, // Permite el envío de cookies (si es necesario)
};

app.use(cors(corsOptions)); // Usa cors con las opciones
app.use(cors()); // permite peticiones desde React
app.use(express.json());
app.use(usersRoutes);



// Rutas
app.use(usersRoutes);

app.listen(PORT, () => {
  console.log("Server on port", PORT);
});





/*
import express from "express";
import usersRoutes from "./routes/users.routes.js";
import morgan from "morgan";
import { PORT } from "./config.js";

const app = express();

app.use(morgan("dev"));

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(usersRoutes);

app.listen(PORT);
// eslint-disable-next-line no-console
console.log("Server on port", PORT);

*/
