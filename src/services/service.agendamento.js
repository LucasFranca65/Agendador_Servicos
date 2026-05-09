import Agendamento from '../model/model.agendamento.js'
import AgendamentoModel from '../model/model.agendamento.js'
import { Op } from 'sequelize'
import moment from 'moment'

const findAll = () => {
    return AgendamentoModel.findAll()
}

const create = (body) => {
    return AgendamentoModel.create(body)
}

const findById = (id) => {
    return AgendamentoModel.findById(id)
}

const deleteById = (id) => {
    return AgendamentoModel.deleteOne({
        where: {
            agendamento_id: id
        }
    })
}

const count = () => {
    return AgendamentoModel.countDocuments()
}

const findCondicional = (pac, pro, dt_exec) => {
    const agendamento = Agendamento.findOne({
        where: {
            [Op.or]: [
                { [Op.and]: [{ paciente: pac }, { data_hora_execucao: moment(dt_exec).format('YYYY-MM-DDThh:mm:ss') }] },
                { [Op.and]: [{ profissional: pro }, { data_hora_execucao: moment(dt_exec).format('YYYY-MM-DDThh:mm:ss') }] }
            ]

        }
    })

    if (!agendamento) {
        return null
    } else {
        return agendamento
    }
}

export default { findAll, create, findById, deleteById, count, findCondicional }