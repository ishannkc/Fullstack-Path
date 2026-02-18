import OpenAi from 'openai'
import 'dotenv/config'

const openai = new OpenAi({

    dangerouslyAllowBrowser: true,

})

console.log(openai.apiKey)