CREATE TABLE usuarios(
    nome VARCHAR(50),
    email VARCHAR(100),
    idade INT
);

INSERT INTO usuarios(nome, email, idade) VALUES(
    "luis", 
    "luis@gmail.com",
    20
);

DELETE FROM usuarios WHERE nome="stefani";

UPDATE usuarios SET nome = "luis atualizado" WHERE nome = "luis";