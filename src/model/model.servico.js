import { Sequelize } from "sequelize";
import { connection } from '../database/db.js';

const Servico = connection.define('servico', {
    servico_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
        allowNull: false
    },
    nome_servico: {
        type: Sequelize.STRING,
        allowNull: false
    },
    duracao: {
        type: Sequelize.INTEGER,
        unique: true,
        allowNull: false,
    },
    telefone: {
        type: Sequelize.INTEGER,
        unique: true,
        allowNull: false,
    }
});

Servico.sync({ force: false }).then(() => {
    console.log("Tabela Serviço Criada com Sucesso!")
});

export default Servico;