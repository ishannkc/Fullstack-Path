import { getDBConnection } from '@/lib/db'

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
if(page && modelsPerPage){

  const offset = (page-1) * modelsPerPage
  sql += " LIMIT ? OFFSET ?"
  placeholders.push(modelsPerPage, offset)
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
/*  
CHALLENGE - Complete getModelCount()  
1. Make connection with the database
   
2. Accept an object with `search`.  
  
3. Build a SQL query that counts matching models:  
SELECT COUNT(*) as count FROM models  
  
4. If `search` exists, update the SQL query so it only counts models  
where the name or description matches the search.  
Remember: placeholders are still our friend here.  
  
5. Use db.get(), not db.all(),  
because we only expect one result.  
  
6. Return the `count` property of the resulting object
*/
export async function getModelCount({search}: {search?:string}){
  const db = await getDBConnection()

  let sql = `SELECT COUNT(*) as count FROM models`
  const placeholders = []
  if(search){
    sql += ` WHERE name LIKE ? OR description LIKE ?`
    placeholders.push(`%${search}%`, `%${search}%`)
  }
  try{
    const result =  await db.get(sql, placeholders)
    return result?.count || 0
  }finally{
    db.close()
  }
}