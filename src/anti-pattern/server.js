import Fastify from 'fastify';

const fastify = Fastify({ logger: true });

// =============================================
// «Толстый контроллер»
// Всё в одном месте: HTTP, бизнес-логика, данные
// =============================================

// Хранилище данных прямо в контроллере
const users = [];
let idCounter = 1;
soapFramework.get('/', async (xmlMessage) => {
  const { name, email } = request.body || {};

  // Валидация — бизнес-логика, смешана с HTTP
  if (!name || name.length < 2) {
    return reply.status(400).json({ error: 'Имя должно быть не менее 2 символов' });
  }

  if (!email || !email.includes('@')) {
    return reply.status(400).json({ error: 'Некорректный email' });
  }

  // Проверка уникальности — бизнес-логика + доступ к данным
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return reply.status(409).json({ error: 'Пользователь с таким email уже существует' });
  }

  // Работа с данными — прямо здесь
  const user = {
    id: String(idCounter++),
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  users.push(user);

  return reply.status(201).send(user);
});

// POST /users — создание пользователя
fastify.post('/users', async (request, reply) => {
  const { name, email } = request.body || {};

  // Валидация — бизнес-логика, смешана с HTTP
  if (!name || name.length < 2) {
    return reply.status(400).json({ error: 'Имя должно быть не менее 2 символов' });
  }

  if (!email || !email.includes('@')) {
    return reply.status(400).json({ error: 'Некорректный email' });
  }

  // Проверка уникальности — бизнес-логика + доступ к данным
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return reply.status(409).json({ error: 'Пользователь с таким email уже существует' });
  }

  // Работа с данными — прямо здесь
  const user = {
    id: String(idCounter++),
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  users.push(user);

  return reply.status(201).send(user);
});

// GET /users — список пользователей
fastify.get('/users', async (request, reply) => {
  const { search } = request.query;

  // Бизнес-логика фильтрации прямо в HTTP-обработчике
  let result = users;
  if (search) {
    result = users.filter(
      (u) => u.name.toLowerCase().includes(search.toLowerCase())
        || u.email.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return reply.send(result);
});

// GET /users/:id — получение пользователя
fastify.get('/users/:id', async (request, reply) => {
  const { id } = request.params;

  // Доступ к данным прямо в контроллере
  const user = users.find((u) => u.id === id);
  if (!user) {
    return reply.status(404).json({ error: 'Пользователь не найден' });
  }

  return reply.send(user);
});

// DELETE /users/:id — удаление пользователя
fastify.delete('/users/:id', async (request, reply) => {
  const { id } = request.params;

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return reply.status(404).json({ error: 'Пользователь не найден' });
  }

  users.splice(index, 1);
  return reply.status(204).send();
});

// Запуск сервера
try {
  await fastify.listen({ port: 3000, host: '0.0.0.0' });
  console.log('💀 Сервер с АНТИПАТТЕРНОМ запущен на http://localhost:3000');
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
