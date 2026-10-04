import { getDBConnection } from '@/lib/db'

/*  
CHALLENGE  
Use the `sort` parameter to control how your models are ordered

- "alpha"   → ORDER BY name ASC  
- "popular" → ORDER BY likes DESC  
- "recent"  → ORDER BY dateAdded DESC  

You’ll need to conditionally add an `ORDER BY` clause to your SQL string.

Make sure it comes after any existing `WHERE` clause.
*/

export async function getModels(search?:string, sort?:string){
  const db = await getDBConnection()

  let sql = "SELECT * FROM models"
  const placeholders = []

  if(search){
    sql += " WHERE name LIKE ? OR description LIKE ?"
    placeholders.push(`%${search}%`, `%${search}%`)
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

export async function getModelsByCategorySlug(categorySlug:string, sort?:string){
  const db = await getDBConnection()

  let sql = `SELECT * FROM models WHERE category=?`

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
    return await db.all(sql, [categorySlug])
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