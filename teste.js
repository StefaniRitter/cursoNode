const Sequelize = require('sequelize')

//criando a conexão com o banco
const sequelize = new Sequelize("teste_node_db", "root", "stefani123", {
    host: 'localhost',
    dialect: 'mysql'
})

sequelize.authenticate().then( () => {
    //criando o modelo da tabela, é como se fosse uma classe
    const Pessoa = sequelize.define('pessoas', {
        nome: {
            type: Sequelize.STRING
        },
        idade: {
            type: Sequelize.INTEGER
        },
        altura: {
            type: Sequelize.FLOAT
        }
    })

    //cria de fato a tabela a partir do modelo (tipo instanciar)
    Pessoa.sync({force: true})

    console.log("Tabela criada com sucesso!")

}).catch(() => {
    console.log("Algo deu errado na conexão com o banco!")
})

Pessoa.create({
    nome: "Ste",
    idade: 20,
    altura: 1.62
})

