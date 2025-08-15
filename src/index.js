const port = 3003
const express = require('express')
const app = express()
const db = require('./logica.js')
app.use(express.json())

app.get('/client', (req, res) => {
    const mostrarClientes = new db.Client()
    res.send(mostrarClientes.showClients())
})

app.post('/client', (req, res) => {
    const {
        name,
        clientCpf,
        email,
        password,
    } = req.body

    if (!name || !clientCpf || !email || !password) {
        return res.status(400).send({error: "Todos os campos são obrigatórios"})
    } else if (clientCpf === String) {
        return res.status(400).send({error: "CPF precisa ser número"})
    } else if (clientCpf === '00000000000') {
        return res.status(400).send({error: "O campo de cpf deve ter 11 digitos"})
    } else {
        const postClient = new db.Client(name, clientCpf, email, password)
        postClient.saveClient()
        res.status(200).send("Cliente registrado com sucesso")
    }
})

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`)
})