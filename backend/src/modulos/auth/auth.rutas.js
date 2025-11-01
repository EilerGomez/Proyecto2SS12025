// @ts-nocheck

import { Router } from "express";
import Usuario from "../../modelos/usuario.model.js";

const r = Router();

// Login (más adelante agregas hash/validación real)
r.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const u = await Usuario.findOne({ email });
  if (!u) return res.status(401).json({ error: "Credenciales" });
  // TODO: comparar password con hash (cuando definas)
  req.session.usuario = { id: u._id, nombre: u.nombre, rol: u.rol };
  res.json({ ok: true, me: req.session.usuario });
});

r.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

r.get("/yo", (req, res) => {
  res.json({ me: req.session?.usuario || null });
});

export default r;
