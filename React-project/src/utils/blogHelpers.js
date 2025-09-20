// Format date to readable string
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Calculate reading time based on content
export const calculateReadingTime = (content) => {
  const wordsPerMinute = 200;
  const textContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  return `${readingTime} min read`;
};

// Generate excerpt from content
export const generateExcerpt = (content, maxLength = 150) => {
  const textContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  if (textContent.length <= maxLength) return textContent;
  return textContent.substring(0, maxLength).trim() + '...';
};

// Sort posts by date (newest first)
export const sortPostsByDate = (posts) => {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Get posts by author
export const getPostsByAuthor = (posts, author) => {
  return posts.filter(post => post.author === author);
};

// Get featured posts (can be used for highlighting certain posts)
export const getFeaturedPosts = (posts, count = 3) => {
  return posts.slice(0, count);
};

// Get related posts based on category
export const getRelatedPosts = (posts, currentPost, count = 3) => {
  return posts
    .filter(post => 
      post.id !== currentPost.id && 
      post.category === currentPost.category
    )
    .slice(0, count);
};

// Create URL-friendly slug from title
export const createSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-')      // Replace multiple hyphens with single hyphen
    .trim();
};

// Validate blog post data
export const validatePost = (post) => {
  const requiredFields = ['title', 'content', 'author', 'date', 'category'];
  const missingFields = requiredFields.filter(field => !post[field]);
  
  if (missingFields.length > 0) {
    throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
  }
  
  return true;
};

// Search posts with highlighting
export const searchPostsWithHighlight = (posts, searchTerm) => {
  if (!searchTerm) return posts;
  
  return posts
    .filter(post => 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map(post => ({
      ...post,
      highlightedTitle: highlightText(post.title, searchTerm),
      highlightedExcerpt: highlightText(post.excerpt, searchTerm)
    }));
};

// Highlight matching text
const highlightText = (text, searchTerm) => {
  if (!searchTerm) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, '<mark style="background-color: #fef3c7;">$1</mark>');
};

// Get unique categories from posts
export const getUniqueCategories = (posts) => {
  const categories = posts.map(post => post.category);
  return ['All', ...new Set(categories)];
};

// Get posts statistics
export const getPostsStats = (posts) => {
  const totalPosts = posts.length;
  const categories = getUniqueCategories(posts).filter(cat => cat !== 'All');
  const authors = [...new Set(posts.map(post => post.author))];
  
  return {
    totalPosts,
    totalCategories: categories.length,
    totalAuthors: authors.length,
    categoriesCount: categories.reduce((acc, category) => {
      acc[category] = posts.filter(post => post.category === category).length;
      return acc;
    }, {}),
    authorsCount: authors.reduce((acc, author) => {
      acc[author] = posts.filter(post => post.author === author).length;
      return acc;
    }, {})
  };
};