import { getDBConnection } from '@/lib/db'
/*
CHALLENGE - Search within a category, Part 2
1. Only add a WHERE clause if at least one condition exists
2. Build each condition separately
3. Combine multiple conditions using AND
4. Keep the params array in the same order
   as the placeholders in the SQL string

HINT:
This is mostly a JavaScript problem. Think about
- arrays
- conditionals
- string building
*/
export async function getModels({search, sort, categorySlug, page, modelsPerPage}:{search?:string, sort?:string, categorySlug?:string, page?:number, modelsPerPage: number}){
  const db = await getDBConnection()

  let sql = "SELECT * FROM models"
  const placeholders = []


  if(search || categorySlug){
    const where = []
     if(search){
    where.push( "name LIKE ? OR description LIKE ?")
    placeholders.push(`%${search}%`, `%${search}%`)
  }
     if(categorySlug){
    where.push(`category=?`)
    placeholders.push(`${categorySlug}`)
  }
    sql += " WHERE " + where.join(' AND ')
  }
 
  if(sort === 'a-z'){
    sql += " ORDER BY name ASC"
  }
  if(sort === 'popular'){
    sql += " ORDER BY likes DESC"
  }
  if(sort === 'recent'){
    sql += " ORDER BY dateAdded DESC"
  }

  
  try {
    return await db.all(sql, placeholders)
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