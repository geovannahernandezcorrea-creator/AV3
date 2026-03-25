const db = require('../server/db');
 
function listar() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM funcionario', (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}
 
function cadastrar(funcionario) {
  return new Promise((resolve, reject) => {
    const { nome, cpf, funcao } = funcionario;
    db.query(
      'INSERT INTO funcionario (nome, cpf, funcao) VALUES (?, ?, ?)',
      [nome, cpf, funcao],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}
 
module.exports = { listar, cadastrar };
 