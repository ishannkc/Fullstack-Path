import NotFoundUI from '@/components/NotFoundUI'
import React from 'react'

function CategoryNotFound() {
  return (
        <NotFoundUI
            title = 'Category Not Found'
            subtitle = "We can't find the requested category"
            link_text = 'See all categories'
            link_href='/3d-models/categories'
        />    
)
}

export default CategoryNotFound