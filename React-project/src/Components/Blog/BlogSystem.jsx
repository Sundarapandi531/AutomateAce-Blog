import React, { useState } from 'react';
import BlogListing from './BlogListing';
import BlogDetail from './BlogDetail';
import useBlogFilters from '../../hooks/useBlogFilters';
import { blogPosts } from '../../data/blogData';

const BlogSystem = () => {
  const [currentView, setCurrentView] = useState('listing');
  const [selectedPost, setSelectedPost] = useState(null);


  const {
    searchTerm,
    setSearchTerm,
    selectedCategory, 
    setSelectedCategory,
    filteredPosts
  } = useBlogFilters(blogPosts);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setCurrentView('detail');
    
    // Update URL without page reload
    if (window.history) {
      window.history.pushState(
        { view: 'detail', postSlug: post.slug }, 
        '', 
        `/blog/${post.slug}`
      );
    }
  };

  const handleBackToListing = () => {
    setCurrentView('listing');
    setSelectedPost(null);
    
    // Update URL back to listing
    if (window.history) {
      window.history.pushState(
        { view: 'listing' }, 
        '', 
        '/blog'
      );
    }
  };

  // Handle browser back/forward buttons
  React.useEffect(() => {
    const handlePopState = (event) => {
      if (event.state) {
        if (event.state.view === 'listing') {
          handleBackToListing();
        } else if (event.state.view === 'detail' && event.state.postSlug) {
          const post = blogPosts.find(p => p.slug === event.state.postSlug);
          if (post) {
            setSelectedPost(post);
            setCurrentView('detail');
          }
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (currentView === 'detail' && selectedPost) {
    return (
      <BlogDetail 
        post={selectedPost} 
        onBackClick={handleBackToListing}
      />
    );
  }


  return (
    <BlogListing
      posts={filteredPosts}
      onPostClick={handlePostClick}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
    />
  );
};

export default BlogSystem;