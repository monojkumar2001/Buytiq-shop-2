import Link from 'next/link'
import React from 'react'

const Blog = ({ shop, blog }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
  
    return (
        <>
            <Link href={`/blog/${blog.slug}`}>
                <div className="blog-content-wrapper">
                    <div className="blog-item-img">
                        <div className="blog-img">
                            <img
                                src={`${baseUri}/${blog?.image}`}
                                alt={blog?.title}
                            />
                        </div>
                    </div>
                    <div className="blog-content-item">
                        <div className="blog-category-btn">
                            {blog?.category?.name}
                        </div>
                        <div className="blog-content-writter">
                            <ul>
                                <li>
                                    {blog?.created_at &&
                                        new Date(
                                            blog.created_at,
                                        ).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: '2-digit',
                                            year: 'numeric',
                                        })}
                                </li>
                                <li>
                                    <span>POST BY</span> {blog?.shop?.name}
                                </li>
                            </ul>
                        </div>
                        <h2 className="blog-content-title">{blog?.title}</h2>
                    </div>
                </div>
            </Link>
        </>
    )
}

export default Blog
