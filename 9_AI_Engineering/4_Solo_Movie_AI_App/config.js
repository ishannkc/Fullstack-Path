import 'dotenv/config'
import { GoogleGenAI } from '@google/genai'
import { createClient } from '@supabase/supabase-js'


export const popchoiceAI = new GoogleGenAI({

})
// console.log(popchoiceAI.apiKey)

export const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_API_KEY)
// console.log(supabase)
