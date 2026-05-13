// =============================================
// 🏁 SERVER — сборка приложения (Composition Root)
// Здесь слои «склеиваются» вместе.
// =============================================

import Fastify from 'fastify';

import { AppError } from '../errors/index.js';
import { createUserRepository } from './user/repository/user.repository.js';
import { createUserService } from './user/service/user.service.js';
import { createUserController } from './user/controller/user.controller.js';
import { registerUserRoutes } from './user/routes/user.routes.js';

const fastify = Fastify({ logger: true });

// ---- Композиция (DI) ----
const userRepository = createUserRepository();
const userService = createUserService({ userRepository });

const userController = createUserController({ userService });



// ---- Роуты ----
registerUserRoutes(fastify, userController);



// ---- Глобальный обработчик ошибок ----
// Переводит бизнес-ошибки в HTTP-ответы
fastify.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ error: error.message });
  }
  fastify.log.error(error);
  return reply.status(500).send({ error: 'Внутренняя ошибка сервера' });
});




// ---- Запуск ----
try {
  await fastify.listen({ port: 3001, host: '0.0.0.0' });
  console.log('✅ Сервер со слоённой архитектурой запущен на http://localhost:3001');
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
