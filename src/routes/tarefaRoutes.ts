import { Router } from "express";
import * as TC from "../controllers/tarefaController";

export const tarefaRoutes = Router();

// API (JSON) — Thunder Client
tarefaRoutes.get("/tarefas",         TC.listar);
tarefaRoutes.post("/tarefas",        TC.criar);
tarefaRoutes.get("/tarefas/:id",     TC.buscarPorId);
tarefaRoutes.put("/tarefas/:id",     TC.atualizar);
tarefaRoutes.delete("/tarefas/:id",  TC.remover);

// Páginas (EJS) — Navegador
// IMPORTANTE: rotas específicas SEMPRE antes das com :id
tarefaRoutes.get("/pagina/tarefas",                TC.listarPagina);
tarefaRoutes.get("/pagina/tarefas/cadastrar",      TC.cadastrarPagina);
tarefaRoutes.post("/pagina/tarefas/cadastrar",     TC.cadastrarForm);
tarefaRoutes.get("/pagina/tarefas/:id",            TC.detalhePagina);
tarefaRoutes.post("/pagina/tarefas/:id/concluir",  TC.concluirForm);
tarefaRoutes.post("/pagina/tarefas/:id/excluir",   TC.excluirForm);