import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "http://localhost:1337/graphql",
  documents: ["src/**/*.tsx", "src/**/*.astro"],
  generates: {
    "./src/gql/": {
      preset: "client",
    },
  },
};

export default config;
