const express = require("express")
const app = express()
const handlebars = require('express-handlebars')
const Post = require('./models/Post')

// Config
    // Template engine
app.engine('handlebars', handlebars.engine({defaultLayout: 'main'}))
app.set('view engine', 'handlebars')

// Permite que o express leia dados enviados pelo cliente e coloque em req.body
app.use(express.urlencoded({extended: false}))
app.use(express.json())

// Rotas

app.get('/', function(req, res) {
    res.render('home')
})

app.get('/cad', function(req, res){
    res.render('formulario')
})

app.post('/add', (req, res) => {
    Post.create({
        titulo: req.body.titulo,
        conteudo: req.body.conteudo
    }).then(() => {
        return res.redirect('/')
    }).catch((erro) => {
        res.send('erro: ' + erro)
    })



})





app.listen(8081, () => {
    console.log("Servidor rodando!")
})
