import { supabase, ai } from '../3_vector_database/config.js'
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { promises as fs } from "fs";

async function splitDocument(){
    const data = await fs.readFile("movies.txt", "utf-8")

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 150,
        chunkOverlap: 15
    })
    const output = await splitter.createDocuments([data])
    console.log(output)
}
splitDocument()
