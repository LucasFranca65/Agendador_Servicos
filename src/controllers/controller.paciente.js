import svcPaciente from '../services/service.paciente.js'

const indexPacientes = async (req, res) => {

    try {
        const pacientes = await svcPaciente.findAll()
        res.status(200).send({ message: "pacientes cadastrados:", pacientes })

    } catch (erro) {
        res.status(500).send(erro)
    }

}

const adicionarPacientes = async (req, res) => {
    try {
        const { nome, cpf, telefone, email } = req.body

        if (!nome, !cpf, !telefone, !email) {
            res.status(400).send({ message: "todos os campos devem ser enviados" })
        }

        const paciente = await svcPaciente.create({
            nome_paciente: nome,
            paciente_cpf: cpf,
            telefone: telefone,
            email: email
        })

        if (!paciente) {
            res.status(400).send({ message: "error ao cadastrar paciente" })
        }

        res.status(201).send({ message: "paciente cadastrado com sucesso!", paciente })

    } catch (erro) {
        res.status(500).send(erro)
        console.log(erro)
    }

}

const getPacienteById = async (req, res) => {
    try {
        const paciente = await svcPaciente.findById(req.params.id)
        if (!paciente) {
            res.status(400).send({ message: "error ao buscar paciente" })
        }

        res.status(201).send({ message: "paciente cadastrado com sucesso!", paciente })

    } catch (erro) {
        res.status(500).send(erro)

    }
}

const deletePaciente = async (req, res) => {
    try {
        await svcPaciente.deleteById(req.params.id)
        res.status(200).send({ message: "Cliente deletado com sucesso!" })
    } catch (erro) {
        res.status(500).send(erro)
    }


}

const editarPaciente = async (req, res) => {
    try {

        const { nome, cpf, telefone, email } = req.body

        const paciente = await svcPaciente.findById(req.params.id)
        if (!paciente) {
            res.status(400).send({ message: "error ao buscar paciente" })
        }

        if (nome) {
            paciente.nome_paciente = nome
        }
        if (cpf) {
            paciente.paciente_cpf = cpf

        }
        if (telefone) {
            paciente.telefone = telefone

        }
        if (email) {
            paciente.email = email
        }

        paciente.save()

    } catch (erro) {
        res.status(500).send(erro)

    }
}

export default { indexPacientes, adicionarPacientes, getPacienteById, editarPaciente, deletePaciente }