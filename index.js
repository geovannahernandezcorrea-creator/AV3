require('dotenv').config();
const express = require('express');
const cors = require('cors');
const funcionarioController = require("./controller/funcionarioController");
 
require("./server/db");

const app = express();
const PORT = process.env.PORT || 3071;
 
app.use(cors());
app.use(express.json());
app.use('/', funcionarioController);
 
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});