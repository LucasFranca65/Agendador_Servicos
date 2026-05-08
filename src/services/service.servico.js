import ServicoModel from '../model/model.servico.js'

const findAll = () => {
    return ServicoModel.findAll()
}

const create = (body) => {
    return ServicoModel.create(body)
}

const findById = (id) => {
    return ServicoModel.findByPk(id)
}

const deleteById = (id) => {
    return ServicoModel.deleteOne({ _id: id })
}

const count = () => {
    return ServicoModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }