// =============================================
// 🌐 CONTROLLER — HTTP in/out
// Знает про req/res, статус-коды, headers.
// Не содержит бизнес-логику — только вызывает Service.
// =============================================


export function createUserController({ userService }) {
  return {
    async create(request, reply) {
      const user = await userService.createUser(request.body);
      return reply.status(201).send(user);
    },

    async list(request, reply) {
      const { search } = request.query;
      const users = await userService.getUsers(search);
      return reply.send(users);
    },

    async get(request, reply) {
      const { id } = request.params;
      const user = await userService.getUser(id);
      return reply.send(user);
    },

    async remove(request, reply) {
      const { id } = request.params;
      await userService.deleteUser(id);
      return reply.status(204).send();
    },
  };
}
