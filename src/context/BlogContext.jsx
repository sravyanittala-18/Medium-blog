import React, { createContext, useContext, useState, useEffect } from 'react';

const BlogContext = createContext();

const MOCK_BLOGS = [
  {
    id: '1',
    title: 'Focus: The Real Value of Your Attention',
    excerpt: 'In an era of endless distractions, finding the ability to focus on what matters is the ultimate competitive advantage.',
    author: 'Elena Rossi',
    date: 'Feb 20, 2026',
    readingTime: '6 min read',
    category: 'Productivity',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop',
    content: 'Focus is not just about saying yes to the thing you want to do, it\'s about saying no to the hundred other good ideas that there are.'
  },
  {
    id: '2',
    title: 'The Future of AI in Creative Writing',
    excerpt: 'Will machines ever truly understand the human soul? Exploring the intersection of LLMs and storytelling.',
    author: 'James Chen',
    date: 'Feb 18, 2026',
    readingTime: '8 min read',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop',
    content: 'Artificial Intelligence is rapidly changing the landscape of creative expression, but the human element remains irreplaceable.'
  }
];

const INITIAL_USER = {
  name: 'Alex Rivera',
  bio: 'Digital nomad, writer, and tech enthusiast. Exploring the intersection of design and technology.',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
  stats: {
    followers: 1240,
    following: 450,
    stories: 12,
    reads: '15.4K'
  }
};

export const BlogProvider = ({ children }) => {
  // Persistence initialization
  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('medium_blogs');
    return saved ? JSON.parse(saved) : MOCK_BLOGS;
  });

  const [library, setLibrary] = useState(() => {
    const saved = localStorage.getItem('medium_library');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('medium_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('medium_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('medium_library', JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem('medium_user', JSON.stringify(user));
  }, [user]);

  const addBlog = (newBlog) => {
    const blog = {
      ...newBlog,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readingTime: '3 min read',
      author: user.name
    };
    setBlogs([blog, ...blogs]);
  };

  const removeBlog = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
    setLibrary(library.filter(blogId => blogId !== id));
  };

  const toggleLibrary = (id) => {
    setLibrary(prev => 
      prev.includes(id) ? prev.filter(blogId => blogId !== id) : [...prev, id]
    );
  };

  const updateUser = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  };

  return (
    <BlogContext.Provider value={{ blogs, library, user, addBlog, removeBlog, toggleLibrary, updateUser }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogs = () => useContext(BlogContext);
