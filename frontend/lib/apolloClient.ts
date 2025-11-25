"use client";

import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  split
} from "@apollo/client";

import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from "graphql-ws";
import { getMainDefinition } from "@apollo/client/utilities";

// Attach token on every HTTP request
const httpLink = new HttpLink({
  uri: "http://localhost:4000/graphql",

});

// WebSocket Auth
const wsLink = typeof window !== "undefined"
  ? new GraphQLWsLink(
      createClient({
        url: "ws://localhost:4000/graphql",
      })
    )
  : null;

// Split between query/mutation (HTTP) and subscription (WS)
const link =
  typeof window !== "undefined"
    ? split(
        ({ query }) => {
          const def = getMainDefinition(query);
          return def.kind === "OperationDefinition" && def.operation === "subscription";
        },
        wsLink!,
        httpLink
      )
    : httpLink;

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
