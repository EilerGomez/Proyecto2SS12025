// @ts-nocheck
import express from "express";
import cors from "cors";
import rutas from "./rutas.js";
import { usarSesion } from "./config/session.js";

const app = express();
app.use(cors({ origin: true, credentials: true })); // FE podrá enviar cookies
app.use(express.json());
usarSesion(app);

app.use("/api", rutas);
app.get("/health", (_req, res) => res.json({ ok: true }));
export default app;
