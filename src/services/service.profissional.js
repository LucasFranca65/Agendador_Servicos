import ProfissionalModel from '../model/model.profissional.js'

const findAll = () => {
    return ProfissionalModel.findAll()
}

const create = (body) => {
    return ProfissionalModel.create(body)
}

const findById = (id) => {
    return ProfissionalModel.findByPk(id)
}

const deleteById = (id) => {
    return ProfissionalModel.destroy({
        where: {
            profissional_id: id
        }
    })
}

const count = () => {
    return ProfissionalModel.countDocuments()
}

export default { findAll, create, findById, deleteById, count }