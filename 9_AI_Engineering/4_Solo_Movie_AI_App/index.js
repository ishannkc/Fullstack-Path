import { popchoiceAI, supabase } from "./config.js";

document.getElementById('submit-btn').addEventListener('click', handleSubmit)

function handleSubmit(){
        const firstQuestion = document.getElementById('q1').value.trim()
        const secondQuestion = document.getElementById('q2').value.trim()
        const thirdQuestion = document.getElementById('q3').value.trim()

        if(!firstQuestion || !secondQuestion || !thirdQuestion){
            alert('Please answer the required questions properly!')
            return
        }
    const query = [
            `${firstQuestion}`,
            `${secondQuestion}`,
            `${thirdQuestion}`
        ]
        const finalQuery = query.join(' --- ')
        // console.log(finalQuery)
        main(finalQuery)
        
    }



//when pressed Enter key
document.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
        e.preventDefault()
        handleSubmit()
    }
})

async function main(inputQuery){
   const queryEmbedding =  await createQueryEmbeddings(inputQuery)
   console.log('query embedding created')
   const match = await searchMatch(queryEmbedding)
   console.log('Match Found!', match)


   if (!match || match.length === 0 || !match[0]) {
      alert('No matching movie found!');
      return;
   }
   
   console.log(match[0].title, match[0].release_date, match[0].movie_description)
    renderChat(match[0].title, match[0].release_date, match[0].movie_description)

}

function renderChat(title, date, description){
    document.getElementById('questions-view').classList.add('hidden')
   document.getElementById('output-view').classList.remove('hidden')

   document.getElementById('output-view').innerHTML = `

   <img src="assets/popchoice-icon.png" alt="PopChoice Icon" class="icon"/>
         <h1 class="logo">PopChoice</h1>

    <div class="output-box">
      <h2 id="movie-title">${title} (${date})</h2>
      <p id="movie-desc">${description}</p>
    </div>

     <button class="btn" id="again-btn">Go Again</button>
   `
    document.getElementById('again-btn').addEventListener('click', handleReload)
}

async function createQueryEmbeddings(input){
        try{
            const response = await popchoiceAI.models.embedContent({
                model: "gemini-embedding-001",
                contents: input
            })
            if(!response){
                throw new Error ('Error computing embeddings!')
            }

            return response.embeddings[0].values  
            
        } catch (e){
            console.error(`ERROR!: ${e.message}`)
            throw e
        }  
}
async function searchMatch(input){
    console.log('Searching for Match...')
    try{
        const {data, error} = await supabase.rpc('match_mymovies_solo', {
                query_embedding: input,
                match_threshold: 0.50,
                match_count: 1
        })
        if(error){
            console.error('Supabase error:', error);
        }
        return data
    } catch(e){
        console.error(`ERROR!: ${e.message}`)
        throw e
    }
}

document.querySelector('.icon').addEventListener('click', handleReload)
document.querySelector('.logo').addEventListener('click', handleReload)

function handleReload(){
    window.location.reload()
}