import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Upload, Brain, Users, BookOpen, FileText } from "lucide-react";
import { Label } from "./ui/label";

export function SkillDNAProfiler() {
  const [uploadMethod, setUploadMethod] = useState<'file' | 'text'>('file');
  const [resumeText, setResumeText] = useState('');
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = () => {
    setAnalyzed(true);
  };

  const mockTechnicalSkills = [
    'JavaScript', 'React', 'Python', 'SQL', 'Node.js', 'Git', 'AWS', 'REST APIs'
  ];

  const mockSoftSkills = [
    'Communication', 'Problem Solving', 'Leadership', 'Teamwork', 'Time Management', 'Adaptability'
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="flex items-center justify-center gap-2">
          <Brain className="w-8 h-8 text-primary" />
          Skill DNA Profiler
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Upload your resume or paste your experience to discover your unique skill profile and learning style.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Resume Analysis
            </CardTitle>
            <CardDescription>
              Choose how you'd like to share your experience with us
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <Button
                variant={uploadMethod === 'file' ? 'default' : 'outline'}
                onClick={() => setUploadMethod('file')}
                className="flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                Upload File
              </Button>
              <Button
                variant={uploadMethod === 'text' ? 'default' : 'outline'}
                onClick={() => setUploadMethod('text')}
                className="flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Paste Text
              </Button>
            </div>

            {uploadMethod === 'file' ? (
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Drop your resume here or click to browse
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Supports PDF and DOCX files
                </p>
                <Input type="file" className="hidden" accept=".pdf,.docx" />
                <Button variant="outline" className="mt-4">
                  Choose File
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="resume-text">Paste your resume or experience</Label>
                <Textarea
                  id="resume-text"
                  placeholder="Paste your resume content here..."
                  className="min-h-32"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
              </div>
            )}

            <Button 
              onClick={handleAnalyze}
              className="w-full"
              disabled={uploadMethod === 'text' && !resumeText.trim()}
            >
              <Brain className="w-4 h-4 mr-2" />
              Analyze My Skills
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {analyzed && (
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockTechnicalSkills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Soft Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockSoftSkills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Learning Style
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Primary Style</p>
                  <Badge variant="default">Visual Learner</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Preference</p>
                  <p className="text-sm">Hands-on projects with immediate feedback</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}