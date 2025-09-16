// services/skillAnalyzer.ts
import { SkillDatabase } from '/Users/shreyasingh/Downloads/Personalized Career Advisor Wireframe/data/skillDatabase.ts';

export interface SkillAnalysis {
  technicalSkills: SkillItem[];
  softSkills: SkillItem[];
  learningStyle: LearningStyle;
  experienceLevel: string;
  skillGaps: SkillGap[];
  recommendations: Recommendation[];
}

export interface SkillItem {
  name: string;
  proficiency: number; // 0-100
  category: string;
  yearsOfExperience?: number;
}

export interface SkillGap {
  skill: string;
  currentLevel: number;
  targetLevel: number;
  priority: 'high' | 'medium' | 'low';
  timeToAcquire: string;
}

export interface LearningStyle {
  primary: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
  preferences: string[];
  recommendedFormats: string[];
}

export interface Recommendation {
  type: 'skill' | 'course' | 'certification' | 'project';
  title: string;
  description: string;
  priority: number;
  estimatedTime: string;
  resources: string[];
}

export class SkillAnalyzer {
  private skillDb: SkillDatabase;

  constructor() {
    this.skillDb = new SkillDatabase();
  }

  async analyzeSkills(resumeContent: string): Promise<SkillAnalysis> {
    // Extract skills from resume text
    const extractedSkills = this.extractSkillsFromText(resumeContent);
    
    // Categorize and assess proficiency
    const technicalSkills = await this.categorizeTechnicalSkills(extractedSkills);
    const softSkills = await this.categorizeSoftSkills(resumeContent);
    
    // Determine learning style based on content patterns
    const learningStyle = this.determineLearningStyle(resumeContent);
    
    // Assess experience level
    const experienceLevel = this.assessExperienceLevel(resumeContent);
    
    // Identify skill gaps
    const skillGaps = await this.identifySkillGaps(technicalSkills, experienceLevel);
    
    // Generate recommendations
    const recommendations = await this.generateRecommendations(skillGaps, learningStyle);

    return {
      technicalSkills,
      softSkills,
      learningStyle,
      experienceLevel,
      skillGaps,
      recommendations
    };
  }

  private extractSkillsFromText(text: string): string[] {
    const skillKeywords = this.skillDb.getAllSkills();
    const foundSkills: string[] = [];
    const lowerText = text.toLowerCase();

    skillKeywords.forEach(skill => {
      const skillLower = skill.toLowerCase();
      if (lowerText.includes(skillLower)) {
        foundSkills.push(skill);
      }
    });

    return [...new Set(foundSkills)]; // Remove duplicates
  }

  private async categorizeTechnicalSkills(skills: string[]): Promise<SkillItem[]> {
    return skills.map(skill => {
      const category = this.skillDb.getSkillCategory(skill);
      const proficiency = this.estimateProficiency(skill);
      
      return {
        name: skill,
        proficiency,
        category: category || 'Other'
      };
    });
  }

  private async categorizeSoftSkills(resumeContent: string): Promise<SkillItem[]> {
    const softSkillIndicators = {
      'Communication': ['communication', 'present', 'collaborate', 'team lead', 'mentor'],
      'Leadership': ['lead', 'manage', 'supervise', 'coordinate', 'direct'],
      'Problem Solving': ['solve', 'troubleshoot', 'debug', 'optimize', 'improve'],
      'Teamwork': ['team', 'collaborate', 'cooperate', 'work with'],
      'Time Management': ['deadline', 'schedule', 'priority', 'organize', 'plan'],
      'Adaptability': ['adapt', 'flexible', 'change', 'diverse', 'various']
    };

    const softSkills: SkillItem[] = [];
    const lowerContent = resumeContent.toLowerCase();

    Object.entries(softSkillIndicators).forEach(([skill, indicators]) => {
      const matches = indicators.filter(indicator => 
        lowerContent.includes(indicator)
      ).length;
      
      if (matches > 0) {
        softSkills.push({
          name: skill,
          proficiency: Math.min(matches * 20, 100),
          category: 'Soft Skills'
        });
      }
    });

    return softSkills;
  }

  private determineLearningStyle(resumeContent: string): LearningStyle {
    const visualIndicators = ['design', 'visual', 'ui/ux', 'graphics', 'charts'];
    const auditoryIndicators = ['presentation', 'meeting', 'discussion', 'podcast'];
    const kinestheticIndicators = ['hands-on', 'project', 'build', 'develop', 'implement'];
    const readingIndicators = ['documentation', 'research', 'study', 'analysis', 'report'];

    const scores = {
      visual: this.countIndicators(resumeContent, visualIndicators),
      auditory: this.countIndicators(resumeContent, auditoryIndicators),
      kinesthetic: this.countIndicators(resumeContent, kinestheticIndicators),
      reading: this.countIndicators(resumeContent, readingIndicators)
    };

    const primary = Object.entries(scores).reduce((a, b) => 
      scores[a[0] as keyof typeof scores] > scores[b[0] as keyof typeof scores] ? a : b
    )[0] as 'visual' | 'auditory' | 'kinesthetic' | 'reading';

    return {
      primary,
      preferences: this.getPreferencesForStyle(primary),
      recommendedFormats: this.getRecommendedFormats(primary)
    };
  }

  private countIndicators(text: string, indicators: string[]): number {
    const lowerText = text.toLowerCase();
    return indicators.filter(indicator => lowerText.includes(indicator)).length;
  }

  private getPreferencesForStyle(style: string): string[] {
    const preferences = {
      visual: ['Infographics', 'Diagrams', 'Video tutorials', 'Interactive demos'],
      auditory: ['Podcasts', 'Video lectures', 'Discussion groups', 'Audio books'],
      kinesthetic: ['Hands-on projects', 'Interactive exercises', 'Lab work', 'Simulations'],
      reading: ['Documentation', 'Written tutorials', 'Books', 'Articles']
    };
    return preferences[style as keyof typeof preferences] || [];
  }

  private getRecommendedFormats(style: string): string[] {
    const formats = {
      visual: ['video', 'interactive', 'infographic'],
      auditory: ['audio', 'podcast', 'lecture'],
      kinesthetic: ['project', 'workshop', 'simulation'],
      reading: ['text', 'documentation', 'ebook']
    };
    return formats[style as keyof typeof formats] || [];
  }

  private assessExperienceLevel(resumeContent: string): string {
    const seniorIndicators = ['senior', 'lead', 'architect', 'principal', 'manager'];
    const midIndicators = ['developer', 'engineer', '3-5 years', 'intermediate'];
    const juniorIndicators = ['junior', 'entry', 'associate', 'intern', 'graduate'];

    const lowerContent = resumeContent.toLowerCase();
    
    const seniorCount = this.countIndicators(resumeContent, seniorIndicators);
    const midCount = this.countIndicators(resumeContent, midIndicators);
    const juniorCount = this.countIndicators(resumeContent, juniorIndicators);

    if (seniorCount >= 2) return 'Senior';
    if (midCount >= 2) return 'Mid-Level';
    if (juniorCount >= 1) return 'Junior';
    
    return 'Entry-Level';
  }

  private estimateProficiency(skill: string): number {
    // Simple proficiency estimation - in real implementation, 
    // this would use more sophisticated NLP analysis
    const commonSkills = ['JavaScript', 'Python', 'React', 'Node.js'];
    if (commonSkills.includes(skill)) {
      return Math.floor(Math.random() * 40) + 60; // 60-100
    }
    return Math.floor(Math.random() * 60) + 40; // 40-100
  }

  private async identifySkillGaps(
    currentSkills: SkillItem[], 
    experienceLevel: string
  ): Promise<SkillGap[]> {
    const targetSkills = this.skillDb.getTargetSkillsForLevel(experienceLevel);
    const gaps: SkillGap[] = [];

    targetSkills.forEach(targetSkill => {
      const currentSkill = currentSkills.find(s => s.name === targetSkill.name);
      
      if (!currentSkill || currentSkill.proficiency < targetSkill.targetLevel) {
        gaps.push({
          skill: targetSkill.name,
          currentLevel: currentSkill?.proficiency || 0,
          targetLevel: targetSkill.targetLevel,
          priority: targetSkill.priority,
          timeToAcquire: this.estimateTimeToAcquire(
            currentSkill?.proficiency || 0, 
            targetSkill.targetLevel
          )
        });
      }
    });

    return gaps.sort((a, b) => this.getPriorityValue(b.priority) - this.getPriorityValue(a.priority));
  }

  private getPriorityValue(priority: 'high' | 'medium' | 'low'): number {
    const values = { high: 3, medium: 2, low: 1 };
    return values[priority];
  }

  private estimateTimeToAcquire(currentLevel: number, targetLevel: number): string {
    const gap = targetLevel - currentLevel;
    if (gap <= 20) return '2-4 weeks';
    if (gap <= 40) return '1-2 months';
    if (gap <= 60) return '3-4 months';
    return '6+ months';
  }

  private async generateRecommendations(
    skillGaps: SkillGap[], 
    learningStyle: LearningStyle
  ): Promise<Recommendation[]> {
    const recommendations: Recommendation[] = [];

    skillGaps.slice(0, 5).forEach((gap, index) => {
      recommendations.push({
        type: 'skill',
        title: `Improve ${gap.skill}`,
        description: `Focus on advancing your ${gap.skill} skills from ${gap.currentLevel}% to ${gap.targetLevel}%`,
        priority: this.getPriorityValue(gap.priority),
        estimatedTime: gap.timeToAcquire,
        resources: this.getResourcesForSkill(gap.skill, learningStyle)
      });
    });

    return recommendations.sort((a, b) => b.priority - a.priority);
  }

  private getResourcesForSkill(skill: string, learningStyle: LearningStyle): string[] {
    // This would typically fetch from a comprehensive resources database
    const baseResources = [
      `${skill} Official Documentation`,
      `${skill} Interactive Tutorial`,
      `${skill} Video Course`,
      `${skill} Practice Projects`
    ];

    return baseResources.filter(resource => 
      learningStyle.recommendedFormats.some(format => 
        resource.toLowerCase().includes(format)
      )
    );
  }

  async getRecommendations(
    skillLevel: 'beginner' | 'intermediate' | 'advanced',
    domain?: string
  ): Promise<Recommendation[]> {
    return this.skillDb.getRecommendationsForLevel(skillLevel, domain);
  }

  async getSkillTrends(category?: string, timeframe?: string): Promise<any> {
    return this.skillDb.getSkillTrends(category, timeframe);
  }
}