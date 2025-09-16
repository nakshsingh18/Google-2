import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Telescope, TrendingUp, Users, AlertTriangle, Sparkles } from "lucide-react";

export function FutureScapeHorizon() {
  const [selectedCareer, setSelectedCareer] = useState('');
  const [showResults, setShowResults] = useState(false);

  const careerOptions = [
    { value: 'ai', label: 'Artificial Intelligence' },
    { value: 'web-dev', label: 'Web Development' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'cybersecurity', label: 'Cybersecurity' },
    { value: 'cloud', label: 'Cloud Computing' },
    { value: 'blockchain', label: 'Blockchain Development' },
  ];

  const handleExplore = () => {
    if (selectedCareer) {
      setShowResults(true);
    }
  };

  const getCareerData = (career: string) => {
    const data = {
      'ai': {
        emergingSkills: ['Large Language Models', 'MLOps', 'Prompt Engineering', 'Computer Vision', 'Neural Networks'],
        futureRoles: ['AI Ethics Specialist', 'Prompt Engineer'],
        obsoleteSkills: ['Basic data entry tasks', 'Simple pattern recognition']
      },
      'web-dev': {
        emergingSkills: ['Web3 Integration', 'Progressive Web Apps', 'Edge Computing', 'Micro-frontends'],
        futureRoles: ['Web3 Developer', 'Performance Engineer'],
        obsoleteSkills: ['jQuery expertise', 'Flash development']
      },
      'data-science': {
        emergingSkills: ['Real-time Analytics', 'AutoML', 'Federated Learning', 'Data Mesh Architecture'],
        futureRoles: ['MLOps Engineer', 'Data Product Manager'],
        obsoleteSkills: ['Manual data cleaning', 'Basic Excel analysis']
      }
    };
    return data[career as keyof typeof data] || data['ai'];
  };

  const careerData = selectedCareer ? getCareerData(selectedCareer) : null;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="flex items-center justify-center gap-2">
          <Telescope className="w-8 h-8 text-primary" />
          FutureScape Career Horizon
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore emerging skills and future opportunities in your field of interest.
        </p>
      </div>

      {/* Career Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Your Career Interest</CardTitle>
          <CardDescription>
            Choose a field to explore its future landscape and skill requirements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select value={selectedCareer} onValueChange={setSelectedCareer}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a career field..." />
            </SelectTrigger>
            <SelectContent>
              {careerOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            onClick={handleExplore}
            disabled={!selectedCareer}
            className="w-full"
          >
            <Telescope className="w-4 h-4 mr-2" />
            Explore Future Landscape
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {showResults && careerData && (
        <div className="grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Emerging Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Emerging Skills
                </CardTitle>
                <CardDescription>
                  High-demand skills for the next 3-5 years
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {careerData.emergingSkills.map((skill, index) => (
                    <div key={skill} className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-yellow-500" />
                      <Badge variant="secondary" className="flex-1">
                        {skill}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Future Roles */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-green-600" />
                  Future Roles
                </CardTitle>
                <CardDescription>
                  New positions emerging in this field
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {careerData.futureRoles.map((role) => (
                    <div key={role} className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-green-800">{role}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skill Obsolescence Alert */}
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Skill Obsolescence Alert:</strong> Skills that may become less relevant include{' '}
              {careerData.obsoleteSkills.join(', ')}. Consider upskilling in emerging areas to stay competitive.
            </AlertDescription>
          </Alert>
        </div>
      )}
    </div>
  );
}