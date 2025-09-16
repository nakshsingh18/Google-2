// data/skillDatabase.ts
export interface TargetSkill {
  name: string;
  targetLevel: number;
  priority: 'high' | 'medium' | 'low';
}

export interface SkillTrend {
  skill: string;
  category: string;
  growth: number;
  demand: 'high' | 'medium' | 'low';
  projectedGrowth: number;
}

export interface Recommendation {
  type: 'skill' | 'course' | 'certification' | 'project';
  title: string;
  description: string;
  priority: number;
  estimatedTime: string;
  resources: string[];
}

export class SkillDatabase {
  private skills = {
    'Programming Languages': [
      'JavaScript', 'Python', 'Java', 'TypeScript', 'C#', 'C++', 'Go', 'Rust', 'Swift', 'Kotlin'
    ],
    'Web Development': [
      'React', 'Vue.js', 'Angular', 'Node.js', 'Express.js', 'HTML', 'CSS', 'Sass', 'Webpack', 'Vite'
    ],
    'Backend Development': [
      'REST APIs', 'GraphQL', 'Microservices', 'Database Design', 'Redis', 'MongoDB', 'PostgreSQL', 'MySQL'
    ],
    'Cloud & DevOps': [
      'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Terraform', 'Ansible'
    ],
    'Data & AI': [
      'Machine Learning', 'Data Analysis', 'Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'Scikit-learn'
    ],
    'Mobile Development': [
      'React Native', 'Flutter', 'iOS Development', 'Android Development', 'Xamarin'
    ],
    'Tools & Platforms': [
      'Git', 'GitHub', 'GitLab', 'Jira', 'Confluence', 'Figma', 'Adobe Creative Suite'
    ]
  };

  private skillCategories: { [key: string]: string } = {};

  constructor() {
    // Build reverse mapping of skills to categories
    Object.entries(this.skills).forEach(([category, skillList]) => {
      skillList.forEach(skill => {
        this.skillCategories[skill] = category;
      });
    });
  }

  getAllSkills(): string[] {
    return Object.values(this.skills).flat();
  }

  getSkillCategory(skill: string): string | undefined {
    return this.skillCategories[skill];
  }

  getTargetSkillsForLevel(experienceLevel: string): TargetSkill[] {
    const skillTargets = {
      'Entry-Level': [
        { name: 'JavaScript', targetLevel: 60, priority: 'high' as const },
        { name: 'HTML', targetLevel: 70, priority: 'high' as const },
        { name: 'CSS', targetLevel: 70, priority: 'high' as const },
        { name: 'Git', targetLevel: 50, priority: 'high' as const },
        { name: 'React', targetLevel: 40, priority: 'medium' as const }
      ],
      'Junior': [
        { name: 'JavaScript', targetLevel: 75, priority: 'high' as const },
        { name: 'React', targetLevel: 70, priority: 'high' as const },
        { name: 'Node.js', targetLevel: 60, priority: 'high' as const },
        { name: 'Database Design', targetLevel: 50, priority: 'medium' as const },
        { name: 'REST APIs', targetLevel: 65, priority: 'medium' as const }
      ],
      'Mid-Level': [
        { name: 'System Architecture', targetLevel: 70, priority: 'high' as const },
        { name: 'Cloud Services', targetLevel: 65, priority: 'high' as const },
        { name: 'DevOps', targetLevel: 60, priority: 'medium' as const },
        { name: 'Performance Optimization', targetLevel: 70, priority: 'medium' as const },
        { name: 'Security Best Practices', targetLevel: 65, priority: 'high' as const }
      ],
      'Senior': [
        { name: 'Technical Leadership', targetLevel: 80, priority: 'high' as const },
        { name: 'Architecture Design', targetLevel: 85, priority: 'high' as const },
        { name: 'Mentoring', targetLevel: 75, priority: 'high' as const },
        { name: 'Cross-functional Collaboration', targetLevel: 80, priority: 'medium' as const },
        { name: 'Strategic Planning', targetLevel: 70, priority: 'medium' as const }
      ]
    };

    return skillTargets[experienceLevel as keyof typeof skillTargets] || skillTargets['Entry-Level'];
  }

  getRecommendationsForLevel(
    skillLevel: 'beginner' | 'intermediate' | 'advanced',
    domain?: string
  ): Recommendation[] {
    const recommendations = {
      beginner: [
        {
          type: 'course' as const,
          title: 'Web Development Fundamentals',
          description: 'Learn the basics of HTML, CSS, and JavaScript',
          priority: 5,
          estimatedTime: '8-12 weeks',
          resources: ['Interactive tutorials', 'Video courses', 'Practice projects']
        },
        {
          type: 'project' as const,
          title: 'Build Your First Website',
          description: 'Create a personal portfolio website',
          priority: 4,
          estimatedTime: '2-3 weeks',
          resources: ['GitHub templates', 'Design inspiration', 'Deployment guides']
        },
        {
          type: 'skill' as const,
          title: 'Version Control with Git',
          description: 'Master basic Git commands and workflows',
          priority: 5,
          estimatedTime: '1-2 weeks',
          resources: ['Git documentation', 'Interactive Git tutorial', 'Practice repository']
        }
      ],
      intermediate: [
        {
          type: 'course' as const,
          title: 'Advanced React Development',
          description: 'Deep dive into React hooks, context, and performance',
          priority: 5,
          estimatedTime: '6-8 weeks',
          resources: ['Advanced React course', 'Performance optimization guide', 'Real-world projects']
        },
        {
          type: 'certification' as const,
          title: 'AWS Cloud Practitioner',
          description: 'Get certified in cloud fundamentals',
          priority: 4,
          estimatedTime: '4-6 weeks',
          resources: ['AWS training', 'Practice exams', 'Hands-on labs']
        },
        {
          type: 'project' as const,
          title: 'Full-Stack Application',
          description: 'Build a complete web application with backend',
          priority: 5,
          estimatedTime: '8-12 weeks',
          resources: ['Architecture patterns', 'Database design', 'API development']
        }
      ],
      advanced: [
        {
          type: 'skill' as const,
          title: 'System Architecture',
          description: 'Learn to design scalable, distributed systems',
          priority: 5,
          estimatedTime: '12-16 weeks',
          resources: ['System design courses', 'Architecture books', 'Case studies']
        },
        {
          type: 'certification' as const,
          title: 'Kubernetes Administrator',
          description: 'Master container orchestration',
          priority: 4,
          estimatedTime: '8-12 weeks',
          resources: ['K8s documentation', 'Hands-on labs', 'Practice clusters']
        },
        {
          type: 'project' as const,
          title: 'Microservices Platform',
          description: 'Design and implement a microservices architecture',
          priority: 5,
          estimatedTime: '16-20 weeks',
          resources: ['Microservices patterns', 'Service mesh', 'Monitoring tools']
        }
      ]
    };

    return recommendations[skillLevel] || recommendations.beginner;
  }

  getSkillTrends(category?: string, timeframe?: string): SkillTrend[] {
    const allTrends: SkillTrend[] = [
      {
        skill: 'Artificial Intelligence',
        category: 'Data & AI',
        growth: 150,
        demand: 'high',
        projectedGrowth: 200
      },
      {
        skill: 'Cloud Computing',
        category: 'Cloud & DevOps',
        growth: 120,
        demand: 'high',
        projectedGrowth: 180
      },
      {
        skill: 'Cybersecurity',
        category: 'Security',
        growth: 130,
        demand: 'high',
        projectedGrowth: 160
      },
      {
        skill: 'React',
        category: 'Web Development',
        growth: 90,
        demand: 'high',
        projectedGrowth: 110
      },
      {
        skill: 'Python',
        category: 'Programming Languages',
        growth: 85,
        demand: 'high',
        projectedGrowth: 120
      },
      {
        skill: 'Kubernetes',
        category: 'Cloud & DevOps',
        growth: 140,
        demand: 'medium',
        projectedGrowth: 170
      },
      {
        skill: 'Machine Learning',
        category: 'Data & AI',
        growth: 110,
        demand: 'high',
        projectedGrowth: 150
      },
      {
        skill: 'TypeScript',
        category: 'Programming Languages',
        growth: 160,
        demand: 'medium',
        projectedGrowth: 180
      }
    ];

    if (category) {
      return allTrends.filter(trend => 
        trend.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    return allTrends;
  }

  getEmergingSkills(field?: string): string[] {
    const emergingByField = {
      'ai': ['Large Language Models', 'MLOps', 'Prompt Engineering', 'AutoML', 'Federated Learning'],
      'web': ['Web3', 'WebAssembly', 'Micro-frontends', 'Edge Computing', 'Progressive Web Apps'],
      'mobile': ['Flutter', 'React Native', 'SwiftUI', 'Jetpack Compose', 'Cross-platform Development'],
      'cloud': ['Serverless Architecture', 'Container Orchestration', 'Infrastructure as Code', 'Multi-cloud', 'Edge Computing'],
      'data': ['Real-time Analytics', 'Data Mesh', 'Streaming Data', 'DataOps', 'Synthetic Data']
    };

    if (field && emergingByField[field as keyof typeof emergingByField]) {
      return emergingByField[field as keyof typeof emergingByField];
    }

    return Object.values(emergingByField).flat();
  }
}