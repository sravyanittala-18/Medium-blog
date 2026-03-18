import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import WritePost from './pages/WritePost';
import Library from './pages/Library';
import Stories from './pages/Stories';
import Profile from './pages/Profile';
import Stats from './pages/Stats';
import { BlogProvider } from './context/BlogContext';
import './styles/global.css';

function App() {
  return (
    <BlogProvider>
      <Router>
        <div className="app-layout">
          <Sidebar />
          <div className="main-viewport">
            <Header />
            <div className="content-area">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/post/:id" element={<PostDetail />} />
                <Route path="/write" element={<WritePost />} />
                <Route path="/library" element={<Library />} />
                <Route path="/stories" element={<Stories />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/stats" element={<Stats />} />
              </Routes>
            </div>
          </div>
        </div>
      </Router>
    </BlogProvider>
  );
}

export default App;
