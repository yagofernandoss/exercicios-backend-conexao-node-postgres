import { Pool } from "pg";
import "dotenv/config" 

console.log({
  DB_USER: process.env.DB_USER,
  DB_HOST: process.env.DB_HOST,
  DB_DATABASE: process.env.DB_DATABASE,
  DB_PWD: process.env.DB_PWD,
  DB_PORT: process.env.DB_PORT,
});

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PWD,
    port: Number (process.env.DB_PORT ),
})

async function testeconexao(){
    try {
      const resultado = await pool.query('select NOW()')
      console.log( 'Conexão bem sucedida', resultado.rows[0].now)  
    } catch (error) {
        console.error('Erro de conexão', error)
        
    }
}

testeconexao();

export default pool;