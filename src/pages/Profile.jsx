import React, { useState } from 'react';
import { useBlogs } from '../context/BlogContext';

const Profile = () => {
    const { user, updateUser } = useBlogs();
    const [name, setName] = useState(user.name);
    const [bio, setBio] = useState(user.bio);
    const [avatar, setAvatar] = useState(user.avatar);
    const [saved, setSaved] = useState(false);

    const DEFAULT_AVATAR = 'https://cdn-icons-png.flaticon.com/512/149/149071.png';

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUser({ name, bio, avatar });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleRemovePhoto = () => {
        setAvatar(DEFAULT_AVATAR);
        updateUser({ avatar: DEFAULT_AVATAR });
    };

    const handleUpdatePhoto = () => {
        const newUrl = prompt("Enter new profile image URL:", avatar);
        if (newUrl) {
            setAvatar(newUrl);
            updateUser({ avatar: newUrl });
        }
    };

    return (
        <div className="container" style={{ maxWidth: '680px' }}>
            <h1 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>Profile Information</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
                <img
                    src={avatar || DEFAULT_AVATAR}
                    alt={name}
                    style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--color-border)' }}
                />
                <div>
                    <button
                        onClick={handleUpdatePhoto}
                        style={{ color: 'var(--color-accent)', fontWeight: '500', marginBottom: '0.5rem', display: 'block' }}
                    >
                        Update photo
                    </button>
                    <button
                        onClick={handleRemovePhoto}
                        style={{ color: '#c94a4a', fontSize: '0.9rem' }}
                    >
                        Remove photo
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name*</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'var(--color-bg-alt)' }}
                        required
                    />
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                        Appears on your Profile page, as your author name, and in your responses.
                    </p>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'var(--color-bg-alt)', minHeight: '100px', resize: 'vertical' }}
                    />
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                        Appears on your Profile page and next to your stories. {bio.length}/160
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
                    <button
                        type="submit"
                        style={{ background: 'var(--color-accent)', color: 'white', padding: '0.7rem 1.5rem', borderRadius: '25px', fontWeight: '500' }}
                    >
                        Save changes
                    </button>
                    {saved && <span style={{ color: 'var(--color-accent)', fontSize: '0.9rem' }}>✓ Changes saved successfully</span>}
                </div>
            </form>
        </div>
    );
};

export default Profile;
