// =============================================
// 🛣️ ROUTER — привязка URL к обработчикам
// =============================================

export function registerUserRoutes(fastify, controller) {
  fastify.post('/users', controller.create);
  fastify.get('/users', controller.list);
  fastify.get('/users/:id', controller.get);
  fastify.delete('/users/:id', controller.remove);
}
