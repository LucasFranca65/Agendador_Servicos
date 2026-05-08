import svcServico from '../services/service.servico.js'

const indexServico = async (req, res) => {

    try {
        const servicos = await svcServico.findAll()
        res.status(200).send({ servicos })

    } catch (erro) {
        res.status(500).send(erro)
    }

}

const adicionarServico = async (req, res) => {
    try {
        const { nome, duracao, valor } = req.body

        if (!nome, !duracao, !telefone, !email) {
            res.status(400).send({ message: "todos os campos devem ser enviados" })
        }

        const servico = await svcServico.create({
            nome_servico: nome,
            duracao: parseInt(duracao),
            valor: parseFloat(valor)
        })

        if (!servico) {
            res.status(400).send({ message: "error ao cadastrar servico" })
        }

        res.status(201).send({ message: "servico cadastrado com sucesso!", servico })

    } catch (erro) {
        res.status(500).send(erro)
        console.log(erro)
    }
}

const getServicoById = async (req, res) => {
    try {
        const servico = await svcServico.findById(req.params.id)
        if (!servico) {
            res.status(400).send({ message: "error ao buscar servico" })
        }

        res.status(201).send({ message: "servico cadastrado com sucesso!", servico })

    } catch (erro) {
        res.status(500).send(erro)
        console.log(erro)
    }
}

const detelarServico = async (req, res) => {
    try {
        await svcServico.deleteById(req.params.id)
        res.status(200).send({ message: "Serviço excluido com sucesso!" })
    } catch (erro) {
        res.status(500).send(erro)
    }


}


export default { indexServico, adicionarServico, getServicoById, detelarServico }