import React from 'react';
import { useBlogs } from '../context/BlogContext';

const Stats = () => {
    const { user } = useBlogs();

    // Mock data for the graph
    const dataPoints = [30, 45, 25, 60, 80, 55, 90, 120, 100];
    const maxVal = Math.max(...dataPoints);

    return (
        <div className="container">
            <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Stats</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>Click on any story below to view its specific stats.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Followers</p>
                    <h2 style={{ fontSize: '2rem' }}>{user.stats.followers}</h2>
                </div>
                <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Stories Published</p>
                    <h2 style={{ fontSize: '2rem' }}>{user.stats.stories}</h2>
                </div>
                <div style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Reads</p>
                    <h2 style={{ fontSize: '2rem' }}>{user.stats.reads}</h2>
                </div>
            </div>

            <section style={{ marginBottom: '4rem' }}>
                <h3 style={{ marginBottom: '2rem' }}>Views (last 30 days)</h3>
                <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '10px', padding: '20px', borderBottom: '1px solid var(--color-border)', borderLeft: '1px solid var(--color-border)' }}>
                    {dataPoints.map((val, i) => (
                        <div key={i} style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div 
                                style={{ 
                                    width: '100%', 
                                    height: `${(val / maxVal) * 250}px`, 
                                    background: 'var(--color-accent)', 
                                    borderRadius: '4px 4px 0 0',
                                    transition: 'height 0.3s ease',
                                    opacity: 0.8
                                }} 
                                title={`${val} views`}
                            />
                            <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', marginTop: '10px' }}>Day {i*3 + 1}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Stats;
