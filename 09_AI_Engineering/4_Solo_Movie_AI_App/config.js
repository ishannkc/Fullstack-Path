import { GoogleGenAI } from '@google/genai'
import { createClient } from '@supabase/supabase-js'


export const popchoiceAI = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
})
// console.log(popchoiceAI.apiKey)

export const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY
)
// console.log(supabase)
