// To run this code you need to install the following dependencies:
// npm install @google/genai
// npm install -D @types/node

import { GoogleGenAI, PersonGeneration } from "@google/genai";
import { writeFile } from "node:fs";

function saveBinaryFile(fileName, content) {
  writeFile(fileName, content, "utf8", (err) => {
    if (err) {
      console.error(`Error writing file ${fileName}:`, err);
      return;
    }
    console.log(`File ${fileName} saved to file system.`);
  });
}

async function main() {
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyCGpLdZtXNsAadgTdWCk-p9ifzk7AlRb-8",
  });

  const response = await ai.models.generateImages({
    model: "models/imagen-4.0-generate-001",
    prompt:
      `Flamboyantly costumed donkeys (black, gray, brown, and white) passionately celebrate New Year's Day, in Maori Tā Moko style`,
    config: {
      numberOfImages: 4,
      outputMimeType: "image/jpeg",
      personGeneration: PersonGeneration.ALLOW_ALL,
      aspectRatio: "16:9",
      imageSize: "2K",
    },
  });

  if (!response?.generatedImages) {
    console.error("No images generated.");
    return;
  }

  if (response.generatedImages.length !== 4) {
    console.error(
      "Number of images generated does not match the requested number.",
    );
  }

  for (let i = 0; i < response.generatedImages.length; i++) {
    if (!response.generatedImages?.[i]?.image?.imageBytes) {
      continue;
    }
    const fileName = `image_${i}.jpeg`;
    const inlineData = response?.generatedImages?.[i]?.image?.imageBytes;
    const buffer = Buffer.from(inlineData || "", "base64");
    saveBinaryFile(fileName, buffer);
  }
}

main();
