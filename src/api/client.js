import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
  
  constructor() {
    const apiKey = process.env.REACT_APP_API_KEY
    if (!apiKey) {
      throw new Error("apiKey error")
    }
    this.genAI = new GoogleGenerativeAI(apiKey)
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
  }

  async generateResponse(messages) {
    try {
      const result = await this.model.generateContent(messages)
      const response = await result.response
      return response.text()
    } catch (error) {
      console.error("response error", error)
      throw new Error("response error") 
    }
  }
}