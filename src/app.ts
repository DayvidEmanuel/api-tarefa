// src/app.ts
import express from "express";
import path from "path";
import logger from "./middlewares/logger";
import { tarefaRoutes } from "./routes/tarefaRoutes";

const app = express();

// EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(logger);

// Rotas
app.use(tarefaRoutes);

// Iniciar
app.listen(3000, () => {
  console.log("API Tarefas rodando em http://localhost:3000");
});