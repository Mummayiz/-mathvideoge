import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

export const StepCard = ({ step, stepNumber, highlighted = false }) => {
  return (
    <Card 
      className={cn(
        "p-6 transition-all duration-300 animate-slide-in-up",
        highlighted 
          ? "border-primary/40 shadow-medium bg-primary/5" 
          : "border-primary/10 hover:shadow-soft"
      )}
      style={{ animationDelay: `${stepNumber * 0.1}s` }}
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <Badge 
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center text-base font-bold",
              highlighted 
                ? "bg-primary text-primary-foreground" 
                : "bg-primary/10 text-primary border-0"
            )}
          >
            {stepNumber}
          </Badge>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-3">{step.description}</h3>
          <div className="bg-muted/50 rounded-lg p-4 mb-2">
            <p className="text-2xl font-mono font-semibold text-foreground">
              {step.equation}
            </p>
          </div>
          {step.reasoning && (
            <p className="text-sm text-muted-foreground mt-2">
              {step.reasoning}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default StepCard;
