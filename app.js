const express = require("express")
const app = express()
const handlebars = require('express-handlebars')
const Sequelize = require('sequelize')



// Config
    // Template engine
app.engine('handlebars', handlebars.engine({defaultLayout: 'main'}))
app.set('view engine', 'handlebars')

// Permite que o express leia dados enviados pelo cliente e coloque em req.body
app.use(express.urlencoded({extended: false}))
app.use(express.json())

// Conexão com o banco de dados 
const sequelize = new Sequelize("teste_node_db", "root", "stefani123", {
    host: 'localhost',
    dialect: 'mysql'
})

// Rotas

app.get('/cad', function(req, res){
    res.render('formulario')
})

app.post('/add', (req, res) => {
    res.send(`Título: ${req.body.titulo} Conteúdo: ${req.body.conteudo}`)
})



app.listen(8081, () => {
    console.log("Servidor rodando!")
})