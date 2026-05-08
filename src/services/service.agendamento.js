import AgendamentoModel from '../model/model.agendamento.js'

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
    return AgendamentoModel.deleteOne({ _id: id })
}

const count = () => {
    return AgendamentoModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }