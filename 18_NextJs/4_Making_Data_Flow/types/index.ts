export type Model = {
  id: number,
  name: string,
  description: string,
  likes: number,
  image: string,
  category: string,
  dateAdded: string,
  categoryName?:string
}

export type Category = {
  name: string,
  slug: string
}

export type ModelCardProps = {
    model: Model[]
}