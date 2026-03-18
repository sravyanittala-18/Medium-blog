import React from 'react';
import { useBlogs } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import './Home.css'; // Reusing Home.css for basic layout or create Library.css if needed

const Library = () => {
    const { blogs, library } = useBlogs();
    const savedBlogs = blogs.filter(blog => library.includes(blog.id));

    return (
        <div className="container">
            <header className="page-header" style={{ marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Your Library</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>{savedBlogs.length} saved stories</p>
            </header>
            
            {savedBlogs.length > 0 ? (
                <div className="blog-list" style={{ display: 'grid', gap: '2rem' }}>
                    {savedBlogs.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-secondary)' }}>
                    <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>🔖</span>
                    <p>You haven't saved any stories yet.</p>
                </div>
            )}
        </div>
    );
};

export default Library;
