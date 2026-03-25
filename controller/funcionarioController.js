const express = require('express');
const router = express.Router();
const repository = require('../repository/funcionarioRepository');
 
router.get('/funcionarios', async (req, res) => {
  try {
    const funcionarios = await repository.listar();
    res.json(funcionarios);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao listar funcionários', detalhes: err.message });
  }
});
 
router.post('/funcionarios', async (req, res) => {
  try {
    const { nome, cpf, funcao } = req.body;
    if (!nome || !cpf || !funcao) {
      return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
    }
    await repository.cadastrar({ nome, cpf, funcao });
    res.status(201).json({ mensagem: 'Funcionário cadastrado com sucesso!' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao cadastrar funcionário', detalhes: err.message });
  }
});
 
module.exports = router;