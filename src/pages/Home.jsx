import React from 'react';
import { useBlogs } from '../context/BlogContext';
import BlogCard from '../components/BlogCard';
import './Home.css';

const Home = () => {
    const { blogs } = useBlogs();

    return (
        <main className="home-page container">
            <div className="home-content">
                <div className="blog-feed">
                    <div className="feed-header">
                        <span className="active">For you</span>
                        <span>Following</span>
                    </div>
                    {blogs.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>

                <aside className="home-sidebar">
                    <div className="trending-section">
                        <h3>Trending on Medium</h3>
                        <div className="trending-tags">
                            <span>Programming</span>
                            <span>Data Science</span>
                            <span>Self Improvement</span>
                            <span>Writing</span>
                            <span>Politics</span>
                        </div>
                    </div>

                    <footer className="sidebar-footer">
                        <p>Help · Status · About · Careers · Press · Blog · Privacy · Terms · Text to speech · Teams</p>
                    </footer>
                </aside>
            </div>
        </main>
    );
};

export default Home;
