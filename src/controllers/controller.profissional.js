import svcProfissional from '../services/service.profissional.js'

const indexProfissional = async (req, res) => {

    try {
        const profissionais = await svcProfissional.findAll()
        res.status(200).send({ profissionais })

    } catch (erro) {
        res.status(500).send(erro)
    }

}

const adicionarProfissional = (req, res) => {
    res.send("index dos agendamentos")
}

const excluirProfissional = (req, res) => {
    res.send("excluindo profissional")
}


export default { indexProfissional, adicionarProfissional, excluirProfissional }