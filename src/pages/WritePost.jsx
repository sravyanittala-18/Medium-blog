import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './WritePost.css';

const WritePost = () => {
    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState('');
    const { addBlog } = useBlogs();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !content) return;

        addBlog({
            title,
            excerpt: excerpt || content.substring(0, 100) + '...',
            content,
            image: image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop',
            author: 'Current User', // Mock author
            category: 'General'
        });

        navigate('/');
    };

    return (
        <div className="write-page container">
            <form onSubmit={handleSubmit} className="write-form">
                <div className="write-header">
                    <button type="button" onClick={() => navigate('/')} className="back-btn">Cancel</button>
                    <button type="submit" className="publish-btn">Publish</button>
                </div>

                <input
                    type="text"
                    placeholder="Title"
                    className="write-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                />

                <input
                    type="text"
                    placeholder="Short excerpt..."
                    className="write-excerpt"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Image URL (optional)"
                    className="write-image-url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />

                <textarea
                    placeholder="Tell your story..."
                    className="write-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
            </form>
        </div>
    );
};

export default WritePost;
