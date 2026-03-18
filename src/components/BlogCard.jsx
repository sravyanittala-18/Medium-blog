import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './BlogCard.css';

const BlogCard = ({ blog }) => {
    const { removeBlog, toggleLibrary, library } = useBlogs();
    const isBookmarked = library.includes(blog.id);

    return (
        <article className="blog-card-new">
            <div className="blog-card-header">
                <Link to={`/post/${blog.id}`} className="blog-card-main">
                    <h3 className="blog-card-title">{blog.title}</h3>
                    <p className="blog-card-excerpt">{blog.excerpt}</p>
                </Link>
            </div>
            <div className="blog-card-actions">
                <button
                    className="remove-btn"
                    onClick={() => removeBlog(blog.id)}
                >
                    Remove
                </button>
                <button
                    className={`bookmark-btn ${isBookmarked ? 'active' : ''}`}
                    onClick={() => toggleLibrary(blog.id)}
                    title={isBookmarked ? "Remove from Library" : "Save to Library"}
                >
                    {isBookmarked ? '🔖' : '📑'}
                </button>
            </div>
        </article>
    );
};

export default BlogCard;
