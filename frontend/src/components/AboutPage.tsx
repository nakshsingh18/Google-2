import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Brain, Target, Users, Zap, Shield, Clock } from "lucide-react";

export function AboutPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms analyze your skills and experience to provide personalized insights."
    },
    {
      icon: Target,
      title: "Personalized Learning",
      description: "Custom learning paths designed specifically for your skill gaps and career goals."
    },
    {
      icon: Users,
      title: "Industry Insights",
      description: "Stay ahead with real-time data on emerging skills and market demands."
    },
    {
      icon: Zap,
      title: "Fast Results",
      description: "Get comprehensive skill analysis and recommendations in minutes, not hours."
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is secure and private. We never share your personal information."
    },
    {
      icon: Clock,
      title: "Continuous Updates",
      description: "Our database is constantly updated with the latest industry trends and requirements."
    }
  ];

  const technologies = [
    "Machine Learning", "Natural Language Processing", "Career Analytics", 
    "Skill Mapping", "Industry Data", "Learning Psychology"
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1>About Career & Skills Advisor</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          We're revolutionizing career development through AI-powered skill analysis and personalized learning recommendations.
        </p>
      </div>

      {/* Mission */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground max-w-3xl mx-auto">
            To democratize career development by providing everyone with access to personalized, 
            data-driven insights about their skills and career potential. We believe that with the 
            right guidance, anyone can navigate their career path effectively and achieve their 
            professional goals.
          </p>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="space-y-6">
        <div className="text-center">
          <h2>Why Choose Our Platform</h2>
          <p className="text-muted-foreground mt-2">
            Cutting-edge technology meets personalized career guidance
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Powered by Advanced Technology</CardTitle>
          <CardDescription>
            Our platform leverages cutting-edge technologies to deliver accurate insights
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 justify-center">
            {technologies.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <div className="space-y-6">
        <div className="text-center">
          <h2>How Our Analysis Works</h2>
          <p className="text-muted-foreground mt-2">
            A transparent look at our methodology
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600">1</span>
              </div>
              <CardTitle className="text-lg">Data Extraction</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                We parse your resume using NLP to identify skills, experience levels, and career patterns.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600">2</span>
              </div>
              <CardTitle className="text-lg">AI Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Our AI models analyze your skills against industry trends and job market demands.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-600">3</span>
              </div>
              <CardTitle className="text-lg">Personalized Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Generate custom learning paths and career insights tailored to your unique profile.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact */}
      <Card className="bg-muted">
        <CardContent className="p-8 text-center space-y-4">
          <h3>Questions or Feedback?</h3>
          <p className="text-muted-foreground">
            We're constantly improving our platform based on user feedback. 
            Reach out to us with any questions or suggestions.
          </p>
          <div className="text-sm text-muted-foreground">
            contact@careerskillsadvisor.com
          </div>
        </CardContent>
      </Card>
    </div>
  );
}