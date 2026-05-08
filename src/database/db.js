import { Sequelize } from 'sequelize';
import dotenv from 'dotenv'
dotenv.config()
const connection = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        port: process.env.DB_PORT || 3306,
        logging: false, // desativa logs SQL
    }
);

// Testar conexão
async function connectDB() {
    try {
        await connection.authenticate();
        console.log('Conectado ao MySQL com sucesso!');
    } catch (error) {
        console.error('Erro ao conectar no banco:', error);
    }
}

export { connection, connectDB };