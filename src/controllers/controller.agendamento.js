import svcAgendamento from '../services/service.agendamento.js'
import svcPaciente from '../services/service.paciente.js'
import svcProfissional from '../services/service.profissional.js'
import svcServico from '../services/service.servico.js'


const indexAgendamentos = async (req, res) => {

    try {
        const agendamentos = await svcAgendamento.findAll()
        res.status(200).send({ agendamentos })

    } catch (erro) {
        res.status(500).send(erro)

    }

}

const adicionarAgendamento = async (req, res) => {
    try {
        const { paciente, profissional, servico, data_exec } = req.body
    } catch (erro) {
        res.status(500).send(erro)
    }

}


export default { indexAgendamentos, adicionarAgendamento }