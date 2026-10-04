import { getDBConnection } from '@/lib/db'

/*  
CHALLENGE - Search by name OR description  
  
Update the `getModels()` function so that:  
- The search checks both `name` and `description`  
- The SQL uses the `OR` keyword  
- You add the correct number of values to the `placeholders` array  
  
Searching for:  
- "dragon" should return 2 models  
- "costume" should return 5 models  
- "fantasy" should return 4 models  
*/ 

export async function getModels(search?:string){
  const db = await getDBConnection()

  let sql = "SELECT * FROM models"
  const placeholders = []

  if(search){
    sql += " WHERE name LIKE ? OR description LIKE ?"
    placeholders.push(`%${search}%`, `%${search}%`)
  }
  try {
    return await db.all(sql, placeholders)
  } finally {
    await db.close()
  }
}

export async function getModelsByCategorySlug(categorySlug:string){
  const db = await getDBConnection()
  try {
    return await db.all(`SELECT * FROM models WHERE category=?`, [categorySlug])
  } finally {
    await db.close()
  }
}
export async function getModelById(id:number){
    const db = await getDBConnection()
    
    try{
        return await db.get(`SELECT * FROM models
                WHERE id = ?
            `,[id])
    }finally{
        await db.close()
    }
}