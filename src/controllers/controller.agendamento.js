import moment from 'moment'
import svcAgendamento from '../services/service.agendamento.js'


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
        const { paciente, profissional, data_exec, servico } = req.body
        const agendext = await svcAgendamento.findCondicional(paciente, profissional, data_exec)
        if (agendext != null) {
            res.status(400).send({ message: "já existe um agendamento para o profissional ou cliente informado no horario selecionado", agendext })
        }

        const newAgendamento = await svcAgendamento.create({
            paciente: paciente,
            profissional: profissional,
            servico: servico,
            data_hora_execucao: moment(data_exec).format('YYYY-MM-DDThh:mm:ss')
        })

        if (!newAgendamento) {
            res.status(400).send({ message: "error ao cadastrar Agendamento" })
        }

        res.status(201).send({ message: "Agendamento cadastrado com sucesso!", newAgendamento })


    } catch (erro) {
        res.status(500).send(erro)
    }

}


export default { indexAgendamentos, adicionarAgendamento }