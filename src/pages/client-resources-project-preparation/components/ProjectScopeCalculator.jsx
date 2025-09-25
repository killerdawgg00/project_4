import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProjectScopeCalculator = () => {
  const [projectData, setProjectData] = useState({
    projectType: '',
    complexity: '',
    features: [],
    timeline: '',
    budget: ''
  });
  
  const [results, setResults] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const projectTypes = [
    { value: 'website', label: 'Business Website' },
    { value: 'ecommerce', label: 'E-commerce Platform' },
    { value: 'webapp', label: 'Web Application' },
    { value: 'mobile', label: 'Mobile App' },
    { value: 'custom', label: 'Custom Solution' }
  ];

  const complexityLevels = [
    { value: 'simple', label: 'Simple (Basic functionality)' },
    { value: 'moderate', label: 'Moderate (Standard features)' },
    { value: 'complex', label: 'Complex (Advanced features)' },
    { value: 'enterprise', label: 'Enterprise (Full-scale solution)' }
  ];

  const availableFeatures = [
    { id: 'responsive', label: 'Responsive Design', impact: 1 },
    { id: 'cms', label: 'Content Management System', impact: 2 },
    { id: 'ecommerce', label: 'E-commerce Integration', impact: 3 },
    { id: 'auth', label: 'User Authentication', impact: 2 },
    { id: 'api', label: 'API Integration', impact: 2 },
    { id: 'analytics', label: 'Analytics & Tracking', impact: 1 },
    { id: 'seo', label: 'SEO Optimization', impact: 1 },
    { id: 'multilingual', label: 'Multi-language Support', impact: 2 },
    { id: 'payment', label: 'Payment Processing', impact: 3 },
    { id: 'realtime', label: 'Real-time Features', impact: 3 }
  ];

  const calculateScope = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const baseComplexity = {
        simple: 1,
        moderate: 2,
        complex: 3,
        enterprise: 4
      };

      const typeMultiplier = {
        website: 1,
        ecommerce: 1.5,
        webapp: 2,
        mobile: 1.8,
        custom: 2.2
      };

      const featureImpact = projectData?.features?.reduce((total, featureId) => {
        const feature = availableFeatures?.find(f => f?.id === featureId);
        return total + (feature ? feature?.impact : 0);
      }, 0);

      const complexityScore = baseComplexity?.[projectData?.complexity] || 1;
      const typeScore = typeMultiplier?.[projectData?.projectType] || 1;
      const totalScore = (complexityScore + featureImpact) * typeScore;

      const estimatedWeeks = Math.ceil(totalScore * 2);
      const estimatedCost = totalScore * 2500;

      setResults({
        complexity: totalScore,
        estimatedWeeks,
        estimatedCost,
        recommendations: generateRecommendations(totalScore, projectData)
      });
      
      setIsCalculating(false);
    }, 1500);
  };

  const generateRecommendations = (score, data) => {
    const recommendations = [];
    
    if (score > 15) {
      recommendations?.push("Consider breaking this into phases for better management");
      recommendations?.push("Enterprise-level project requires detailed planning");
    } else if (score > 10) {
      recommendations?.push("Medium complexity project with good ROI potential");
      recommendations?.push("Consider MVP approach for faster time-to-market");
    } else {
      recommendations?.push("Great starter project with clear deliverables");
      recommendations?.push("Quick turnaround possible with focused scope");
    }

    if (data?.features?.includes('payment')) {
      recommendations?.push("Payment integration requires additional security considerations");
    }

    if (data?.features?.includes('realtime')) {
      recommendations?.push("Real-time features may require specialized infrastructure");
    }

    return recommendations;
  };

  const handleFeatureChange = (featureId, checked) => {
    setProjectData(prev => ({
      ...prev,
      features: checked 
        ? [...prev?.features, featureId]
        : prev?.features?.filter(id => id !== featureId)
    }));
  };

  const resetCalculator = () => {
    setProjectData({
      projectType: '',
      complexity: '',
      features: [],
      timeline: '',
      budget: ''
    });
    setResults(null);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Calculator" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-lg">Project Scope Calculator</h3>
          <p className="text-muted-foreground text-sm">Get an estimated timeline and budget for your project</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <Select
            label="Project Type"
            options={projectTypes}
            value={projectData?.projectType}
            onChange={(value) => setProjectData(prev => ({ ...prev, projectType: value }))}
            placeholder="Select project type"
          />

          <Select
            label="Complexity Level"
            options={complexityLevels}
            value={projectData?.complexity}
            onChange={(value) => setProjectData(prev => ({ ...prev, complexity: value }))}
            placeholder="Select complexity"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            Required Features
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            {availableFeatures?.map((feature) => (
              <Checkbox
                key={feature?.id}
                label={feature?.label}
                checked={projectData?.features?.includes(feature?.id)}
                onChange={(e) => handleFeatureChange(feature?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button
            variant="default"
            onClick={calculateScope}
            loading={isCalculating}
            disabled={!projectData?.projectType || !projectData?.complexity}
            iconName="Calculator"
            iconPosition="left"
          >
            Calculate Scope
          </Button>
          
          {results && (
            <Button
              variant="outline"
              onClick={resetCalculator}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Reset
            </Button>
          )}
        </div>

        {results && (
          <div className="border-t border-border pt-6 mt-6">
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <Icon name="BarChart3" size={16} className="mr-2 text-primary" />
              Project Estimation Results
            </h4>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{results?.estimatedWeeks}</div>
                <div className="text-sm text-muted-foreground">Weeks</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">${results?.estimatedCost?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Estimated Cost</div>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-primary">{results?.complexity?.toFixed(1)}</div>
                <div className="text-sm text-muted-foreground">Complexity Score</div>
              </div>
            </div>

            <div className="bg-accent/10 rounded-lg p-4">
              <h5 className="font-medium text-foreground mb-2 flex items-center">
                <Icon name="Lightbulb" size={14} className="mr-2 text-accent" />
                Recommendations
              </h5>
              <ul className="space-y-1">
                {results?.recommendations?.map((rec, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start">
                    <Icon name="ArrowRight" size={12} className="mr-2 mt-0.5 text-accent flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectScopeCalculator;