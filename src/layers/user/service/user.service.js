// =============================================
// 🧠 SERVICE — бизнес-логика
// НЕ знает про HTTP (нет req, res, status-кодов).
// Принимает данные, возвращает данные или бросает ошибку.
// =============================================

import { ValidationError, ConflictError, NotFoundError } from '../../../errors/index.js';


export function createUserService({ userRepository }) {
  return {
    async createUser(data) {
      validateUserData(data);

      const existing = await userRepository.findByEmail(data.email);
      if (existing) {
        throw new ConflictError('Пользователь с таким email уже существует');
      }

      return userRepository.save(data);
    },

    async getUsers(search) {
      const users = await userRepository.findAll();
      if (!search) return users;

      const lower = search.toLowerCase();
      return users.filter(
        (u) => u.name.toLowerCase().includes(lower) || u.email.toLowerCase().includes(lower),
      );
    },

    async getUser(id) {
      const user = await userRepository.findById(id);
      if (!user) {
        throw new NotFoundError('Пользователь не найден');
      }
      return user;
    },

    async deleteUser(id) {
      const deleted = await userRepository.deleteById(id);
      if (!deleted) {
        throw new NotFoundError('Пользователь не найден');
      }
    },
  };
}

function validateUserData(data) {
  if (!data.name || data.name.length < 2) {
    throw new ValidationError('Имя должно быть не менее 2 символов');
  }
  if (!data.email || !data.email.includes('@')) {
    throw new ValidationError('Некорректный email');
  }
}
