import {createKnowledgeConnector} from "@cognigy/extension-tools";

export const myKnowledgeImport = createKnowledgeConnector({
  type: "chuckNorrisJokes",
  label: "Get some Chuck Norris jokes",
  summary: "This will import Chuck Norris jokes",
  fields: [
    {
      key: "name",
      label: "Source name prefix",
      type: "text",
      params: {
        required: true
      }
    },
    {
      key: "categories",
      label: "Categories to fetch",
      type: "textArray",
      params: {
        required: true
      }
    },
    {
      key: "amount",
      label: "Number of jokes per source",
      type: "number",
    },
    {
      key: "connection",
      label: "Connection (unused in the code)",
      type: "connection",
      params: {
        connectionType: "api-key",
      }
    },
  ] as const,
  function: async ({config: {name, categories, amount}, api}) => {
    for (const category of categories) {
      const {knowledgeSourceId} = await api.createKnowledgeSource({
        chunkCount: amount,
        description: `Chuck Norris jokes about ${category}`,
        name: `${name} - ${category}`,
        tags: ["chuck norris"]
      });

      for (let i = 0; i < amount; i++) {
        const joke = await (await fetch(`https://api.chucknorris.io/jokes/random?category=${category}`)).json();
        await api.createKnowledgeChunk({
          text: joke?.value,
          knowledgeSourceId
        });
      }
    }
  },
});