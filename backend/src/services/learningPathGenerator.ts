// services/learningPathGenerator.ts
export interface LearningTopic {
  id: string;
  title: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  progress: number;
  resources: LearningResource[];
}

export interface LearningResource {
  type: 'video' | 'interactive' | 'documentation' | 'project' | 'quiz';
  title: string;
  url?: string;
  estimatedTime: string;
  provider?: string;
}

export interface MiniProject {
  id: string;
  title: string;
  description: string;
  skills: string[];
  timeEstimate: string;
  status: 'not_started' | 'in_progress' | 'completed';
  resources: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface LearningSprint {
  id: string;
  title: string;
  description: string;
  duration: string;
  learningTopics: LearningTopic[];
  miniProjects: MiniProject[];
  overallProgress: number;
  estimatedCompletion: Date;
  createdAt: Date;
}

export interface ProjectTemplate {
  title: string;
  description: string;
  technologies: string[];
  estimatedTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  features: string[];
  prerequisites?: string[];
  deliverables?: string[];
}

export class LearningPathGenerator {
  async generateSprint(params: {
    currentSkills: string[];
    skillGaps: any[];
    learningStyle: any;
    timeframe: string;
    goals?: string[];
  }): Promise<LearningSprint> {
    const { currentSkills, skillGaps, learningStyle, timeframe, goals } = params;

    // Generate learning topics based on skill gaps
    const learningTopics = this.generateLearningTopics(skillGaps, learningStyle);
    
    // Generate mini projects
    const miniProjects = this.generateMiniProjects(skillGaps, currentSkills);
    
    // Calculate estimated completion
    const estimatedCompletion = this.calculateCompletionDate(timeframe);

    return {
      id: `sprint-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: `${timeframe.replace(/(\d+)/, '$1-')} Skill Development Sprint`,
      description: 'Personalized learning path based on your skill gaps and career goals',
      duration: timeframe,
      learningTopics,
      miniProjects,
      overallProgress: 0,
      estimatedCompletion,
      createdAt: new Date()
    };
  }

  private generateLearningTopics(skillGaps: any[], learningStyle: any): LearningTopic[] {
    const priorityGaps = skillGaps
      .filter(gap => gap.priority === 'high' || gap.priority === 'medium')
      .slice(0, 4); // Limit to 4 topics

    return priorityGaps.map((gap, index) => {
      const difficulty = this.mapGapToDifficulty(gap);
      const resources = this.generateResourcesForSkill(gap.skill, difficulty, learningStyle);
      
      return {
        id: `topic-${index + 1}`,
        title: this.generateTopicTitle(gap.skill, difficulty),
        duration: this.estimateTopicDuration(gap),
        difficulty,
        progress: 0,
        resources
      };
    });
  }

  private generateMiniProjects(skillGaps: any[], currentSkills: string[]): MiniProject[] {
    const primarySkills = skillGaps.slice(0, 3).map(gap => gap.skill);
    const supportingSkills = currentSkills.slice(0, 2);

    return [
      {
        id: 'project-1',
        title: this.generateProjectTitle(primarySkills[0]),
        description: this.generateProjectDescription(primarySkills[0], primarySkills.slice(1)),
        skills: [...primarySkills, ...supportingSkills].slice(0, 5),
        timeEstimate: this.estimateProjectTime('intermediate'),
        status: 'not_started',
        resources: this.generateProjectResources(primarySkills[0]),
        difficulty: 'intermediate'
      },
      {
        id: 'project-2',
        title: 'Portfolio Enhancement Project',
        description: 'Update your professional portfolio showcasing new skills and projects',
        skills: ['Portfolio Design', 'Documentation', 'Presentation', ...primarySkills.slice(0, 2)],
        timeEstimate: '1 week',
        status: 'not_started',
        resources: [
          'Portfolio template library',
          'Best practices guide',
          'Showcase examples',
          'Writing guidelines'
        ],
        difficulty: 'beginner'
      }
    ];
  }

  private mapGapToDifficulty(gap: any): 'beginner' | 'intermediate' | 'advanced' {
    const skillLevel = gap.currentLevel || 0;
    const targetLevel = gap.targetLevel || 80;
    const gapSize = targetLevel - skillLevel;

    if (skillLevel < 20 || gapSize > 60) return 'beginner';
    if (skillLevel < 60 || gapSize > 30) return 'intermediate';
    return 'advanced';
  }

  private generateTopicTitle(skill: string, difficulty: string): string {
    const templates = {
      beginner: [
        `${skill} Fundamentals`,
        `Getting Started with ${skill}`,
        `${skill} Basics`
      ],
      intermediate: [
        `${skill} Deep Dive`,
        `Advanced ${skill} Concepts`,
        `Mastering ${skill}`
      ],
      advanced: [
        `${skill} Expert Techniques`,
        `Professional ${skill} Patterns`,
        `${skill} Architecture & Best Practices`
      ]
    };

    const options = templates[difficulty as keyof typeof templates];
    return options[Math.floor(Math.random() * options.length)];
  }

  private estimateTopicDuration(gap: any): string {
    const timeMap = {
      '2-4 weeks': '3 weeks',
      '1-2 months': '6 weeks',
      '3-4 months': '12 weeks',
      '6+ months': '16 weeks'
    };

    return timeMap[gap.timeToAcquire as keyof typeof timeMap] || '4 weeks';
  }

  private generateResourcesForSkill(
    skill: string, 
    difficulty: string, 
    learningStyle: any
  ): LearningResource[] {
    const baseResources = [
      {
        type: 'video' as const,
        title: `${skill} ${difficulty} Video Course`,
        estimatedTime: '6-8 hours',
        provider: 'Online Learning Platform'
      },
      {
        type: 'interactive' as const,
        title: `${skill} Interactive Tutorial`,
        estimatedTime: '4-5 hours',
        provider: 'Interactive Learning Site'
      },
      {
        type: 'documentation' as const,
        title: `${skill} Official Documentation`,
        estimatedTime: '2-3 hours',
        provider: 'Official Docs'
      },
      {
        type: 'project' as const,
        title: `${skill} Practice Project`,
        estimatedTime: '8-10 hours',
        provider: 'Project Repository'
      },
      {
        type: 'quiz' as const,
        title: `${skill} Knowledge Check`,
        estimatedTime: '30 minutes',
        provider: 'Assessment Platform'
      }
    ];

    // Filter based on learning style preferences
    const preferredFormats = learningStyle?.recommendedFormats || ['video', 'interactive', 'project'];
    
    return baseResources.filter(resource => 
      preferredFormats.includes(resource.type)
    ).slice(0, 3); // Limit to 3 resources per topic
  }

  private generateProjectTitle(primarySkill: string): string {
    const projectTypes = {
      'React': 'Dynamic Web Application',
      'JavaScript': 'Interactive Web Tool',
      'Python': 'Data Processing Application',
      'Node.js': 'REST API Service',
      'Vue.js': 'Progressive Web App',
      'Angular': 'Enterprise Dashboard',
      'TypeScript': 'Type-Safe Web Application',
      'Express.js': 'Backend Service',
      'MongoDB': 'Database-Driven Application',
      'PostgreSQL': 'Relational Data System',
      'Docker': 'Containerized Application',
      'AWS': 'Cloud-Native Solution',
      'Machine Learning': 'ML-Powered Application',
      'CSS': 'Responsive Design System'
    };

    return projectTypes[primarySkill as keyof typeof projectTypes] || `${primarySkill} Project`;
  }

  private generateProjectDescription(primarySkill: string, supportingSkills: string[]): string {
    const descriptions = {
      'React': 'Build a modern, responsive web application with component-based architecture',
      'JavaScript': 'Create an interactive tool that demonstrates advanced JavaScript concepts',
      'Python': 'Develop a data processing application with visualization capabilities',
      'Node.js': 'Build a scalable backend service with RESTful API endpoints',
      'Vue.js': 'Create a progressive web application with modern UI/UX patterns',
      'Angular': 'Develop an enterprise-grade dashboard with complex data management',
      'TypeScript': 'Build a type-safe application demonstrating advanced TypeScript features',
      'Machine Learning': 'Create an ML application that solves a real-world problem'
    };

    const baseDescription = descriptions[primarySkill as keyof typeof descriptions] || 
      `Create a comprehensive project showcasing ${primarySkill} capabilities`;
    
    if (supportingSkills.length > 0) {
      return `${baseDescription}, integrating ${supportingSkills.join(', ')} for enhanced functionality`;
    }
    
    return baseDescription;
  }

  private estimateProjectTime(difficulty: string): string {
    const timeEstimates = {
      'beginner': '1-2 weeks',
      'intermediate': '2-3 weeks',
      'advanced': '3-5 weeks'
    };

    return timeEstimates[difficulty as keyof typeof timeEstimates] || '2-3 weeks';
  }

  private generateProjectResources(primarySkill: string): string[] {
    const resourceTemplates = {
      'React': [
        'React project starter template',
        'Component library documentation',
        'State management patterns guide',
        'Testing best practices'
      ],
      'JavaScript': [
        'Modern JavaScript reference',
        'ES6+ features guide',
        'Code examples repository',
        'Debugging techniques'
      ],
      'Python': [
        'Python project structure template',
        'Data analysis libraries guide',
        'Virtual environment setup',
        'Package management best practices'
      ]
    };

    return resourceTemplates[primarySkill as keyof typeof resourceTemplates] || [
      `${primarySkill} documentation`,
      'Project template repository',
      'Best practices guide',
      'Implementation examples'
    ];
  }

  private calculateCompletionDate(timeframe: string): Date {
    const now = new Date();
    const weeks = this.parseTimeframeToWeeks(timeframe);
    return new Date(now.getTime() + weeks * 7 * 24 * 60 * 60 * 1000);
  }

  private parseTimeframeToWeeks(timeframe: string): number {
    const match = timeframe.match(/(\d+)(week|month)/i);
    if (!match) return 4; // default to 4 weeks

    const [, number, unit] = match;
    const weeks = unit.toLowerCase().includes('month') ? parseInt(number) * 4 : parseInt(number);
    return weeks;
  }

  async getResources(
    skill: string, 
    difficulty: 'beginner' | 'intermediate' | 'advanced', 
    type?: string
  ) {
    const resourceDatabase = {
      'React': {
        beginner: [
          {
            title: 'React Fundamentals Course',
            type: 'course',
            provider: 'freeCodeCamp',
            rating: 4.8,
            duration: '8 hours',
            price: 'Free',
            url: 'https://freecodecamp.org/react-course'
          },
          {
            title: 'Create React App Tutorial',
            type: 'tutorial',
            provider: 'React Docs',
            rating: 4.9,
            duration: '2 hours',
            price: 'Free',
            url: 'https://reactjs.org/tutorial'
          }
        ],
        intermediate: [
          {
            title: 'Advanced React Patterns',
            type: 'course',
            provider: 'Epic React',
            rating: 4.9,
            duration: '12 hours',
            price: '$199',
            url: 'https://epicreact.dev'
          },
          {
            title: 'React Performance Optimization',
            type: 'workshop',
            provider: 'React Training',
            rating: 4.7,
            duration: '6 hours',
            price: '$149',
            url: 'https://reacttraining.com'
          }
        ],
        advanced: [
          {
            title: 'React Internals Deep Dive',
            type: 'course',
            provider: 'Advanced React',
            rating: 4.8,
            duration: '16 hours',
            price: '$299',
            url: 'https://advanced-react.com'
          }
        ]
      }
    };

    const skillResources = resourceDatabase[skill as keyof typeof resourceDatabase];
    if (!skillResources) {
      // Return generic resources for unknown skills
      return this.getGenericResources(skill, difficulty, type);
    }

    const difficultyResources = skillResources[difficulty] || [];
    
    if (type) {
      return difficultyResources.filter(resource => resource.type === type);
    }

    return difficultyResources;
  }

  private getGenericResources(skill: string, difficulty: string, type?: string) {
    const genericResources = [
      {
        title: `${skill} ${difficulty} Course`,
        type: 'course',
        provider: 'Online Learning Platform',
        rating: 4.5,
        duration: '8 hours',
        price: 'Varies',
        url: '#'
      },
      {
        title: `${skill} Documentation`,
        type: 'documentation',
        provider: 'Official Docs',
        rating: 4.7,
        duration: 'Self-paced',
        price: 'Free',
        url: '#'
      },
      {
        title: `${skill} Practice Projects`,
        type: 'project',
        provider: 'GitHub',
        rating: 4.3,
        duration: '2-4 weeks',
        price: 'Free',
        url: '#'
      }
    ];

    return type ? genericResources.filter(r => r.type === type) : genericResources;
  }

  async updateProgress(sprintId: string, topicId: string, progress: number, completedAt?: Date) {
    // In a real implementation, this would update a database
    // For now, return a mock response
    return {
      sprintId,
      topicId,
      progress,
      completedAt,
      updatedAt: new Date(),
      success: true
    };
  }

    async getProjectTemplates(
    skillLevel: 'beginner' | 'intermediate' | 'advanced',
    technology?: string,
    domain?: string
    ): Promise<ProjectTemplate[]> {
    const templates: Record<'beginner' | 'intermediate' | 'advanced', ProjectTemplate[]> = {
        beginner: [
        {
            title: 'Personal Portfolio Website',
            description: 'Build a responsive portfolio website to showcase your work',
            technologies: ['HTML', 'CSS', 'JavaScript'],
            estimatedTime: '1-2 weeks',
            difficulty: 'beginner',
            features: ['Responsive design', 'Contact form', 'Project gallery', 'About section'],
            prerequisites: ['Basic HTML/CSS knowledge'],
            deliverables: ['Live website', 'Source code', 'Documentation']
        },
        {
            title: 'Todo List Application',
            description: 'Create a task management app with CRUD operations',
            technologies: ['React', 'CSS', 'Local Storage'],
            estimatedTime: '1-2 weeks',
            difficulty: 'beginner',
            features: ['Add/edit/delete tasks', 'Mark as complete', 'Filter tasks', 'Data persistence'],
            prerequisites: ['JavaScript fundamentals', 'Basic React knowledge'],
            deliverables: ['Working application', 'Component structure', 'User guide']
        }
        ],
        intermediate: [
        {
            title: 'E-commerce Dashboard',
            description: 'Build an admin dashboard for managing online store operations',
            technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
            estimatedTime: '3-4 weeks',
            difficulty: 'intermediate',
            features: ['User authentication', 'Data visualization', 'CRUD operations', 'Search and filters'],
            prerequisites: ['React experience', 'Node.js basics', 'Database concepts'],
            deliverables: ['Full-stack application', 'API documentation', 'Database schema']
        },
        {
            title: 'Weather Forecast Application',
            description: 'Create a weather app with location services and forecasts',
            technologies: ['React', 'Weather API', 'Geolocation', 'Charts'],
            estimatedTime: '2-3 weeks',
            difficulty: 'intermediate',
            features: ['Current weather', '7-day forecast', 'Location detection', 'Interactive charts'],
            prerequisites: ['API integration experience', 'Async JavaScript'],
            deliverables: ['Responsive web app', 'API integration', 'Error handling']
        }
        ],
        advanced: [
        {
            title: 'Microservices E-learning Platform',
            description: 'Build a scalable e-learning platform with microservices architecture',
            technologies: ['Docker', 'Kubernetes', 'Node.js', 'PostgreSQL', 'Redis', 'React'],
            estimatedTime: '6-8 weeks',
            difficulty: 'advanced',
            features: ['User management', 'Course creation', 'Video streaming', 'Progress tracking', 'Payment integration'],
            prerequisites: ['Full-stack experience', 'Docker knowledge', 'Database design'],
            deliverables: ['Containerized services', 'API gateway', 'Monitoring setup', 'Documentation']
        },
        {
            title: 'Real-time Collaboration Tool',
            description: 'Create a collaborative workspace with real-time features',
            technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'WebRTC'],
            estimatedTime: '5-7 weeks',
            difficulty: 'advanced',
            features: ['Real-time editing', 'Video calls', 'File sharing', 'Team management'],
            prerequisites: ['WebSocket experience', 'Real-time systems understanding'],
            deliverables: ['Real-time application', 'Scalable architecture', 'Performance optimization']
        }
        ]
    };

    let filteredTemplates: ProjectTemplate[] = templates[skillLevel];

    // Filter by technology if specified
    if (technology) {
        filteredTemplates = filteredTemplates.filter(template =>
        template.technologies.some(tech =>
            tech.toLowerCase().includes(technology.toLowerCase())
        )
        );
    }

    // Filter by domain if specified (simple keyword matching)
    if (domain) {
        filteredTemplates = filteredTemplates.filter(template =>
        template.title.toLowerCase().includes(domain.toLowerCase()) ||
        template.description.toLowerCase().includes(domain.toLowerCase())
        );
    }

    return filteredTemplates;
    }

}