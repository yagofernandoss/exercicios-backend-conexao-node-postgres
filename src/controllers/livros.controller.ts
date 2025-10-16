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