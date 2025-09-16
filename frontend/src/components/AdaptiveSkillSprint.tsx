import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { BookOpen, Target, Clock, Play, ExternalLink } from "lucide-react";

export function AdaptiveSkillSprint() {
  const sprintData = {
    learningTopics: [
      {
        title: "React Hooks Deep Dive",
        duration: "2 weeks",
        difficulty: "Intermediate",
        progress: 0
      },
      {
        title: "Modern CSS Grid & Flexbox",
        duration: "1 week",
        difficulty: "Beginner",
        progress: 0
      },
      {
        title: "API Integration Patterns",
        duration: "3 weeks",
        difficulty: "Advanced",
        progress: 0
      }
    ],
    miniProjects: [
      {
        title: "Build a Weather Dashboard",
        description: "Create a responsive weather app using React hooks and external APIs",
        skills: ["React", "API Integration", "Responsive Design"],
        timeEstimate: "5-7 days"
      },
      {
        title: "Task Management System",
        description: "Develop a full-featured task manager with drag-and-drop functionality",
        skills: ["React", "State Management", "UI/UX"],
        timeEstimate: "10-14 days"
      }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="flex items-center justify-center gap-2">
          <Target className="w-8 h-8 text-primary" />
          Adaptive Skill Sprint
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Personalized learning path based on your skill gaps and career goals.
        </p>
      </div>

      {/* Sprint Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Your Learning Sprint
          </CardTitle>
          <CardDescription>
            A focused 4-week program designed to bridge your skill gaps
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl text-blue-600 mb-1">3</div>
              <div className="text-sm text-blue-800">Learning Topics</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl text-green-600 mb-1">2</div>
              <div className="text-sm text-green-800">Mini Projects</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl text-purple-600 mb-1">4</div>
              <div className="text-sm text-purple-800">Weeks</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Learning Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Learning Topics
            </CardTitle>
            <CardDescription>
              Structured learning modules to build your skills
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sprintData.learningTopics.map((topic, index) => (
              <div key={index} className="space-y-3 p-4 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="text-sm">{topic.title}</h4>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">
                        {topic.duration}
                      </Badge>
                      <Badge 
                        variant={topic.difficulty === 'Beginner' ? 'secondary' : 
                                topic.difficulty === 'Intermediate' ? 'default' : 'destructive'}
                        className="text-xs"
                      >
                        {topic.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Play className="w-3 h-3 mr-1" />
                    Start
                  </Button>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{topic.progress}%</span>
                  </div>
                  <Progress value={topic.progress} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mini Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Mini Projects
            </CardTitle>
            <CardDescription>
              Hands-on projects to apply your new skills
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sprintData.miniProjects.map((project, index) => (
              <div key={index} className="space-y-3 p-4 border rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <h4 className="text-sm">{project.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {project.timeEstimate}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Skills Practiced:</p>
                  <div className="flex flex-wrap gap-1">
                    {project.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Play className="w-3 h-3 mr-1" />
                    Start Project
                  </Button>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <Button size="lg" className="px-8">
          Begin Sprint
        </Button>
      </div>
    </div>
  );
}