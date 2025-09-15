import { generateCustomData } from "./data-gen";
import fetch from "node-fetch";

async function sendSingleWord(word: string): Promise<boolean> {
  try {
    const response = await fetch("http://localhost:3000/process", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: word }),
    });

    const result = (await response.json()) as { success: boolean };
    return result.success;
  } catch (error) {
    console.error("Error sending word:", error);
    return false;
  }
}

async function sendWordsSequentially(count: number, strLength: number = 8) {
  const data = generateCustomData(count, strLength);

  console.log(`Starting to send ${count} words...`);
  console.log("----------------------------------------");

  for (let i = 0; i < data.length; i++) {
    const word = data[i].data;
    console.log(`Sending word ${i + 1}/${count}: ${word}`);

    await sendSingleWord(word);

    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

// Ejemplo: enviar 10 palabras de 5 caracteres cada una
sendWordsSequentially(10, 5);
