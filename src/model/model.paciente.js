import { Sequelize } from "sequelize";
import { connection } from "../database/db.js";

const Paciente = connection.define('paciente', {
  paciente_id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
    allowNull: false
  },
  nome_paciente: {
    type: Sequelize.STRING,
    allowNull: false
  },
  paciente_cpf: {
    type: Sequelize.INTEGER,
    unique: true,
    allowNull: false,
  },
  telefone: {
    type: Sequelize.INTEGER,
    unique: true,
    allowNull: false,
  },
  email: {
    type: Sequelize.STRING,
    unique: true,
    allowNull: false,
  }
});

Paciente.sync({ force: false }).then(() => {
  console.log("Tabela Paciente Criada com Sucesso!")
});

export default Paciente;