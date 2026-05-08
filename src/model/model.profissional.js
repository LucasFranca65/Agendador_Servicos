import { Sequelize } from "sequelize";
import { connection } from '../database/db.js';

const Profissional = connection.define('profissional', {
    profissional_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
        allowNull: false
    },
    nome_profissional: {
        type: Sequelize.STRING,
        allowNull: false
    },
    especialidade: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
    },
    telefone: {
        type: Sequelize.INTEGER,
        unique: true,
        allowNull: false,
    }
});

Profissional.sync({ force: false }).then(() => {
    console.log("Tabela Profissional Criada com Sucesso!")
});

export default Profissional;