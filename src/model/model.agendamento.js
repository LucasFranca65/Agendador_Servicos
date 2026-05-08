import { Sequelize } from "sequelize";
import { connection } from '../database/db.js';

const Agendamento = connection.define('agendamento', {
    agendamento_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
        allowNull: false
    },
    paciente: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    profissional: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    serviço: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    data_hora_agendamento: {
        type: Sequelize.DATE
    },
    data_hora_execucao: {
        type: Sequelize.DATE

    }
});

Agendamento.sync({ force: false }).then(() => {

});

export default Agendamento;