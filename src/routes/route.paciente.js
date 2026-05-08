import express from 'express'
const route = express.Router()
import pacienteController from '../controllers/controller.paciente.js'

route.get('/', pacienteController.indexPacientes)

export default route