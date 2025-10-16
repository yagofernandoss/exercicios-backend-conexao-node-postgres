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
        const adicionar = await pool.query('insert into livros (titulo, autor_id) values ($1, $2) RETURNING *', [titulo, autor_id])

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

export async function editarLivro(req: Request, res: Response){
    const { id } = req.params
    const {titulo, autor_id} = req.body

     if(!id|| !titulo || !autor_id){
        return res.status(400).json({
        message: 'Você deve preencher todos os campos obrigatórios'
    })
    } 

    const livroExiste = await pool.query('select * from livros where id=$1', [id])
    if(livroExiste.rowCount === 0){
        return res.status(404).json({
            message: 'Livro não encontrado'
        })
    }
    
    try {
        const editar = await pool.query('update livros set titulo=$1, autor_id=$2 where id=$3 RETURNING *', [titulo, autor_id, id])

        return res.status(200).json({
        message: 'Livro editado com sucesso',
        livro: editar.rows[0]
    });

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao editar o livro'
        })    
    }


}

export async function excluirLivro(req: Request, res: Response){
    const { id } = req.params

      if(!id){
        return res.status(400).json({
        message: 'O campo ID é obrigatório'
    })
    } 

    const livroExiste = await pool.query('select * from livros where id=$1', [id])
    if(livroExiste.rowCount === 0){
        return res.status(404).json({
            message: 'Livro não encontrado'
        })
    }
    
    try {
        const excluir = await pool.query('delete from livros where id=$1', [id])

        return res.status(200).json({
        message: 'Livro excluído com sucesso'
    })

    } catch (error) {
        res.status(500).json({
            message: 'Erro ao excluir o livro'
        })
        
    }
}