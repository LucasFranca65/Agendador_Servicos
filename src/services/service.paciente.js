import PacienteModel from '../model/model.paciente.js'

const findAll = () => {
    return PacienteModel.find()
}

const create = (body) => {
    return PacienteModel.create(body)
}

const findById = (id) => {
    return PacienteModel.findById(id)
}

const deleteById = (id) => {
    return PacienteModel.deleteOne({ _id: id })
}

const count = () => {
    return PacienteModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }