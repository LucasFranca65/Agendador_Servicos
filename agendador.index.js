import express from 'express'
import dotenv from 'dotenv'
import { connection, connectDB } from './src/database/db.js'

import routeAgendamento from './src/routes/route.agemdamento.js'
import routePaciente from './src/routes/route.paciente.js'
import routeProfissional from './src/routes/route.profissional.js'
import routeServico from './src/routes/route.servico.js'


dotenv.config()
const app = express()
const port = process.env.PORT || 8080

connectDB()

app.use(express.json())
app.use('/agendamentos', routeAgendamento)
app.use('/pacientes', routePaciente)
app.use('/profissionais', routeProfissional)
app.use('/servicos', routeServico)


app.get('/', (req, res) => {
    res.send("Homepage")
})

app.listen(port, (err) => {
    if (err) {
        console.log("Erro ao se conectar na aplicação")
    } else {
        console.log("Servidor rodando na porta ", port)
    }
})