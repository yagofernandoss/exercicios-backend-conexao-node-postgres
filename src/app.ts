import * as express from "express";
import rotaLivros from "./routes/livros.routes";

const app = express();

app.use(express.json());

app.use(rotaLivros)

app.get('/', (req, res) => {
    res.send('O meu irmão está aprendendo a programar junto comigo')
})

export default app;
