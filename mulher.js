const express = require ("express")
const router = express.Router()

const app = express()
const porta = 3333

function mostraMulher(request, response) {
    response.json({
        nome: 'Luciana Guigues',
        imagem: 'https://media.licdn.com/dms/image/v2/D4D03AQEazt7acrk9vA/profile-displayphoto-crop_800_800/B4DZl3pct3IcAI-/0/1758648981517?e=1762387200&v=beta&t=_wO8eTNMojFh9Uvglmp26satRcKEUNGvep79963CFE4',
        minibio: 'Desenvolvedora em formação'
    })
}

function mostraPorta () {
    console.log('Servidor criado e rodadando na porta', porta)
}

app.use(router.get('/mulher', mostraMulher))
app.listen(porta, mostraPorta)