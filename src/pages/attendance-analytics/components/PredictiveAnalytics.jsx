import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const PredictiveAnalytics = ({ data, isLoading = false }) => {
  const [predictionType, setPredictionType] = useState('attendance');
  const [timeHorizon, setTimeHorizon] = useState('1month');

  const predictionTypeOptions = [
    { value: 'attendance', label: 'Attendance Prediction' },
    { value: 'risk', label: 'Risk Assessment' },
    { value: 'engagement', label: 'Engagement Forecast' },
    { value: 'dropout', label: 'Dropout Probability' }
  ];

  const timeHorizonOptions = [
    { value: '2weeks', label: 'Next 2 Weeks' },
    { value: '1month', label: 'Next Month' },
    { value: '3months', label: 'Next 3 Months' },
    { value: 'semester', label: 'End of Semester' }
  ];

  const mockPredictionData = [
    { date: '2024-09-11', actual: 87, predicted: 86, confidence: 95 },
    { date: '2024-09-12', actual: 85, predicted: 84, confidence: 94 },
    { date: '2024-09-13', actual: null, predicted: 83, confidence: 92 },
    { date: '2024-09-14', actual: null, predicted: 82, confidence: 90 },
    { date: '2024-09-15', actual: null, predicted: 81, confidence: 88 },
    { date: '2024-09-16', actual: null, predicted: 80, confidence: 85 },
    { date: '2024-09-17', actual: null, predicted: 79, confidence: 82 }
  ];

  const mockRiskFactors = [
    { factor: 'Previous Attendance', impact: 85, correlation: 0.92 },
    { factor: 'Course Difficulty', impact: 72, correlation: 0.78 },
    { factor: 'Time of Day', impact: 65, correlation: 0.65 },
    { factor: 'Day of Week', impact: 58, correlation: 0.58 },
    { factor: 'Weather Conditions', impact: 45, correlation: 0.45 },
    { factor: 'Exam Proximity', impact: 38, correlation: 0.38 }
  ];

  const mockInterventions = [
    {
      id: 1,
      type: 'Early Warning',
      description: 'Send automated alerts to students with declining attendance',
      expectedImpact: '+12% attendance',
      confidence: 87,
      cost: 'Low',
      timeline: '1 week'
    },
    {
      id: 2,
      type: 'Personalized Outreach',
      description: 'Faculty mentorship program for at-risk students',
      expectedImpact: '+18% retention',
      confidence: 92,
      cost: 'Medium',
      timeline: '2 weeks'
    },
    {
      id: 3,
      type: 'Schedule Optimization',
      description: 'Adjust class timings based on attendance patterns',
      expectedImpact: '+8% attendance',
      confidence: 78,
      cost: 'High',
      timeline: '1 month'
    }
  ];

  const predictionData = data?.predictions || mockPredictionData;
  const riskFactors = data?.riskFactors || mockRiskFactors;
  const interventions = data?.interventions || mockInterventions;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-modal">
          <p className="font-medium text-popover-foreground mb-2">
            {formatDate(label)}
          </p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-popover-foreground">{entry?.value}%</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 75) return 'text-warning';
    return 'text-error';
  };

  const getCostColor = (cost) => {
    switch (cost?.toLowerCase()) {
      case 'low': return 'text-success bg-success/10 border-success/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'high': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="w-48 h-6 bg-muted rounded animate-pulse"></div>
          <div className="flex space-x-2">
            <div className="w-32 h-8 bg-muted rounded animate-pulse"></div>
            <div className="w-24 h-8 bg-muted rounded animate-pulse"></div>
          </div>
        </div>
        <div className="w-full h-80 bg-muted rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Prediction Chart */}
      <div className="bg-card border border-border rounded-lg p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-card-foreground mb-1">
              Predictive Analytics
            </h3>
            <p className="text-sm text-muted-foreground">
              AI-powered forecasting and trend analysis
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={predictionTypeOptions}
              value={predictionType}
              onChange={setPredictionType}
              className="min-w-40"
            />
            
            <Select
              options={timeHorizonOptions}
              value={timeHorizon}
              onChange={setTimeHorizon}
              className="min-w-32"
            />
          </div>
        </div>

        {/* Chart */}
        <div className="w-full h-80" aria-label="Predictive Analytics Chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatDate}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                domain={[0, 100]}
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                name="Actual"
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                connectNulls={false}
              />
              <Line 
                type="monotone" 
                dataKey="predicted" 
                stroke="var(--color-accent)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Predicted"
                dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Prediction Confidence */}
        <div className="mt-4 p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Target" size={16} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">Prediction Accuracy</span>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Historical Data</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-muted-foreground">AI Prediction</span>
              </div>
              <span className="font-medium text-accent">89% Confidence</span>
            </div>
          </div>
        </div>
      </div>
      {/* Risk Factors Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-card-foreground mb-1">
              Risk Factors Analysis
            </h3>
            <p className="text-sm text-muted-foreground">
              Key factors influencing attendance patterns
            </p>
          </div>
          
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export Analysis
          </Button>
        </div>

        <div className="space-y-4">
          {riskFactors?.map((factor, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-card-foreground">{factor?.factor}</h4>
                  <span className="text-sm text-muted-foreground">
                    Impact: {factor?.impact}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${factor?.impact}%` }}
                  />
                </div>
              </div>
              <div className="ml-4 text-right">
                <div className="text-sm font-medium text-card-foreground">
                  r = {factor?.correlation}
                </div>
                <div className="text-xs text-muted-foreground">Correlation</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Intervention Recommendations */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-card-foreground mb-1">
              Intervention Recommendations
            </h3>
            <p className="text-sm text-muted-foreground">
              AI-suggested strategies to improve attendance
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {interventions?.map((intervention) => (
            <div key={intervention?.id} className="p-4 border border-border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-medium text-card-foreground">{intervention?.type}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full border ${getCostColor(intervention?.cost)}`}>
                      {intervention?.cost} Cost
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {intervention?.description}
                  </p>
                </div>
                
                <div className="text-right ml-4">
                  <div className={`text-sm font-medium ${getConfidenceColor(intervention?.confidence)}`}>
                    {intervention?.confidence}% Confidence
                  </div>
                  <div className="text-xs text-muted-foreground">{intervention?.timeline}</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Icon name="TrendingUp" size={14} className="text-success" />
                    <span className="text-muted-foreground">Expected Impact:</span>
                    <span className="font-medium text-success">{intervention?.expectedImpact}</span>
                  </div>
                </div>
                
                <Button variant="outline" size="sm">
                  Implement
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;