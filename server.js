const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('public'))

let pedidos = []

// carregar pedidos salvos
if (fs.existsSync('pedidos.json')) {
  pedidos = JSON.parse(fs.readFileSync('pedidos.json'))
}

// salvar pedidos
function salvarPedidos() {
  fs.writeFileSync('pedidos.json', JSON.stringify(pedidos))
}

// simulador de pedidos
setInterval(() => {
  const novo = {
    id: Math.floor(Math.random() * 10000),
    cliente: 'Cliente Teste',
    valor: (Math.random() * 100).toFixed(2),
    plataforma: Math.random() > 0.5 ? 'iFood' : 'Keeta'
  }

  pedidos.unshift(novo)
  salvarPedidos()
}, 5000)

// API
app.get('/api/pedidos', (req, res) => {
  res.json(pedidos)
})

// SERVIDOR LIBERADO NA REDE (IMPORTANTE 🔥)
app.listen(3000, '0.0.0.0', () => {
  console.log('Servidor rodando na rede em http://192.168.1.73:3000')
})