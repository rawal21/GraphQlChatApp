// src/graphql/auth/auth.resolver.ts

import authService from "./auth.service";
export const AuthResolver = {
  Mutation: {
    register: async (_: any, { username, password }: any) => {
      return authService.register(username, password);
    },

    login: async (_: any, { username, password }: any) => {
      return authService.login(username, password);
    },
  },

  
     Query: {
    fetchUser: async () => {
      const users = await authService.fetchAllUser();
      return users.map(u => ({
        id: String(u._id),   // map _id to id
        username: u.username
      }));
    },
  },
};
