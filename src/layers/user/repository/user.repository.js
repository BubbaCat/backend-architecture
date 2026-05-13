// =============================================
// 📦 REPOSITORY — слой работы с данными
// Не знает про HTTP и бизнес-логику.
// Только CRUD-операции с хранилищем.
// =============================================

export function createUserRepository() {
  const users = new Map();
  let idCounter = 1;

  return {
    async save(user) {
      const saved = { ...user, id: String(idCounter++), createdAt: new Date().toISOString() };
      users.set(saved.id, saved);
      return saved;
    },

    async findAll() {
      return Array.from(users.values());
    },

    async findById(id) {
      return users.get(id) || null;
    },

    async findByEmail(email) {
      for (const user of users.values()) {
        if (user.email === email) return user;
      }
      return null;
    },

    async deleteById(id) {
      return users.delete(id);
    },
  };
}
