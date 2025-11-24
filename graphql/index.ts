import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { makeExecutableSchema } from "@graphql-tools/schema";


import  chatResolver from "../app/modules/chat/chat.resolver";
import chatSchema from "../app/modules/chat/chat.schema";

export const schema = makeExecutableSchema({
  typeDefs: mergeTypeDefs([chatSchema]),
  resolvers: mergeResolvers([chatResolver]),
});
