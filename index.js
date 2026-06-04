import { GoogleGenAI } from "@google/genai"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

const ai = new GoogleGenAI( { apiKey: GEMINI_API_KEY } )

run()

async function run() {

	const response = await ai.models.generateContent( {
		model: "gemini-2.5-flash",
		contents: "Sen nima qila olasan?",
	} )

	console.log( response.candidates[ 0 ].content.parts[ 0 ].text )
}
