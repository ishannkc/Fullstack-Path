import { getDBConnection } from '@/lib/db'

/*
CHALLENGE — Add category filtering to getModels()

Update the `getModels()` data function so that it can also filter by category.

You’ll need to:
1. Accept an optional `categorySlug` parameter
2. Use it to filter the SQL query when a category is provided
3. Make sure the function works in either of these situations:
   - Search only (3D Models page)
   - Category only (Category page)
4. Update the category page to use this new functionality

For now, don’t worry about handling both search and category at the same time.
*/

export async function getModels({search, sort, categorySlug}:{search?:string, sort?:string, categorySlug?:string}){
  const db = await getDBConnection()

  let sql = "SELECT * FROM models"
  const placeholders = []

  if(search){
    sql += " WHERE name LIKE ? OR description LIKE ?"
    placeholders.push(`%${search}%`, `%${search}%`)
  }

  if(categorySlug){
    sql += ` WHERE category=?`
    placeholders.push(`${categorySlug}`)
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

// export async function getModelsByCategorySlug(categorySlug:string, sort?:string){
//   const db = await getDBConnection()

//   let sql = `SELECT * FROM models WHERE category=?`

//  if(sort === 'a-z'){
//     sql += " ORDER BY name ASC"
//   }
//   if(sort === 'popular'){
//     sql += " ORDER BY likes DESC"
//   }
//   if(sort === 'recent'){
//     sql += " ORDER BY dateAdded DESC"
//   }

//   try {
//     return await db.all(sql, [categorySlug])
//   } finally {
//     await db.close()
//   }
// }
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