import svcPaciente from '../services/service.paciente.js'

const indexPacientes = async (req, res) => {

    try {
        const pacientes = await svcPaciente.findAll()
        res.status(200).send({ pacientes })

    } catch (erro) {
        res.status(500).send(erro)
    }

}

const adicionarPacientes = (req, res) => {
    res.send("index dos agendamentos")
}


export default { indexPacientes, adicionarPacientes }