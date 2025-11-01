import { Router } from "express";
const r = Router();

// …tus endpoints…
// @ts-ignore
r.get("/", (req, res) => res.json({ ok: true, modulo: "desastres" }));

export default r;  // 👈 Asegúrate de tener esto
