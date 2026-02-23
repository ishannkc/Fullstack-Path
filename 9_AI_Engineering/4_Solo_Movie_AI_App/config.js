import { GoogleGenAI } from '@google/genai'
import { createClient } from '@supabase/supabase-js'
import 'dotenv/config'

export const popchoiceAI = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})
// console.log(popchoiceAI.apiKey)

export const supabase = createClient(
    process.env.SUPABASE_URL,
  process.env.SUPABASE_API_KEY
)
// console.log(supabase)
