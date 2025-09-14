import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: "AIzaSyCGpLdZtXNsAadgTdWCk-p9ifzk7AlRb-8",
});

const sample = {
    "name": "Thanksgiving",
    "description": "bla bla bla",
    "country": "US",
    "type": ["National"],
};

const responseSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            name: {
                type: Type.STRING,
                description: "The name of the holiday.",
            },
            // description: {
            //     type: Type.STRING,
            //     description: "A brief description of the holiday.",
            // },
            country: {
                type: Type.STRING,
                description:
                    "The country where the holiday is primarily observed (use ISO 3166-1 alpha-2 code if possible).",
            },
            type: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING,
                },
                description:
                    "The type(s) of holiday (e.g., National, Cultural, Religious, Observance).",
            },
        },
        required: ["name", "type"],
    },
};

function buildPrompt(date) {
    return `Build comprehensive list of holidays and observances around the world on ${date} as json`;
}

async function main() {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: buildPrompt("2025-04-27"),
        // config: {
        //     responseMimeType: "application/json",
        //     responseSchema,
        // },
        tools: [{ google_search_retriever: {} }],
    });

    console.log(response.text);
}

main();
