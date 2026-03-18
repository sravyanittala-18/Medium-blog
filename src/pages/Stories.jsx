import React from 'react';
import { Link } from 'react-router-dom';
import { useBlogs } from '../context/BlogContext';
import './WritePost.css'; // Reusing some write post styles for the dashboard feel

const Stories = () => {
    const { blogs, removeBlog, user } = useBlogs();
    // In a real app, we'd filter by author ID. Here we filter by author name for simplicity.
    const myStories = blogs.filter(blog => blog.author === user.name);

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>Your Stories</h1>
                <Link to="/write" className="publish-btn" style={{ textDecoration: 'none', background: 'var(--color-accent)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '20px', fontWeight: '500' }}>
                    Write a story
                </Link>
            </header>

            <div className="stories-tabs" style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--color-border)' }}>
                <button style={{ paddingBottom: '0.8rem', borderBottom: '2px solid var(--color-text-main)', fontWeight: '600' }}>Published</button>
                <button style={{ paddingBottom: '0.8rem', color: 'var(--color-text-secondary)' }}>Drafts</button>
                <button style={{ paddingBottom: '0.8rem', color: 'var(--color-text-secondary)' }}>Responses</button>
            </div>

            {myStories.length > 0 ? (
                <div className="stories-list">
                    {myStories.map(story => (
                        <div key={story.id} style={{ padding: '1.5rem 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{story.title}</h3>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                                    Published on {story.date} · {story.readingTime}
                                </p>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button onClick={() => removeBlog(story.id)} style={{ color: '#c94a4a', fontSize: '0.9rem' }}>Delete</button>
                                <button style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Edit</button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-secondary)' }}>
                    <p>You haven't published any stories yet.</p>
                </div>
            )}
        </div>
    );
};

export default Stories;
