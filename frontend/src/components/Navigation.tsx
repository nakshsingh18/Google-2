import React from 'react';  // <-- Add this
import { Button } from "./ui/button";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'skill-dna', label: 'Skill DNA' },
    { id: 'futurescape', label: 'FutureScape' },
    { id: 'learning-sprints', label: 'Learning Sprints' },
    { id: 'about', label: 'About' },
  ];

  return (
    <nav className="bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-primary">Career Advisor</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                onClick={() => onTabChange(tab.id)}
                className="h-9"
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
