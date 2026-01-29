const fastify = require('fastify')({ logger: true })

// Rota principal: o que aparece quando alguém visita o site
fastify.get('/', async (request, reply) => {
  return { 
    empresa: "Inoutia", 
    mensagem: "Servidor padrão 2026 ativo!",
    status: "Operacional"
  }
})

// Função para ligar o servidor
const start = async () => {
  try {
    // Usamos a porta 10000 porque o Render gosta dela por padrão
    await fastify.listen({ port: 10000, host: '0.0.0.0' })
    console.log('🚀 Servidor da Inoutia rodando!')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()
