import { getDBConnection } from '@/lib/db'
/*
CHALLENGE
1. Work out the offset:
   Hint:
   page 1 should skip 0 rows
   page 2 should skip 4 rows
   page 3 should skip 8 rows

2. Add LIMIT and OFFSET to the end of the SQL query.
   
3. Use placeholders instead of putting the numbers directly
   into the SQL string.

4. Add `modelsPerPage` and `offset` to the `placeholders` array.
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