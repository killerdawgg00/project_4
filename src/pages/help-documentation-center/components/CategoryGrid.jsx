import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryGrid = ({ categories, onCategorySelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories?.map((category) => (
        <div
          key={category?.id}
          onClick={() => onCategorySelect?.(category?.id)}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${category?.color}`}>
              <Icon name={category?.icon} size={24} className="text-white" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">{category?.articleCount}</div>
              <div className="text-xs text-muted-foreground">articles</div>
            </div>
          </div>
          
          <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {category?.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {category?.description}
          </p>
          
          <div className="flex items-center text-sm text-primary group-hover:translate-x-1 transition-transform">
            <span>Browse articles</span>
            <Icon name="ArrowRight" size={16} className="ml-2" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;