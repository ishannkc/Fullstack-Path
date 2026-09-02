import React from 'react'
import { getAllModels } from '@/app/lib/models'
import type { Model } from '../types/type'
async function Models() {
    const models= await getAllModels()
    const modelElements = models.map((model:Model) => (
        <div key={model.id}>

            <h1>{model.name}</h1>
        </div>
    ))
  return (
    <section>
        {modelElements}
    </section>
  )
}

export default Models