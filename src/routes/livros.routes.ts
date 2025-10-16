import { Router }  from "express"
import { adicionarLivro, editarLivro, ListarLivros } from "../controllers/livros.controller";



const rotaLivros = Router();

rotaLivros.get('/livros', ListarLivros)
rotaLivros.post('/livros', adicionarLivro)
rotaLivros.put('/livros/:id', editarLivro)

export default rotaLivros;
