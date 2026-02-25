import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { promises as fs } from "fs"; //since fetch doesn't work in node

async function splitDocument(){
     const data = await fs.readFile("podcasts.txt", "utf-8"); // read local file as text

    const splitter = new RecursiveCharacterTextSplitter({ 
        //has default separators
        chunkSize: 150, //no of characters in a single chunk
        chunkOverlap: 15 //the next chunk will have 15 characters from the previous chunk, to keep things in proper order
     })
      const output = await splitter.createDocuments([data]);
      console.log(output)
}

splitDocument()