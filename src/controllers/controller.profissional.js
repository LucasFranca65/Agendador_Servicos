import svcProfissional from '../services/service.profissional.js'

const indexProfissional = async (req, res) => {

    try {
        const profissionais = await svcProfissional.findAll()
        res.status(200).send({ profissionais })

    } catch (erro) {
        res.status(500).send(erro)
    }

}

const adicionarProfissional = async (req, res) => {
    try {
        const { nome, especialidade, telefone } = req.body

        if (!nome, !especialidade, !telefone) {
            res.status(400).send({ message: "todos os campos devem ser enviados" })
        }

        const profissional = await svcProfissional.create({
            nome_profissional: nome,
            especialidade: especialidade,
            telefone: telefone

        })

        if (!profissional) {
            res.status(400).send({ message: "error ao cadastrar profissional" })
        }

        res.status(201).send({ message: "profissional cadastrado com sucesso!", profissional })

    } catch (erro) {
        res.status(500).send(erro)
        console.log(erro)
    }
}

const getProfissionalById = async (req, res) => {
    try {
        const profissional = await svcProfissional.findById(req.params.id)
        if (!profissional) {
            res.status(400).send({ message: "error ao buscar profissional" })
        }

        res.status(201).send({ message: "profissional cadastrado com sucesso!", profissional })

    } catch (erro) {
        res.status(500).send(erro)

    }
}

const excluirProfissional = async (req, res) => {

    try {
        await svcProfissional.deleteById(req.params.id)
        res.status(200).send({ message: "Cliente deletado com sucesso!" })
    } catch (erro) {
        res.status(500).send(erro)
    }
}


export default { indexProfissional, adicionarProfissional, excluirProfissional, getProfissionalById }