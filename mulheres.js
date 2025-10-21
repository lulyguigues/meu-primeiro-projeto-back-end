const express = require ("express")
const router = express.Router()

const app = express()
const porta = 3333

const mulheres = [
    {
         nome: 'Luciana Guigues',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQEazt7acrk9vA/profile-displayphoto-crop_800_800/B4DZl3pct3IcAI-/0/1758648981517?e=1762387200&v=beta&t=_wO8eTNMojFh9Uvglmp26satRcKEUNGvep79963CFE4',
        minibio: 'Desenvolvedora em formação'
    },
    {
        nome: 'Simara Conceição',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQE8tKpHlgqZfA/profile-displayphoto-shrink_800_800/B4DZdBMOAAHAAg-/0/1749145412836?e=1762387200&v=beta&t=x0RwaQZdbOmGAoa_-RvHgJjVR4b2ArD8gDMq18q-U0k',
        minibio: 'Desenvolvedora e Instrutora'
    },
    {
        nome: 'Iana Chan',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQH94QQ7TrKasQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1686007268307?e=1762387200&v=beta&t=aS7BRWPqIUX582G-wY9wYAml4fl5cVsGQXkYBojeCoc',
        minibio: 'Fundadora da Programaria'
    }
]

function mostraMulheres (request, response) {
    response.json(mulheres)
}

function mostraPorta () {
    console.log('Servidor criado e rodadando na porta', porta)
}

app.use(router.get('/mulheres', mostraMulheres))
app.listen(porta, mostraPorta)