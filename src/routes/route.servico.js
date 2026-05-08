import express from 'express'
const route = express.Router()
import servicoController from '../controllers/controller.servico.js'

route.get('/', servicoController.indexServico)

route.post('/', servicoController.adicionarServico)

route.get('/:id', servicoController.getServicoById)

route.delete('/:id', servicoController.detelarServico)

export default route