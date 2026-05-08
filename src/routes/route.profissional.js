import express from 'express'
const route = express.Router()
import profissinalController from '../controllers/controller.profissional.js'

route.get('/', profissinalController.indexProfissional)

route.post('/', profissinalController.adicionarProfissional)

route.delete('/', profissinalController.excluirProfissional)

export default route;