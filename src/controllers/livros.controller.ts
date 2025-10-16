import { Request, Response } from "express";
import pool from "../config/database";




export async function ListarLivros(req: Request, res: Response){
    try {
      const consultarLivros = await pool.query('select * from livros')
      res.json (consultarLivros.rows)  
    } catch (error) {
       res.status(500).json({
        message: 'Erro ao consultar os livros'})
        
    }
}

export async function adicionarLivro(req: Request, res: Response){
    const {titulo, autor_id} = req.body

    if(!titulo || !autor_id){
    return res.status(400).json({
        message: 'Titulo e autor_id são obrigatórios'
    })
    } 
    
    try {
       const adicionar = await pool.query('insert into livros (titulo, autor_id) values ($1, $2) RETURNING *', 
        [titulo, autor_id]
    );

           return res.status(201).json({
        message: 'Livro adicionado com sucesso',
        livro: adicionar.rows[0]
    });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao adicionar o livro'
        })    
    }


}