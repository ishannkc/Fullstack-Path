import { getDBConnection } from "./db";

export async function getModels(){
    const db = await getDBConnection()

    try{
        return await db.all("SELECT * FROM models")
    } finally{
        await db.close()
    }
}

export async function getModelsByCategory(slug: string){
    const db = await getDBConnection()

    try{
        return await db.all("SELECT * FROM models WHERE category = ?", [slug])
    } finally{
        await db.close()
    }
}