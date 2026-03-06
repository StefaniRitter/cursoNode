const express = require("express")
const app = express()
const handlebars = require('express-handlebars')
const Sequelize = require('sequelize')



// Config
    // Template engine
app.engine('handlebars', handlebars({defaultLayout: 'main'}))
app.set('view engine', 'handlebars')

// Conexão com o banco de dados 
const sequelize = new Sequelize("teste_node_db", "root", "stefani123", {
    host: 'localhost',
    dialect: 'mysql'
})

// Rotas

app.get('/cad', function(req, res){
    res.render('formulario')
})



app.listen(8081, () => {
    console.log("Servidor rodando!")
})