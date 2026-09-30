import { ReactNode } from "react"

export type Book ={
    id: number
    name: string
    author: string
    likes: number
    image: string
    category: string
    dateAdded: string
}

export type BookCardProps = {
    book: Book
}

export type PillProps = {
    children: ReactNode
    className?: string
}

export type BookGridProps = {
    title: string
    books: Book[]
}

export type NavLinkProps = {
    href:string
    isActive: boolean
    children?: ReactNode
}

export type BookDetailPageProps={
    params: Promise <
    {
        id:string
    }>
}

export type CategoryPageProps={
    params: Promise<{
        categoryName: string
    }>
}

export type GetBookParams = {
    category?:string
}

export type BooksPageProps = {
    searchParams: Promise<{
        query?:string
    }>
}