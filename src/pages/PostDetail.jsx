import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './PostDetail.css';

const PostDetail = () => {
    const { id } = useParams();
    const { blogs } = useBlogs();
    const navigate = useNavigate();

    const blog = blogs.find(b => b.id === id);

    if (!blog) {
        return <div className="container">Post not found</div>;
    }

    return (
        <article className="post-detail container">
            <header className="post-header">
                <h1 className="post-title">{blog.title}</h1>
                <div className="post-meta">
                    <div className="author-info">
                        <div className="author-avatar">{blog.author[0]}</div>
                        <div className="author-details">
                            <span className="author-name">{blog.author}</span>
                            <span className="post-info">{blog.date} · {blog.readingTime}</span>
                        </div>
                    </div>
                    <div className="social-actions">
                        <button className="icon-btn">Clap</button>
                        <button className="icon-btn">Comment</button>
                    </div>
                </div>
            </header>

            {blog.image && (
                <div className="post-hero-image">
                    <img src={blog.image} alt={blog.title} />
                </div>
            )}

            <div className="post-content">
                {blog.content}
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>

            <footer className="post-footer">
                <div className="footer-tags">
                    <span>{blog.category}</span>
                </div>
            </footer>
        </article>
    );
};

export default PostDetail;
