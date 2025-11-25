// src/server.ts
import * as dotenv from "dotenv";
dotenv.config();

import { createServer } from "http";
import express from "express";
import cors from "cors";
import { createYoga } from "graphql-yoga";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";

import { schema } from "./graphql/index";
import connectDB from "./app/config/db";
import { verifyToken } from "./app/utils/jwt";

async function startServer() {
  await connectDB();

  const app = express();

  app.use(
    cors({
      origin: "*",
      credentials: true,
    })
  );

  const yoga = createYoga({
    schema,
    graphqlEndpoint: "/graphql",
    graphiql: true,
    maskedErrors: false,
    context: async ({ request }) => {
      const auth = request.headers.get("authorization") || "";
      let user = null;

      try {
        if (auth.startsWith("Bearer ")) {
          const token = auth.split(" ")[1];
          user = verifyToken(token);
        }
      } catch (err) {
        user = null;
      }

      return { user };
    },
  });

  const server = createServer(yoga);

  // --- WebSocket Server ---
  const wsServer = new WebSocketServer({
    server,
    path: "/graphql",
  });

  // IMPORTANT: Yoga v3 → use getEnveloped(), NOT getSchema()
  const { schema: gqlSchema } = yoga.getEnveloped();

  useServer(
    {
      schema: gqlSchema,
    },
    wsServer
  );

  server.listen(4000, () => {
    console.log("🚀 GraphQL Yoga running at http://localhost:4000/graphql");
    console.log("📡 Subscriptions ready at ws://localhost:4000/graphql");
  });
}

startServer();
