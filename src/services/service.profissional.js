import ProfissionalModel from '../model/model.profissional.js'

const findAll = () => {
    return ProfissionalModel.find()
}

const create = (body) => {
    return ProfissionalModel.create(body)
}

const findById = (id) => {
    return ProfissionalModel.findById(id)
}

const deleteById = (id) => {
    return ProfissionalModel.deleteOne({ _id: id })
}

const count = () => {
    return ProfissionalModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }