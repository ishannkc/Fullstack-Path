import { createClient } from "@supabase/supabase-js";
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config'

export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_API_KEY)

export const ai = new GoogleGenAI({})
// console.log(ai.apiKey)
// console.log(process.env.SUPABASE_URL, process.env.SUPABASE_API_KEY)