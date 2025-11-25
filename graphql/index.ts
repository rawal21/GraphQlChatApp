import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { makeExecutableSchema } from "@graphql-tools/schema";


import  chatResolver from "../app/modules/chat/chat.resolver";
import chatSchema from "../app/modules/chat/chat.schema";

import { authSchema } from "../app/modules/auth/auth.schema";
import { AuthResolver } from "../app/modules/auth/auth.resolver";
export const schema = makeExecutableSchema({
  typeDefs: mergeTypeDefs([chatSchema , authSchema]),
  resolvers: mergeResolvers([chatResolver , AuthResolver]),
});
