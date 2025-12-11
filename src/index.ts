console.log(" EL INDEX.TS SE ESTÁ EJECUTANDO ");

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import * as dotenv from "dotenv";
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";
import { connectToMongo } from "./db/mongo";
import { getUserFromToken } from "./auth/context";

dotenv.config();

console.log("=== INICIO DEL INDEX.TS ===");

const startServer = async () => {
  await connectToMongo();
  console.log(" Conectada a MongoDB!");

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 3000 },
    context: async ({ req }) => {
      const token = req.headers.authorization || "";
      const user = await getUserFromToken(token);
      return { user };
    },
  });

  console.log("Servidor listo en:", url);
};

startServer();
