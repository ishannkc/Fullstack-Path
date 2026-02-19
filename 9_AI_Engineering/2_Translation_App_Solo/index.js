import { GoogleGenAI } from "@google/genai";

document.getElementById('translate-btn').addEventListener('click', ()=>{
    checkTextAreaValue()
    // translateText()
})


const textAreaInput = document.getElementById('input-text')

function checkTextAreaValue(){
    if(textAreaInput.value.trim() === ''){
        alert('Please enter a valid sentence!')
    }
    return
}

const pollyglotAI = new GoogleGenAI({
    apiKey : import.meta.env.VITE_GEMINI_API_KEY
})

const systemPrompt  = `
                        You are a professional language translator, Whatever the user gives their question or claim in you have to translate that sentence and answer it in 
                        the selected language. The selected language is Nepali
`
const userPrompt = `
                Hello! What is your name?
`
async function translateText(){
    try{
        const response = await pollyglotAI.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: [
                {
                    text:systemPrompt
                },
                {
                    text:userPrompt
                }
            ]
        })
        if(!response){
            throw Error('Something went wrong!')
        }
        console.log(response.text)
    } catch(err){
        alert(err)
    }
}

