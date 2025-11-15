import { Router } from "express";
import { getUsers, updateUser, createUser  } from "../controllers/users.controllers.js"; // Importa el controlador

const router = Router();



router.get("/users", getUsers);
router.post("/users", createUser );

router.put("/users/:id", updateUser); 

export default router;





/*
router.get("/users", getUsers); // Define la ruta /users

export default router;



/*
import { Router } from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/index.controller.js";

const router = Router();

router.get("/users", getUsers);
router.get("/users/:id", getUserById);
router.post("/users", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

export default router;
*/
