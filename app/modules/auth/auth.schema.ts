// src/graphql/auth/auth.schema.ts
export const authSchema = /* GraphQL */ `
  type User {
    id: ID!
    username: String!
  }

  type AuthResponse {
    token: String!
    user: User!
  }

  type Mutation {
    register(username: String!, password: String!): AuthResponse!
    login(username: String!, password: String!): AuthResponse!
  }

   type Query {
    fetchUser: [User!]
  }
`;
