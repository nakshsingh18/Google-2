import React from 'react';  // <-- Add this
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Brain, Telescope, Target, Users, TrendingUp, BookOpen } from "lucide-react";

interface HomePageProps {
  onTabChange: (tab: string) => void;
}

export function HomePage({ onTabChange }: HomePageProps) {
  const features = [
    {
      icon: Brain,
      title: "Skill DNA Profiler",
      description: "Analyze your resume to discover your unique skill profile and learning style",
      action: () => onTabChange('skill-dna'),
      color: "text-blue-600"
    },
    {
      icon: Telescope,
      title: "FutureScape Career Horizon",
      description: "Explore emerging skills and future opportunities in your field",
      action: () => onTabChange('futurescape'),
      color: "text-green-600"
    },
    {
      icon: Target,
      title: "Adaptive Skill Sprint",
      description: "Get personalized learning paths with hands-on projects",
      action: () => onTabChange('learning-sprints'),
      color: "text-purple-600"
    }
  ];

  const stats = [
    { number: "10K+", label: "Skills Analyzed", icon: BookOpen },
    { number: "500+", label: "Career Paths", icon: TrendingUp },
    { number: "5K+", label: "Professionals", icon: Users }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl text-primary max-w-4xl mx-auto">
            Your Personalized Career & Skills Advisor
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover your skill DNA, explore future career opportunities, and create adaptive learning paths tailored to your goals.
          </p>
        </div>
        
        <div className="flex justify-center gap-4">
          <Button size="lg" onClick={() => onTabChange('skill-dna')}>
            <Brain className="w-5 h-5 mr-2" />
            Start Your Analysis
          </Button>
          <Button variant="outline" size="lg" onClick={() => onTabChange('about')}>
            Learn More
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <stat.icon className="w-8 h-8 mx-auto text-muted-foreground" />
                <div className="text-2xl">{stat.number}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Features Section */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="mb-2">How It Works</h2>
          <p className="text-muted-foreground">
            Three simple steps to accelerate your career growth
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={feature.action}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-8 text-center space-y-4">
          <h3>Ready to Transform Your Career?</h3>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Join thousands of professionals who have discovered their career potential with our AI-powered advisor.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={() => onTabChange('skill-dna')}
          >
            Start Your Journey
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
