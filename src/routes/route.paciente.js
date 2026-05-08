import express from 'express'
const route = express.Router()
import pacienteController from '../controllers/controller.paciente.js'

route.get('/', pacienteController.indexPacientes)

route.post('/', pacienteController.adicionarPacientes)

route.get('/:id', pacienteController.getPacienteById)

route.get('/edit/:id', pacienteController.editarPaciente)

route.delete('/:id', pacienteController.deletePaciente)

export default route