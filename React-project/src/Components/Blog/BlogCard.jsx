import React, { useEffect, useRef, useState } from "react";
import { User, Calendar, ArrowRight } from 'lucide-react';

const BlogCard = ({ post, onClick }) => {
  const cardRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target); // Stop observing once visible
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of card is visible
        rootMargin: '50px' // Start animation 50px before element comes into view
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  return (
    <article 
      ref={cardRef}
      className={`blog-card fade-in ${isVisible ? 'animate-in' : ''}`}
      onClick={() => onClick(post)}
    >
      <div className="blog-card-image-container">
        <img 
          src={post.image} 
          alt={post.title}
          className="blog-card-image"
          loading="lazy"
        />
        <div className="blog-card-overlay"></div>
        <div className="blog-card-category">
          {post.category}
        </div>
      </div>
      
      <div className="blog-card-content">
        <div className="blog-card-meta">
          <div className="blog-card-meta-item">
            <User className="icon" />
            <span className="font-medium">{post.author}</span>
          </div>
          <div className="blog-card-meta-item">
            <Calendar className="icon" />
            {new Date(post.date).toLocaleDateString()}
          </div>
          <span className="read-time">{post.readTime}</span>
        </div>
        
        <h2 className="blog-card-title">
          {post.title}
        </h2>
        
        <p className="blog-card-excerpt">
          {post.excerpt}
        </p>
        
        <div className="blog-card-read-more">
          <span>Read More</span>
          <ArrowRight className="arrow" />
        </div>
      </div>
    </article>
  );
};

export default BlogCard;