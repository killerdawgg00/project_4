import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FeedbackPanel = ({ onSubmitFeedback }) => {
  const [feedback, setFeedback] = useState({
    rating: null,
    comment: '',
    category: 'general',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    { id: 'general', name: 'General Feedback' },
    { id: 'documentation', name: 'Documentation' },
    { id: 'bug-report', name: 'Bug Report' },
    { id: 'feature-request', name: 'Feature Request' },
    { id: 'improvement', name: 'Improvement Suggestion' }
  ];

  const handleRatingClick = (rating) => {
    setFeedback(prev => ({ ...prev, rating }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!feedback?.rating || !feedback?.comment?.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmitFeedback?.(feedback);
      setIsSubmitted(true);
      setFeedback({ rating: null, comment: '', category: 'general', email: '' });
    } catch (error) {
      console.error('Failed to submit feedback:', error);
    }
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-success/10 border border-success/20 rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="CheckCircle" size={24} className="text-white" />
        </div>
        <h3 className="font-semibold text-success mb-2">Thank you for your feedback!</h3>
        <p className="text-success/80 mb-4">
          Your feedback helps us improve our documentation and support resources.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsSubmitted(false)}
          className="border-success text-success hover:bg-success/10"
        >
          Submit More Feedback
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-2">Help us improve</h3>
        <p className="text-muted-foreground text-sm">
          Your feedback helps us create better documentation and support resources
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            How was your experience?
          </label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleRatingClick(star)}
                className={`w-8 h-8 rounded transition-colors ${
                  feedback?.rating && star <= feedback?.rating
                    ? 'text-yellow-400' :'text-gray-300 hover:text-yellow-400'
                }`}
              >
                <Icon name="Star" size={20} fill="currentColor" />
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Category
          </label>
          <select
            value={feedback?.category}
            onChange={(e) => setFeedback(prev => ({ ...prev, category: e?.target?.value }))}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            {categories?.map((category) => (
              <option key={category?.id} value={category?.id}>
                {category?.name}
              </option>
            ))}
          </select>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Comments
          </label>
          <textarea
            value={feedback?.comment}
            onChange={(e) => setFeedback(prev => ({ ...prev, comment: e?.target?.value }))}
            placeholder="Tell us about your experience or suggest improvements..."
            rows={4}
            className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
          />
        </div>

        {/* Email (optional) */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Email (optional)
          </label>
          <Input
            type="email"
            value={feedback?.email}
            onChange={(e) => setFeedback(prev => ({ ...prev, email: e?.target?.value }))}
            placeholder="your.email@company.com"
          />
          <p className="text-xs text-muted-foreground mt-1">
            We'll only use this to follow up on your feedback if needed
          </p>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={!feedback?.rating || !feedback?.comment?.trim() || isSubmitting}
          className="w-full"
          iconName={isSubmitting ? "Loader" : "Send"}
          iconPosition="left"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
        </Button>
      </form>
    </div>
  );
};

export default FeedbackPanel;