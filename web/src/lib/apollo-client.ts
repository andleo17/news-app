import { ApolloClient, InMemoryCache } from "@apollo/client/core";
import { STRAPI_API_URL, STRAPI_TOKEN } from "./constants";

const client = new ApolloClient({
  uri: STRAPI_API_URL,
  cache: new InMemoryCache(),
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
  },
});

export { client };
