// =============================================
// 🎯 ДЕМО: Service работает БЕЗ HTTP
// Главная фишка слоённой архитектуры:
// бизнес-логика не привязана к веб-серверу.
// =============================================

import { createUserRepository } from './user/repository/user.repository.js';
import { createUserService } from './user/service/user.service.js';

// Создаём Service вручную, без сервера
const repo = createUserRepository();
const userService = createUserService({ userRepository: repo });

async function demo() {
  console.log('=== ДЕМО: Service без HTTP ===\n');

  // Создаём пользователей
  const alice = await userService.createUser({ name: 'Alice', email: 'alice@test.com' });
  console.log('Создан пользователь:', alice);

  const bob = await userService.createUser({ name: 'Bob', email: 'bob@test.com' });
  console.log('Создан пользователь:', bob);

  // Получаем всех
  const all = await userService.getUsers();
  console.log('\nВсе пользователи:', all);

  // Поиск
  const found = await userService.getUsers('ali');
  console.log('\nПоиск "ali":', found);

  // Получаем по ID
  const user = await userService.getUser(alice.id);
  console.log('\nПользователь по ID:', user);

  // Пытаемся создать дубликат — ошибка
  try {
    await userService.createUser({ name: 'Alice 2', email: 'alice@test.com' });
  } catch (err) {
    console.log('\nОжидаемая ошибка:', err.message);
  }

  // Невалидные данные — ошибка
  try {
    await userService.createUser({ name: 'A', email: 'bad' });
  } catch (err) {
    console.log('Ожидаемая ошибка:', err.message);
  }

  // Удаляем
  await userService.deleteUser(bob.id);
  const remaining = await userService.getUsers();
  console.log('\nПосле удаления Bob:', remaining);

  console.log('\n=== ДЕМО завершено ===');
  console.log('Ни одного HTTP-запроса. Service работает автономно!');
  process.exit(0);
}

demo();
