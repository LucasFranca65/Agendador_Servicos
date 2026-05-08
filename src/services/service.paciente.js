import PacienteModel from '../model/model.paciente.js'

const findAll = () => {
    return PacienteModel.findAll()
}

const create = (body) => {
    return PacienteModel.create(body)
}

const findById = (id) => {
    return PacienteModel.findByPk(id)
}

const deleteById = (id) => {
    return PacienteModel.destroy({
        where: {
            paciente_id: parseInt(id)
        }
    })
}

const count = () => {
    return PacienteModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }