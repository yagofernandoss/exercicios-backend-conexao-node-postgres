import { Router }  from "express"
import { ListarLivros } from "../controllers/livros.controller";


const rotaLivros = Router();

rotaLivros.get('/livros', ListarLivros)

export default rotaLivros;
