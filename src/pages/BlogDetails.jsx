import React from 'react'
import { useParams , Link } from 'react-router-dom'
import blogPosts from '../data/blog'

const BlogDetails = () => {
  const { id } = useParams();

  const post = blogPosts.find((p)=> p.id === Number(id));

  if(!post){
    return (
      <div className="text-center text-white py-20 text-3xl">
        Post Not Found ❌
      </div>
    )
  }
  return (
    <div className='text-black/20n pt-32 pb-20 px-6 max-w-4xl mx-auto'>
      {/* image */}
      <img src={post.image} alt={post.title} className='w-full h-[400px] object-cover rounded-xl'/>

      {/* title */}
      <h1 className='text-4xl font-bold mt-6'>{post.title}</h1>

      {/* date */}
      <p className='text-gray-400 mt-2'>{post.date}</p>

      {/* content */}
      <p className='text-gray-600 mt-4'>{post.content}</p>

      {/* link */}
      <Link to="/blog" className='text-yellow-400 font-bold mt-6 inline-block'>Back to Blog</Link>
    </div>
  )
}

export default BlogDetails