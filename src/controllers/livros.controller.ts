import { Request, Response } from "express";

export function ListarLivros(req: Request, res: Response) {
    res.send('Listando Livros')
}