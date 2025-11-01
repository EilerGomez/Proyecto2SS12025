import { Router } from "express";
import auth from "./modulos/auth/auth.rutas.js";
import usuarios from "./modulos/usuarios/usuarios.rutas.js";
import desastres from "./modulos/desastres/desastres.rutas.js";

const r = Router();
r.use("/auth", auth);
r.use("/usuarios", usuarios);
r.use("/desastres", desastres);

export default r;
