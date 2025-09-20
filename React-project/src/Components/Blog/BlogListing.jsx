import React from 'react';
import BlogCard from './BlogCard';
import SearchFilter from '../common/SearchFilter';

const BlogListing = ({ 
  posts, 
  onPostClick, 
  searchTerm, 
  setSearchTerm, 
  selectedCategory, 
  setSelectedCategory 
}) => {

  
  return (
    <div className="bg-gradient">
      <header className="blog-header">
        <div className="container">
          <div className="text-center">
            <h1 className="blog-title">
              <img src='image.png' alt='logo' className='blog-logo' />
              AutomateAce Blog
            </h1>
            <p className="blog-subtitle">
              Insights, tutorials, and innovations in AI automation and intelligent workflows
            </p>
          </div>
          
          <SearchFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
      </header>

  
      <main className="blog-main">
        <div className="container">
          {posts.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No articles found</h3>
              <p>Try adjusting your search terms or filters</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="clear-filters-button"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="posts-info">
                Showing <strong>{posts.length}</strong> article{posts.length !== 1 ? 's' : ''}
                {selectedCategory !== 'All' && (
                  <span> in <strong>{selectedCategory}</strong></span>
                )}
                {searchTerm && (
                  <span> matching "<strong>{searchTerm}</strong>"</span>
                )}
              </div>
              
              <div className="grid grid-responsive">
                {posts.map((post) => (
                  <BlogCard 
                    key={post.id} 
                    post={post} 
                    onClick={onPostClick} 
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      

      <footer className="blog-footer">
        <div className="container">
          <p className="blog-footer-text">
            © 2025 AutomateAce. Empowering businesses with intelligent automation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BlogListing;