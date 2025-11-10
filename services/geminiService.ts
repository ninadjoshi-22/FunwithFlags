import { GoogleGenAI, Type } from "@google/genai";
import { Country } from '../types';

export const fetchAllCountries = async (): Promise<Country[]> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Generate a JSON array of all countries in the world recognized by the UN. Each object in the array should have two properties: 'name' for the common English country name and 'code' for its two-letter ISO 3166-1 alpha-2 code.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: {
                      type: Type.STRING,
                      description: "The common English name of the country."
                    },
                    code: {
                      type: Type.STRING,
                      description: "The two-letter ISO 3166-1 alpha-2 code for the country."
                    }
                  },
                  required: ["name", "code"]
                }
            }
        }
    });

    const jsonText = response.text;
    const countries: { name: string; code: string }[] = JSON.parse(jsonText);

    // Standardize code to lowercase
    return countries.map(country => ({ ...country, code: country.code.toLowerCase() }));
};
