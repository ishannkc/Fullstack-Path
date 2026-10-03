import { StringList } from "@google/genai"
import { ReactNode } from "react"

export type NavLinkProps = {
    href: string
    children: ReactNode
}

export type CategoryProps = {
    name: string
    slug: string
}

export type ModelProps = {
    id: number
    name:string
    description: string
    likes: number
    image: string
    category: string
    dateAdded: string
}

export type ModelGridProps = {
    models: ModelProps[]
}
export type ModelCardProps = {
    modelCard: ModelProps
}