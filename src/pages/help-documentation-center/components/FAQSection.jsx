import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FAQSection = ({ faqs, categories, selectedCategory, onCategoryChange, onFeedback }) => {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [feedbackGiven, setFeedbackGiven] = useState(new Set());

  const filteredFaqs = selectedCategory === 'all' 
    ? faqs 
    : faqs?.filter(faq => faq?.category === selectedCategory);

  const toggleFaq = (faqId) => {
    setExpandedFaq(expandedFaq === faqId ? null : faqId);
  };

  const handleFeedback = (faqId, isHelpful) => {
    onFeedback?.(faqId, isHelpful);
    setFeedbackGiven(prev => new Set([...prev, faqId]));
  };

  const getCategoryName = (categoryId) => {
    if (categoryId === 'all') return 'All Categories';
    return categories?.find(cat => cat?.id === categoryId)?.name || categoryId;
  };

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange?.('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === 'all' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
          }`}
        >
          All Categories
        </button>
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => onCategoryChange?.(category?.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
            }`}
          >
            {category?.name}
          </button>
        ))}
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            {getCategoryName(selectedCategory)} ({filteredFaqs?.length} questions)
          </h3>
        </div>

        {filteredFaqs?.map((faq) => (
          <div key={faq?.id} className="bg-card border border-border rounded-lg">
            <button
              onClick={() => toggleFaq(faq?.id)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors rounded-lg"
            >
              <span className="font-medium text-foreground pr-4">{faq?.question}</span>
              <Icon 
                name={expandedFaq === faq?.id ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground flex-shrink-0" 
              />
            </button>
            
            {expandedFaq === faq?.id && (
              <div className="px-6 pb-6 border-t border-border">
                <div className="pt-4">
                  <p className="text-muted-foreground mb-6">{faq?.answer}</p>
                  
                  {/* Related Topics */}
                  {faq?.relatedTopics?.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-foreground mb-2">Related Topics:</h4>
                      <div className="flex flex-wrap gap-2">
                        {faq?.relatedTopics?.map((topic) => (
                          <span
                            key={topic}
                            className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Feedback Section */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-muted-foreground">Was this helpful?</span>
                      {!feedbackGiven?.has(faq?.id) ? (
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleFeedback(faq?.id, true)}
                            className="flex items-center space-x-1"
                          >
                            <Icon name="ThumbsUp" size={16} />
                            <span>Yes</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleFeedback(faq?.id, false)}
                            className="flex items-center space-x-1"
                          >
                            <Icon name="ThumbsDown" size={16} />
                            <span>No</span>
                          </Button>
                        </div>
                      ) : (
                        <span className="text-sm text-success">Thank you for your feedback!</span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="ThumbsUp" size={14} />
                        <span>{faq?.helpful}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="ThumbsDown" size={14} />
                        <span>{faq?.notHelpful}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredFaqs?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="HelpCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No FAQs found</h3>
          <p className="text-muted-foreground mb-6">
            No frequently asked questions match your current filter.
          </p>
          <Button variant="outline" onClick={() => onCategoryChange?.('all')}>
            View All FAQs
          </Button>
        </div>
      )}
    </div>
  );
};

export default FAQSection;