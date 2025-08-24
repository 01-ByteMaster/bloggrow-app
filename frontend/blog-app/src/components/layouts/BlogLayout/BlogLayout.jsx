
import React from 'react'
import BlogNavBar from './BlogNavBar'

export const BlogLayout = ({children, activeMenu}) => {
  return (
    <>
        <BlogNavBar activeMenu={activeMenu}/>
        <div className='container mx-auto px-5 md:px-0 mt-10'>{children}</div>
    </>
  )
}


