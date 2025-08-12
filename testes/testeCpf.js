import { cpf } from "cpf-cnpj-validator"
import validator from 'validator'
import * as bcrypt from 'bcrypt'

const cliente01 = {
    nome: 'testando som',
    clientCpf: "0000000000",
    clientEmail: 'emailteste666@gmail.com',
    passwordSemhash: 'Testesenha09'
}
const regex1 = /\d/
const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/
const salt = 10

function validarNome(nome) {
    regex1.test(nome)
    if (regex1.test(nome) === true) {
        return console.log(`O campo de NOME não deve conter números: ${cliente01.nome}`)
    } else if (!nome) {
        return console.log('Preencha o campo de nome por favor')
    } else {
        return console.log('Nome verificado e aceito com sucesso')
    }
}

function validarCpf(cpfTeste) {
    if (cpf.isValid(cpfTeste) === true){
        return console.log(`O cpf de número ${cpf.format(cpfTeste)} está dentro das normas`)
    } else {
        return console.log('Verifique se o modelo de cpf segue a forma: 123.456.789.10')
    }
}

function validarEmail(emailTeste){
    if (validator.isEmail(emailTeste) === true) {
        return console.log(`O email ${emailTeste} é válido`)
    } else return console.log('Por favor, verifique novamento o email utilizado')
}

function validarSenha(senhazinha) {
    if (regex.test(senhazinha) === false) {
        return console.log('Verifique a senha. Ela deve ter no mínimo 8 caracteres, um número e uma letra maiúscula')
    } else {
        bcrypt.hash(senhazinha, salt).then(function(hash){
            console.log("hash gerado", hash)
            return hash
        })
        .catch(err => console.error(err))
    }
}

validarNome(cliente01.nome)
validarCpf(cliente01.clientCpf)
validarEmail(cliente01.clientEmail)
validarSenha(cliente01.passwordSemhash)