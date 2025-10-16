import { Router }  from "express"


const rotaLivros = Router();

rotaLivros.get('/livros', (req,res) => {
    res.send('Listando Livros')
})

export default rotaLivros;
