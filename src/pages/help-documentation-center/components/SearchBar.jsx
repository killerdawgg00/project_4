import React from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const SearchBar = ({ value, onChange, onSearch, isLoading, placeholder }) => {
  const handleSubmit = (e) => {
    e?.preventDefault();
    onSearch?.(value);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Icon name="Search" size={20} className="text-white/70" />
          )}
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e?.target?.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder || "Search documentation..."}
          className="w-full pl-12 pr-24 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all"
        />
        
        <Button
          type="submit"
          variant="default"
          size="sm"
          disabled={!value?.trim() || isLoading}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border-white/20"
        >
          Search
        </Button>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-white/70 text-sm">Popular searches:</span>
        {['getting started', 'project setup', 'billing', 'integrations', 'troubleshooting']?.map((term) => (
          <button
            key={term}
            onClick={() => {
              onChange?.(term);
              onSearch?.(term);
            }}
            className="text-sm bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </form>
  );
};

export default SearchBar;