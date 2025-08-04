import { createKnowledgeDescriptor } from "@cognigy/extension-tools";

export const myKnowledgeImport = createKnowledgeDescriptor({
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
	listSources: async ({config: { name, categories }}) => {
		return categories.map((category) => (
			{
				name: `${name} - ${category}`,
				description: `Chuck Norris jokes about ${category}`,
				tags: ["chuck norris"],
				data: {
					category
				}
			}
		));
	},
	processSource: async ({ config, source }) => {
		const result = [];
		for (let i = 0; i < config.amount; i++) {
			try {
				const joke = await (await fetch(`https://api.chucknorris.io/jokes/random?category=${source.data.category}`)).json();
				if (joke.value) {
					result.push({
						text: joke.value,
						data: {}
					});
				}
			} catch (_) {}
		}
		return result;
	}
});