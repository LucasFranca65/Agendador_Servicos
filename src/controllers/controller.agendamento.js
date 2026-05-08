import svcAgendamento from '../services/service.agendamento.js'

const indexAgendamentos = async (req, res) => {

    try {
        const agendamentos = await svcAgendamento.findAll()
        res.status(200).send({ agendamentos })

    } catch (erro) {
        res.status(500).send(erro)

    }

}

const adicionarAgendamento = (req, res) => {
    res.send("index dos agendamentos")
}


export default { indexAgendamentos, adicionarAgendamento }