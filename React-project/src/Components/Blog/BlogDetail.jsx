import React from 'react';
import { User, Calendar, ArrowRight } from 'lucide-react';

const BlogDetail = ({ post, onBackClick }) => {
  return (
    <div className="blog-detail">
      <nav className="blog-nav">
        <div className="container">
          <button onClick={onBackClick} className="back-button">
            <ArrowRight className="arrow" />
            Back to Blog
          </button>
        </div>
      </nav>


      <article className="blog-article">
        <div className="blog-article-container">
          <div className="blog-hero-image">
            <img src={post.image} alt={post.title} />
            <div className="blog-hero-overlay"></div>
            <div className="blog-hero-category">
              {post.category}
            </div>
          </div>
          
          <div className="blog-article-content">
            <div className="blog-meta">
              <div className="blog-meta-item">
                <User className="icon" />
                <span className="font-semibold">{post.author}</span>
              </div>
              <div className="blog-meta-item">
                <Calendar className="icon" />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
              <div className="blog-meta-item read-time">
                {post.readTime}
              </div>
            </div>
            
            <h1 className="blog-article-title">
              {post.title}
            </h1>
            
            <div 
              className="blog-article-body"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            
   
            <div className="blog-author">
              <div className="blog-author-avatar">
                {post.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="blog-author-info">
                <h3>{post.author}</h3>
                <p>AI Automation Specialist at AutomateAce</p>
              </div>
            </div>
          </div>
        </div>
        

        <div style={{ marginTop: '3rem' }}>
          <h3 className="text-center font-bold text-gray-900" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
            Related Articles
          </h3>
          <div className="bg-white" style={{ 
            borderRadius: '0.75rem', 
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', 
            padding: '2rem', 
            textAlign: 'center' 
          }}>
            <p className="text-gray-600">
              Related articles will be displayed here based on category and tags.
            </p>
          </div>
        </div> 
      </article>
    </div>
  );
};

export default BlogDetail;