import express from 'express'
const route = express.Router()
import agendamentoController from '../controllers/controller.agendamento.js'

route.get('/', agendamentoController.indexAgendamentos)

route.post('/', agendamentoController.adicionarAgendamento)

export default route