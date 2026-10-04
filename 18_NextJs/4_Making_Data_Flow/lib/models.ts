import { getDBConnection } from '@/lib/db'

/*  
CHALLENGE - Add search filtering to getModels()  
  
If a search term exists:  
- Update the `sql` string to include a WHERE clause using LIKE  
- Add the corresponding value to the `placeholders` array  
- Make sure `db.all()` uses both the final SQL string and the placeholders
  (Hint: check getModelsByCategorySlug if you need a reference)  
*/

export async function getModels(search?:string){
  const db = await getDBConnection()

  let sql = "SELECT * FROM models"
  const placeholders = []

  if(search){
    sql += " WHERE name LIKE ?"
    placeholders.push(`%${search}%`)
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