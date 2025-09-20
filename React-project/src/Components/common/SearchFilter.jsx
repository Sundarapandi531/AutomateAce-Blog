import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { categories } from '../../data/blogData';

const SearchFilter = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedCategory, 
  setSelectedCategory 
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="search-filter-container">
      <div className="search-input-container">
        <Search className="search-icon" />
        <input
          type="text" 
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
   
      <div className="filter-dropdown">
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="filter-button"
        >
          <Filter style={{ width: '1.25rem', height: '1.25rem', color: '#ffffff' }} />
          {selectedCategory}
        </button>
        
        {isFilterOpen && (
          <>
            <div 
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 20
              }}
              onClick={() => setIsFilterOpen(false)}
            />
            <div className="filter-dropdown-menu">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setIsFilterOpen(false);
                  }}
                  className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;