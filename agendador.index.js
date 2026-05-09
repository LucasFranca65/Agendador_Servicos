import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './src/database/db.js'
import handlebars from 'express-handlebars'
import bodyParser from 'body-parser'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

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

//BodyParser
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
//Handlebars      
app.engine('handlebars', handlebars.engine({
    defaultLayout: 'main', runtimeOptions: {
        allowProtoPropertiesByDefault: true,
        allowProtoMethodsByDefault: true,
    }
}))
app.set('view engine', 'handlebars')

//Public Arquivos estaticos
app.use(express.static(path.join(__dirname, 'public')))


app.get('/', (req, res) => {
    res.render('homepage')
})

app.listen(port, (err) => {
    if (err) {
        console.log("Erro ao se conectar na aplicação")
    } else {
        console.log("Servidor rodando na porta ", port)
    }
})