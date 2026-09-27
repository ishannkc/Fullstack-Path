import ModelsGrid from "@/app/components/ModelsGrid"
import type { ModelsPageProps } from "@/app/types"
import { getModels } from "@/app/lib/models"
import Form from 'next/form'

/**
 * Challenge: Upgrade our form to a Form from Next.js
 */

export default async function Page({searchParams}:ModelsPageProps) {
    
    const {q} = await searchParams

    const models = await getModels()
    const filteredModels = q ? models.filter(obj => obj.name.toLowerCase().includes(q.toLowerCase()) || obj.description.toLowerCase().includes(q.toLowerCase())) : models
    return (
        <>
      
            <Form action="/3d-models">
              <input type="text" name="q" defaultValue={q} placeholder="tools" className="w-full max-w-md rounded-md border-2 border-black px-3 py-2"/>
            </Form>
            <ModelsGrid title="3D Models" models={filteredModels} />
        </>
    )
}
