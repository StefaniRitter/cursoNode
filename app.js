const express = require("express")
const app = express()
const handlebars = require('express-handlebars')
const Post = require('./models/Post')

// Config
    // Template engine
app.engine('handlebars', handlebars.engine({defaultLayout: 'main', runtimeOptions: {
        allowProtoPropertiesByDefault: true,
        allowProtoMethodsByDefault: true
    }
}))
app.set('view engine', 'handlebars')

// Permite que o express leia dados enviados pelo cliente e coloque em req.body
app.use(express.urlencoded({extended: false}))
app.use(express.json())

// Rotas

app.get('/', function(req, res) {
    // retorna um array c todos os posts da tabela e recebe os posts no primeiro parâmetro do then
    Post.findAll({order: [['id', 'ASC']]}).then((posts) => {
            // renderiza o arquivo home.handlebars e passa uma variavel com nome posts atribuindo os posts pra variavel
            res.render('home', {posts: posts})
    })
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

/*
app.get('/deletar/:id', (req, res) => {
    Post.destroy({where: {'id': req.params.id}}).then((linhasDeletadas) => {
        if (linhasDeletadas == 0){
            res.send("A postagem não existe!")
        } else {
            res.send("Postagem deletada com sucesso!")
        }
        
    }).catch((erro) => {
        res.send("Erro ao deletar postagem!")
    })
})
*/

app.delete('/post/:id', (req, res) => {
    Post.destroy({where: {'id': req.params.id}}).then((linhasDeletadas) => {
        if (linhasDeletadas == 0){
            res.send("A postagem não existe!")
        } else {
            res.send("Postagem deletada com sucesso!")
        }
    }).catch((erro) => {
        res.send("Erro ao apagar: " + erro)
    })

})

app.listen(8081, () => {
    console.log("Servidor rodando!")
})
