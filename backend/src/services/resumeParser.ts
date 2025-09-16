// services/resumeParser.ts
import fs from 'fs/promises';
import path from 'path';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

export class ResumeParser {
  private uploadsDir: string;

  constructor() {
    this.uploadsDir = path.join(process.cwd(), 'uploads');
  }

  async parseFile(filename: string): Promise<string> {
    const filePath = path.join(this.uploadsDir, filename);
    const fileExtension = path.extname(filename).toLowerCase();

    try {
      if (fileExtension === '.pdf') {
        return await this.parsePDF(filePath);
      } else if (fileExtension === '.docx') {
        return await this.parseDocx(filePath);
      } else {
        throw new Error(`Unsupported file type: ${fileExtension}`);
      }
    } catch (error) {
      console.error('Error parsing file:', error);
      throw new Error('Failed to parse resume file');
    }
  }

  private async parsePDF(filePath: string): Promise<string> {
    const buffer = await fs.readFile(filePath);
    const data = await pdf(buffer);
    return data.text;
  }

  private async parseDocx(filePath: string): Promise<string> {
    const buffer = await fs.readFile(filePath);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }
}

// services/careerAnalyzer.ts
export class CareerAnalyzer {
  async getFutureLandscape(field: string, timeframe: string) {
    // Mock data - in production, this would integrate with job market APIs
    const landscapes = {
      'ai': {
        emergingSkills: [
          { name: 'Large Language Models', growthRate: 150, demandLevel: 'high', timeframe: '2-3 years' },
          { name: 'MLOps', growthRate: 120, demandLevel: 'high', timeframe: '1-2 years' },
          { name: 'Prompt Engineering', growthRate: 200, demandLevel: 'high', timeframe: '1 year' },
          { name: 'Computer Vision', growthRate: 80, demandLevel: 'medium', timeframe: '2-4 years' },
          { name: 'Neural Networks', growthRate: 90, demandLevel: 'medium', timeframe: '3-5 years' }
        ],
        futureRoles: [
          {
            title: 'AI Ethics Specialist',
            description: 'Ensure AI systems are developed and deployed responsibly',
            requiredSkills: ['AI Ethics', 'Policy Development', 'Risk Assessment'],
            salaryRange: { min: 120000, max: 180000, currency: 'USD' },
            growthProjection: 300
          },
          {
            title: 'Prompt Engineer',
            description: 'Optimize AI model performance through strategic prompt design',
            requiredSkills: ['LLMs', 'Natural Language Processing', 'Python'],
            salaryRange: { min: 100000, max: 150000, currency: 'USD' },
            growthProjection: 250
          }
        ],
        obsoleteSkills: ['Basic data entry tasks', 'Simple pattern recognition', 'Manual data labeling'],
        industryTrends: [
          {
            trend: 'Increased AI regulation',
            impact: 'high',
            description: 'New laws requiring AI transparency and accountability'
          },
          {
            trend: 'Edge AI deployment',
            impact: 'medium',
            description: 'Moving AI processing closer to data sources'
          }
        ]
      },
      'web-dev': {
        emergingSkills: [
          { name: 'Web3 Integration', growthRate: 180, demandLevel: 'high', timeframe: '1-2 years' },
          { name: 'Progressive Web Apps', growthRate: 100, demandLevel: 'medium', timeframe: '1-3 years' },
          { name: 'Edge Computing', growthRate: 140, demandLevel: 'high', timeframe: '2-4 years' },
          { name: 'Micro-frontends', growthRate: 90, demandLevel: 'medium', timeframe: '2-3 years' }
        ],
        futureRoles: [
          {
            title: 'Web3 Developer',
            description: 'Build decentralized applications and smart contracts',
            requiredSkills: ['Solidity', 'React', 'Web3.js', 'Blockchain'],
            salaryRange: { min: 110000, max: 170000, currency: 'USD' },
            growthProjection: 200
          },
          {
            title: 'Performance Engineer',
            description: 'Optimize web application speed and user experience',
            requiredSkills: ['Core Web Vitals', 'CDN', 'Caching', 'Monitoring'],
            salaryRange: { min: 95000, max: 140000, currency: 'USD' },
            growthProjection: 150
          }
        ],
        obsoleteSkills: ['jQuery expertise', 'Flash development', 'IE-specific hacks'],
        industryTrends: [
          {
            trend: 'JAMstack architecture',
            impact: 'high',
            description: 'Static site generation with dynamic functionality'
          },
          {
            trend: 'WebAssembly adoption',
            impact: 'medium',
            description: 'Near-native performance in web browsers'
          }
        ]
      },
      'data-science': {
        emergingSkills: [
          { name: 'Real-time Analytics', growthRate: 130, demandLevel: 'high', timeframe: '1-2 years' },
          { name: 'AutoML', growthRate: 160, demandLevel: 'high', timeframe: '1-3 years' },
          { name: 'Federated Learning', growthRate: 110, demandLevel: 'medium', timeframe: '3-5 years' },
          { name: 'Data Mesh Architecture', growthRate: 95, demandLevel: 'medium', timeframe: '2-4 years' }
        ],
        futureRoles: [
          {
            title: 'MLOps Engineer',
            description: 'Manage ML model lifecycle and deployment pipelines',
            requiredSkills: ['Kubernetes', 'Docker', 'CI/CD', 'Python', 'ML'],
            salaryRange: { min: 130000, max: 190000, currency: 'USD' },
            growthProjection: 220
          },
          {
            title: 'Data Product Manager',
            description: 'Bridge business needs with data science capabilities',
            requiredSkills: ['Product Management', 'Data Science', 'Statistics', 'Business'],
            salaryRange: { min: 140000, max: 200000, currency: 'USD' },
            growthProjection: 180
          }
        ],
        obsoleteSkills: ['Manual data cleaning', 'Basic Excel analysis', 'Simple statistical tests'],
        industryTrends: [
          {
            trend: 'Automated ML pipelines',
            impact: 'high',
            description: 'End-to-end automation of model development'
          },
          {
            trend: 'Privacy-preserving ML',
            impact: 'high',
            description: 'Techniques to protect sensitive data in ML'
          }
        ]
      }
    };

    return landscapes[field as keyof typeof landscapes] || landscapes.ai;
  }

  async getCareerPaths(profile: { skills: string[], experience: string, interests: string[] }) {
    // Mock implementation - would use ML model in production
    const paths = [
      {
        title: 'Senior Full Stack Developer',
        match: 85,
        requirements: ['React', 'Node.js', 'Database Design', 'API Development'],
        timeline: '1-2 years',
        description: 'Lead development of complex web applications'
      },
      {
        title: 'Technical Lead',
        match: 70,
        requirements: ['Leadership', 'Architecture Design', 'Mentoring', 'Project Management'],
        timeline: '2-3 years',
        description: 'Guide technical decisions and mentor team members'
      },
      {
        title: 'DevOps Engineer',
        match: 60,
        requirements: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD'],
        timeline: '6-12 months',
        description: 'Manage deployment pipelines and infrastructure'
      }
    ];

    return paths.sort((a, b) => b.match - a.match);
  }

  async getSalaryInsights(role: string, location?: string, experience?: string) {
    // Mock data - would integrate with salary APIs like Glassdoor, PayScale
    const salaryData = {
      role,
      location: location || 'Global',
      experience: experience || 'Mid-level',
      salary: {
        min: 80000,
        max: 120000,
        median: 100000,
        currency: 'USD'
      },
      trends: {
        yearOverYear: 5.2,
        description: 'Salaries increasing due to high demand'
      },
      factors: [
        { factor: 'Remote work', impact: '+$5,000' },
        { factor: 'Specialization', impact: '+$10,000' },
        { factor: 'Company size', impact: '+$15,000' }
      ]
    };

    return salaryData;
  }

  async getEmergingRoles(industry?: string, skillset?: string[]) {
    const roles = [
      {
        title: 'AI Product Manager',
        description: 'Manage AI-powered product development',
        growthRate: 250,
        requiredSkills: ['AI/ML', 'Product Management', 'Data Analysis'],
        industry: 'Technology'
      },
      {
        title: 'Sustainability Engineer',
        description: 'Design environmentally friendly systems',
        growthRate: 180,
        requiredSkills: ['Engineering', 'Environmental Science', 'Data Analysis'],
        industry: 'Manufacturing'
      },
      {
        title: 'Customer Success AI Specialist',
        description: 'Implement AI solutions for customer success',
        growthRate: 200,
        requiredSkills: ['Customer Success', 'AI/ML', 'Communication'],
        industry: 'SaaS'
      }
    ];

    return roles.filter(role => 
      !industry || role.industry.toLowerCase().includes(industry.toLowerCase())
    );
  }
}

// services/learningPathGenerator.ts
export class LearningPathGenerator {
  async generateSprint(params: {
    currentSkills: string[];
    skillGaps: any[];
    learningStyle: any;
    timeframe: string;
    goals?: string[];
  }) {
    const { skillGaps, learningStyle, timeframe } = params;

    const learningTopics = skillGaps.slice(0, 3).map((gap, index) => ({
      id: `topic-${index + 1}`,
      title: `${gap.skill} Deep Dive`,
      duration: gap.timeToAcquire,
      difficulty: this.getDifficultyFromGap(gap),
      progress: 0,
      resources: this.getResourcesForSkill(gap.skill, learningStyle)
    }));

    const miniProjects = [
      {
        id: 'project-1',
        title: `Build a ${skillGaps[0]?.skill || 'Web'} Application`,
        description: `Create a real-world project using ${skillGaps[0]?.skill || 'modern technologies'}`,
        skills: skillGaps.slice(0, 3).map(gap => gap.skill),
        timeEstimate: '1-2 weeks',
        status: 'not_started' as const,
        resources: ['GitHub Repository Template', 'Step-by-step Guide', 'Video Walkthrough']
      },
      {
        id: 'project-2',
        title: 'Portfolio Enhancement',
        description: 'Update your portfolio with new skills and projects',
        skills: ['Portfolio Design', 'Documentation', 'Presentation'],
        timeEstimate: '3-5 days',
        status: 'not_started' as const,
        resources: ['Portfolio Templates', 'Writing Guide', 'Best Practices']
      }
    ];

    return {
      id: `sprint-${Date.now()}`,
      title: `${timeframe} Skill Sprint`,
      description: 'Personalized learning path based on your skill gaps',
      duration: timeframe,
      learningTopics,
      miniProjects,
      overallProgress: 0,
      estimatedCompletion: this.calculateCompletionDate(timeframe)
    };
  }

  private getDifficultyFromGap(gap: any): 'beginner' | 'intermediate' | 'advanced' {
    const skillLevel = gap.currentLevel || 0;
    if (skillLevel < 30) return 'beginner';
    if (skillLevel < 70) return 'intermediate';
    return 'advanced';
  }

  private getResourcesForSkill(skill: string, learningStyle: any) {
    const baseResources = [
      {
        type: 'video',
        title: `${skill} Fundamentals Course`,
        url: `https://example.com/courses/${skill.toLowerCase()}`,
        estimatedTime: '4-6 hours'
      },
      {
        type: 'interactive',
        title: `${skill} Interactive Tutorial`,
        url: `https://example.com/interactive/${skill.toLowerCase()}`,
        estimatedTime: '2-3 hours'
      },
      {
        type: 'documentation',
        title: `${skill} Official Documentation`,
        url: `https://example.com/docs/${skill.toLowerCase()}`,
        estimatedTime: '1-2 hours'
      }
    ];

    // Filter based on learning style preferences
    return baseResources.filter(resource => 
      learningStyle.recommendedFormats.includes(resource.type)
    );
  }

  private calculateCompletionDate(timeframe: string): Date {
    const now = new Date();
    const weeks = parseInt(timeframe.replace(/\D/g, '')) || 4;
    return new Date(now.getTime() + weeks * 7 * 24 * 60 * 60 * 1000);
  }

  async getResources(skill: string, difficulty: 'beginner' | 'intermediate' | 'advanced', type?: string) {
    // Mock resource database
    const resources = [
      {
        title: `${skill} ${difficulty} Course`,
        type: 'course',
        provider: 'Online Learning Platform',
        rating: 4.5,
        duration: '8 hours',
        price: 'Free',
        url: 'https://example.com/course'
      },
      {
        title: `${skill} Practice Projects`,
        type: 'project',
        provider: 'GitHub',
        rating: 4.2,
        duration: '2-4 weeks',
        price: 'Free',
        url: 'https://github.com/example'
      },
      {
        title: `${skill} Certification`,
        type: 'certification',
        provider: 'Tech Certification Body',
        rating: 4.7,
        duration: '3 months',
        price: '$299',
        url: 'https://certification.com'
      }
    ];

    return type ? resources.filter(r => r.type === type) : resources;
  }

  async updateProgress(sprintId: string, topicId: string, progress: number, completedAt?: Date) {
    // In production, this would update the database
    return {
      sprintId,
      topicId,
      progress,
      completedAt,
      updatedAt: new Date()
    };
  }

  async getProjectTemplates(
    skillLevel: 'beginner' | 'intermediate' | 'advanced',
    technology?: string,
    domain?: string
  ) {
    const templates = {
      beginner: [
        {
          title: 'Personal Portfolio Website',
          description: 'Build a responsive portfolio website',
          technologies: ['HTML', 'CSS', 'JavaScript'],
          estimatedTime: '1-2 weeks',
          difficulty: 'beginner',
          features: ['Responsive design', 'Contact form', 'Project showcase']
        },
        {
          title: 'Todo List App',
          description: 'Create a simple task management application',
          technologies: ['React', 'CSS', 'Local Storage'],
          estimatedTime: '1 week',
          difficulty: 'beginner',
          features: ['Add/remove tasks', 'Mark complete', 'Persistence']
        }
      ],
      intermediate: [
        {
          title: 'E-commerce Dashboard',
          description: 'Build an admin dashboard for online store',
          technologies: ['React', 'Node.js', 'MongoDB'],
          estimatedTime: '3-4 weeks',
          difficulty: 'intermediate',
          features: ['User authentication', 'Data visualization', 'CRUD operations']
        },
        {
          title: 'Weather App with Maps',
          description: 'Weather application with geographical features',
          technologies: ['React', 'API Integration', 'Maps'],
          estimatedTime: '2-3 weeks',
          difficulty: 'intermediate',
          features: ['Location services', 'Interactive maps', 'Weather forecasts']
        }
      ],
      advanced: [
        {
          title: 'Microservices Architecture',
          description: 'Build a scalable microservices system',
          technologies: ['Docker', 'Kubernetes', 'API Gateway'],
          estimatedTime: '6-8 weeks',
          difficulty: 'advanced',
          features: ['Service discovery', 'Load balancing', 'Monitoring']
        },
        {
          title: 'Machine Learning Pipeline',
          description: 'End-to-end ML model deployment',
          technologies: ['Python', 'MLflow', 'Docker', 'Cloud'],
          estimatedTime: '4-6 weeks',
          difficulty: 'advanced',
          features: ['Model training', 'Automated deployment', 'Monitoring']
        }
      ]
    };

    return templates[skillLevel] || templates.beginner;
  }
}