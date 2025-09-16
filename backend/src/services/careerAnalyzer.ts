// services/careerAnalyzer.ts
export interface CareerLandscape {
  emergingSkills: EmergingSkill[];
  futureRoles: FutureRole[];
  obsoleteSkills: string[];
  industryTrends: IndustryTrend[];
  marketData?: MarketData;
}

export interface EmergingSkill {
  name: string;
  growthRate: number;
  demandLevel: 'high' | 'medium' | 'low';
  timeframe: string;
  description?: string;
}

export interface FutureRole {
  title: string;
  description: string;
  requiredSkills: string[];
  salaryRange: {
    min: number;
    max: number;
    currency: string;
  };
  growthProjection: number;
  industry?: string;
}

export interface IndustryTrend {
  trend: string;
  impact: 'high' | 'medium' | 'low';
  description: string;
  timeframe?: string;
}

export interface MarketData {
  totalJobs: number;
  averageSalary: number;
  growthRate: number;
  topCompanies: string[];
}

export interface CareerPath {
  title: string;
  match: number;
  requirements: string[];
  timeline: string;
  description: string;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
  steps?: CareerStep[];
}

export interface CareerStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  requirements: string[];
}

export interface SalaryInsight {
  role: string;
  location: string;
  experience: string;
  salary: {
    min: number;
    max: number;
    median: number;
    currency: string;
  };
  trends: {
    yearOverYear: number;
    description: string;
  };
  factors: SalaryFactor[];
}

export interface SalaryFactor {
  factor: string;
  impact: string;
  description?: string;
}

export interface EmergingRole {
  title: string;
  description: string;
  growthRate: number;
  requiredSkills: string[];
  industry: string;
  salaryRange?: {
    min: number;
    max: number;
    currency: string;
  };
}

export class CareerAnalyzer {
  private careerData: { [key: string]: CareerLandscape } = {
    'ai': {
      emergingSkills: [
        {
          name: 'Large Language Models',
          growthRate: 150,
          demandLevel: 'high',
          timeframe: '2-3 years',
          description: 'Understanding and implementing LLMs like GPT, BERT, and specialized models'
        },
        {
          name: 'MLOps',
          growthRate: 120,
          demandLevel: 'high',
          timeframe: '1-2 years',
          description: 'Machine Learning Operations for model deployment and lifecycle management'
        },
        {
          name: 'Prompt Engineering',
          growthRate: 200,
          demandLevel: 'high',
          timeframe: '1 year',
          description: 'Crafting effective prompts for AI systems and optimization techniques'
        },
        {
          name: 'Computer Vision',
          growthRate: 80,
          demandLevel: 'medium',
          timeframe: '2-4 years',
          description: 'Image and video processing, object detection, and visual AI applications'
        },
        {
          name: 'Neural Network Architecture',
          growthRate: 90,
          demandLevel: 'medium',
          timeframe: '3-5 years',
          description: 'Designing and optimizing neural network architectures for specific applications'
        }
      ],
      futureRoles: [
        {
          title: 'AI Ethics Specialist',
          description: 'Ensure AI systems are developed and deployed responsibly with proper governance',
          requiredSkills: ['AI Ethics', 'Policy Development', 'Risk Assessment', 'Regulatory Compliance'],
          salaryRange: { min: 120000, max: 180000, currency: 'USD' },
          growthProjection: 300,
          industry: 'Technology'
        },
        {
          title: 'Prompt Engineer',
          description: 'Optimize AI model performance through strategic prompt design and fine-tuning',
          requiredSkills: ['LLMs', 'Natural Language Processing', 'Python', 'Model Optimization'],
          salaryRange: { min: 100000, max: 150000, currency: 'USD' },
          growthProjection: 250,
          industry: 'Technology'
        },
        {
          title: 'AI Product Manager',
          description: 'Bridge business needs with AI capabilities and manage AI-powered products',
          requiredSkills: ['Product Management', 'AI/ML', 'Data Strategy', 'Business Analysis'],
          salaryRange: { min: 140000, max: 200000, currency: 'USD' },
          growthProjection: 180,
          industry: 'Technology'
        }
      ],
      obsoleteSkills: [
        'Basic data entry tasks',
        'Simple pattern recognition',
        'Manual data labeling',
        'Basic statistical analysis without ML context'
      ],
      industryTrends: [
        {
          trend: 'Increased AI regulation',
          impact: 'high',
          description: 'New laws requiring AI transparency, accountability, and ethical deployment',
          timeframe: '1-2 years'
        },
        {
          trend: 'Edge AI deployment',
          impact: 'medium',
          description: 'Moving AI processing closer to data sources for reduced latency',
          timeframe: '2-3 years'
        },
        {
          trend: 'Democratization of AI tools',
          impact: 'high',
          description: 'No-code/low-code AI platforms making AI accessible to non-technical users',
          timeframe: '1-3 years'
        }
      ]
    },
    'web-dev': {
      emergingSkills: [
        {
          name: 'Web3 Integration',
          growthRate: 180,
          demandLevel: 'high',
          timeframe: '1-2 years',
          description: 'Blockchain integration, smart contracts, and decentralized applications'
        },
        {
          name: 'Progressive Web Apps',
          growthRate: 100,
          demandLevel: 'medium',
          timeframe: '1-3 years',
          description: 'Native app experience through web technologies'
        },
        {
          name: 'Edge Computing',
          growthRate: 140,
          demandLevel: 'high',
          timeframe: '2-4 years',
          description: 'Distributed computing closer to users for improved performance'
        },
        {
          name: 'Micro-frontends',
          growthRate: 90,
          demandLevel: 'medium',
          timeframe: '2-3 years',
          description: 'Architectural approach for breaking down frontend monoliths'
        },
        {
          name: 'WebAssembly',
          growthRate: 110,
          demandLevel: 'medium',
          timeframe: '2-4 years',
          description: 'Near-native performance for web applications using compiled languages'
        }
      ],
      futureRoles: [
        {
          title: 'Web3 Developer',
          description: 'Build decentralized applications and smart contracts for blockchain platforms',
          requiredSkills: ['Solidity', 'Web3.js', 'React', 'Blockchain', 'Smart Contracts'],
          salaryRange: { min: 110000, max: 170000, currency: 'USD' },
          growthProjection: 200,
          industry: 'Blockchain'
        },
        {
          title: 'Performance Engineer',
          description: 'Optimize web application speed, user experience, and Core Web Vitals',
          requiredSkills: ['Performance Optimization', 'CDN', 'Caching', 'Monitoring', 'JavaScript'],
          salaryRange: { min: 95000, max: 140000, currency: 'USD' },
          growthProjection: 150,
          industry: 'Technology'
        },
        {
          title: 'PWA Specialist',
          description: 'Create progressive web applications with native app-like experiences',
          requiredSkills: ['Service Workers', 'PWA', 'Performance', 'Offline-first', 'Mobile UX'],
          salaryRange: { min: 85000, max: 130000, currency: 'USD' },
          growthProjection: 160,
          industry: 'Technology'
        }
      ],
      obsoleteSkills: [
        'jQuery expertise',
        'Flash development',
        'IE-specific CSS hacks',
        'Legacy PHP patterns',
        'Table-based layouts'
      ],
      industryTrends: [
        {
          trend: 'JAMstack architecture',
          impact: 'high',
          description: 'JavaScript, APIs, and Markup for faster, more secure websites',
          timeframe: '1-2 years'
        },
        {
          trend: 'Component-driven development',
          impact: 'medium',
          description: 'Building UIs with reusable, independent components',
          timeframe: '1-3 years'
        },
        {
          trend: 'Zero-configuration tooling',
          impact: 'medium',
          description: 'Development tools that work out of the box with minimal setup',
          timeframe: '1-2 years'
        }
      ]
    },
    'data-science': {
      emergingSkills: [
        {
          name: 'Real-time Analytics',
          growthRate: 130,
          demandLevel: 'high',
          timeframe: '1-2 years',
          description: 'Processing and analyzing data streams in real-time for immediate insights'
        },
        {
          name: 'AutoML',
          growthRate: 160,
          demandLevel: 'high',
          timeframe: '1-3 years',
          description: 'Automated machine learning for model selection and hyperparameter tuning'
        },
        {
          name: 'Federated Learning',
          growthRate: 110,
          demandLevel: 'medium',
          timeframe: '3-5 years',
          description: 'Training ML models across decentralized data sources while preserving privacy'
        },
        {
          name: 'Data Mesh Architecture',
          growthRate: 95,
          demandLevel: 'medium',
          timeframe: '2-4 years',
          description: 'Decentralized data architecture treating data as a product'
        },
        {
          name: 'Synthetic Data Generation',
          growthRate: 140,
          demandLevel: 'high',
          timeframe: '1-3 years',
          description: 'Creating artificial datasets for training and testing ML models'
        }
      ],
      futureRoles: [
        {
          title: 'MLOps Engineer',
          description: 'Manage ML model lifecycle, deployment pipelines, and production monitoring',
          requiredSkills: ['Kubernetes', 'Docker', 'CI/CD', 'Python', 'ML', 'Cloud Platforms'],
          salaryRange: { min: 130000, max: 190000, currency: 'USD' },
          growthProjection: 220,
          industry: 'Technology'
        },
        {
          title: 'Data Product Manager',
          description: 'Bridge business needs with data science capabilities and manage data products',
          requiredSkills: ['Product Management', 'Data Science', 'Statistics', 'Business Strategy'],
          salaryRange: { min: 140000, max: 200000, currency: 'USD' },
          growthProjection: 180,
          industry: 'Technology'
        },
        {
          title: 'AI/ML Ethics Researcher',
          description: 'Research and implement ethical AI practices and bias mitigation strategies',
          requiredSkills: ['Ethics', 'AI/ML', 'Research', 'Policy Development', 'Statistics'],
          salaryRange: { min: 110000, max: 160000, currency: 'USD' },
          growthProjection: 250,
          industry: 'Research'
        }
      ],
      obsoleteSkills: [
        'Manual data cleaning without automation',
        'Basic Excel-only analysis',
        'Simple statistical tests without context',
        'Proprietary analytics tools without open-source alternatives'
      ],
      industryTrends: [
        {
          trend: 'Automated ML pipelines',
          impact: 'high',
          description: 'End-to-end automation of model development, training, and deployment',
          timeframe: '1-2 years'
        },
        {
          trend: 'Privacy-preserving ML',
          impact: 'high',
          description: 'Techniques to protect sensitive data while enabling ML insights',
          timeframe: '2-3 years'
        },
        {
          trend: 'Explainable AI',
          impact: 'medium',
          description: 'Making AI decisions transparent and interpretable',
          timeframe: '1-3 years'
        }
      ]
    }
  };

  async getFutureLandscape(field: string, timeframe: string = '5years'): Promise<CareerLandscape> {
    const landscape = this.careerData[field.toLowerCase()];
    if (!landscape) {
      throw new Error(`Career field '${field}' not found`);
    }

    // Filter data based on timeframe if needed
    const filteredLandscape = this.filterByTimeframe(landscape, timeframe);
    
    return {
      ...filteredLandscape,
      marketData: await this.getMarketData(field)
    };
  }

  private filterByTimeframe(landscape: CareerLandscape, timeframe: string): CareerLandscape {
    const timeframeYears = this.parseTimeframe(timeframe);
    
    return {
      ...landscape,
      emergingSkills: landscape.emergingSkills.filter(skill => {
        const skillTimeframe = this.parseSkillTimeframe(skill.timeframe);
        return skillTimeframe <= timeframeYears;
      }),
      industryTrends: landscape.industryTrends.filter(trend => {
        if (!trend.timeframe) return true;
        const trendTimeframe = this.parseSkillTimeframe(trend.timeframe);
        return trendTimeframe <= timeframeYears;
      })
    };
  }

  private parseTimeframe(timeframe: string): number {
    const match = timeframe.match(/(\d+)/);
    return match ? parseInt(match[1]) : 5;
  }

  private parseSkillTimeframe(timeframe: string): number {
    const match = timeframe.match(/(\d+)/);
    return match ? parseInt(match[1]) : 3;
  }

  private async getMarketData(field: string): Promise<MarketData> {
    // Mock market data - in production, this would come from job market APIs
    const marketDataMap: { [key: string]: MarketData } = {
      'ai': {
        totalJobs: 125000,
        averageSalary: 140000,
        growthRate: 22,
        topCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'OpenAI']
      },
      'web-dev': {
        totalJobs: 890000,
        averageSalary: 95000,
        growthRate: 13,
        topCompanies: ['Meta', 'Google', 'Amazon', 'Netflix', 'Uber']
      },
      'data-science': {
        totalJobs: 165000,
        averageSalary: 125000,
        growthRate: 16,
        topCompanies: ['Google', 'Amazon', 'Microsoft', 'Netflix', 'Airbnb']
      }
    };

    return marketDataMap[field.toLowerCase()] || marketDataMap['web-dev'];
  }

  async getCareerPaths(profile: {
    skills: string[];
    experience: string;
    interests: string[];
  }): Promise<CareerPath[]> {
    const { skills, experience, interests } = profile;
    
    const allPaths = this.generateCareerPaths(skills, experience, interests);
    const scoredPaths = this.scoreCareerPaths(allPaths, profile);
    
    return scoredPaths.sort((a, b) => b.match - a.match).slice(0, 10);
  }

  private generateCareerPaths(skills: string[], experience: string, interests: string[]): CareerPath[] {
    const basePaths: CareerPath[] = [
      {
        title: 'Senior Full Stack Developer',
        match: 0,
        requirements: ['React', 'Node.js', 'Database Design', 'API Development', 'DevOps'],
        timeline: '1-2 years',
        description: 'Lead development of complex web applications and mentor junior developers',
        salaryRange: { min: 110000, max: 160000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'Master Advanced React Patterns',
            description: 'Learn advanced React concepts like custom hooks, context patterns, and performance optimization',
            duration: '2-3 months',
            requirements: ['React Hooks', 'Context API', 'Performance Optimization']
          },
          {
            step: 2,
            title: 'Backend Architecture Skills',
            description: 'Develop expertise in scalable backend architecture and microservices',
            duration: '3-4 months',
            requirements: ['Node.js', 'Microservices', 'Database Design', 'API Architecture']
          },
          {
            step: 3,
            title: 'Leadership and Mentoring',
            description: 'Develop leadership skills and experience mentoring junior developers',
            duration: '6-8 months',
            requirements: ['Code Reviews', 'Technical Leadership', 'Mentoring', 'Team Collaboration']
          }
        ]
      },
      {
        title: 'Technical Lead',
        match: 0,
        requirements: ['Leadership', 'Architecture Design', 'Mentoring', 'Project Management', 'System Design'],
        timeline: '2-3 years',
        description: 'Guide technical decisions and lead development teams',
        salaryRange: { min: 130000, max: 180000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'System Design Mastery',
            description: 'Learn to design scalable, maintainable software architectures',
            duration: '4-6 months',
            requirements: ['System Design', 'Architecture Patterns', 'Scalability', 'Performance']
          },
          {
            step: 2,
            title: 'Team Leadership',
            description: 'Develop skills in leading technical teams and making architectural decisions',
            duration: '8-12 months',
            requirements: ['Technical Leadership', 'Decision Making', 'Stakeholder Management']
          },
          {
            step: 3,
            title: 'Strategic Technical Planning',
            description: 'Learn to align technical decisions with business objectives',
            duration: '6-8 months',
            requirements: ['Strategic Planning', 'Business Alignment', 'Technology Roadmaps']
          }
        ]
      },
      {
        title: 'DevOps Engineer',
        match: 0,
        requirements: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Infrastructure as Code'],
        timeline: '6-12 months',
        description: 'Manage deployment pipelines and cloud infrastructure',
        salaryRange: { min: 100000, max: 150000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'Cloud Platforms Certification',
            description: 'Get certified in major cloud platforms like AWS or Azure',
            duration: '2-3 months',
            requirements: ['AWS/Azure', 'Cloud Architecture', 'Cloud Security']
          },
          {
            step: 2,
            title: 'Container Orchestration',
            description: 'Master Docker and Kubernetes for container management',
            duration: '3-4 months',
            requirements: ['Docker', 'Kubernetes', 'Container Security', 'Helm']
          },
          {
            step: 3,
            title: 'Infrastructure Automation',
            description: 'Implement Infrastructure as Code and automated CI/CD pipelines',
            duration: '3-5 months',
            requirements: ['Terraform', 'Ansible', 'CI/CD', 'Monitoring', 'GitOps']
          }
        ]
      },
      {
        title: 'Data Scientist',
        match: 0,
        requirements: ['Python', 'Machine Learning', 'Statistics', 'Data Analysis', 'SQL'],
        timeline: '1-2 years',
        description: 'Extract insights from data and build predictive models',
        salaryRange: { min: 120000, max: 170000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'Statistical Foundations',
            description: 'Build strong foundation in statistics and probability theory',
            duration: '3-4 months',
            requirements: ['Statistics', 'Probability', 'Hypothesis Testing', 'A/B Testing']
          },
          {
            step: 2,
            title: 'Machine Learning Expertise',
            description: 'Master machine learning algorithms and model deployment',
            duration: '6-8 months',
            requirements: ['Scikit-learn', 'TensorFlow/PyTorch', 'Model Selection', 'Feature Engineering']
          },
          {
            step: 3,
            title: 'Business Impact',
            description: 'Learn to translate data insights into business value',
            duration: '4-6 months',
            requirements: ['Business Acumen', 'Communication', 'Data Visualization', 'Stakeholder Management']
          }
        ]
      },
      {
        title: 'Product Manager',
        match: 0,
        requirements: ['Product Strategy', 'User Research', 'Analytics', 'Communication', 'Technical Knowledge'],
        timeline: '1-3 years',
        description: 'Define product vision and coordinate development efforts',
        salaryRange: { min: 140000, max: 190000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'Product Strategy Fundamentals',
            description: 'Learn product management frameworks and strategic thinking',
            duration: '3-4 months',
            requirements: ['Product Strategy', 'Market Research', 'Competitive Analysis', 'OKRs']
          },
          {
            step: 2,
            title: 'User-Centered Design',
            description: 'Master user research and product design principles',
            duration: '4-6 months',
            requirements: ['User Research', 'UX Design', 'Prototyping', 'User Testing']
          },
          {
            step: 3,
            title: 'Technical Product Leadership',
            description: 'Develop technical depth and cross-functional leadership skills',
            duration: '8-12 months',
            requirements: ['Technical Understanding', 'Stakeholder Management', 'Data Analysis', 'Roadmap Planning']
          }
        ]
      },
      {
        title: 'Machine Learning Engineer',
        match: 0,
        requirements: ['Python', 'TensorFlow/PyTorch', 'MLOps', 'Cloud Platforms', 'Model Deployment'],
        timeline: '1-2 years',
        description: 'Build and deploy machine learning models at scale',
        salaryRange: { min: 125000, max: 175000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'ML Framework Mastery',
            description: 'Master deep learning frameworks and model development',
            duration: '4-5 months',
            requirements: ['TensorFlow', 'PyTorch', 'Model Architecture', 'Training Optimization']
          },
          {
            step: 2,
            title: 'MLOps and Deployment',
            description: 'Learn to deploy and maintain ML models in production',
            duration: '3-4 months',
            requirements: ['Model Deployment', 'MLflow', 'Model Monitoring', 'A/B Testing']
          },
          {
            step: 3,
            title: 'Scalable ML Systems',
            description: 'Build experience with large-scale ML infrastructure',
            duration: '6-8 months',
            requirements: ['Distributed Computing', 'Cloud ML Services', 'Pipeline Automation']
          }
        ]
      },
      {
        title: 'Cybersecurity Specialist',
        match: 0,
        requirements: ['Network Security', 'Penetration Testing', 'Incident Response', 'Risk Assessment', 'Compliance'],
        timeline: '1-2 years',
        description: 'Protect organizations from cyber threats and ensure security compliance',
        salaryRange: { min: 105000, max: 155000, currency: 'USD' },
        steps: [
          {
            step: 1,
            title: 'Security Fundamentals',
            description: 'Build foundation in cybersecurity principles and practices',
            duration: '3-4 months',
            requirements: ['Network Security', 'Cryptography', 'Security Frameworks', 'Risk Assessment']
          },
          {
            step: 2,
            title: 'Hands-on Security Testing',
            description: 'Develop practical skills in penetration testing and vulnerability assessment',
            duration: '4-6 months',
            requirements: ['Penetration Testing', 'Vulnerability Assessment', 'Security Tools', 'Ethical Hacking']
          },
          {
            step: 3,
            title: 'Incident Response and Compliance',
            description: 'Learn to handle security incidents and ensure regulatory compliance',
            duration: '4-6 months',
            requirements: ['Incident Response', 'Forensics', 'Compliance', 'Security Policies']
          }
        ]
      }
    ];

    return basePaths;
  }

  private scoreCareerPaths(paths: CareerPath[], profile: {
    skills: string[];
    experience: string;
    interests: string[];
  }): CareerPath[] {
    return paths.map(path => {
      let score = 0;
      
      // Skill matching (40% weight)
      const skillMatches = this.calculateSkillMatch(path.requirements, profile.skills);
      score += skillMatches * 0.4;
      
      // Experience level matching (30% weight)
      const experienceMatch = this.calculateExperienceMatch(path.timeline, profile.experience);
      score += experienceMatch * 0.3;
      
      // Interest alignment (20% weight)
      const interestMatch = this.calculateInterestMatch(path.title, path.description, profile.interests);
      score += interestMatch * 0.2;
      
      // Market demand bonus (10% weight)
      const marketBonus = this.calculateMarketDemandBonus(path.title);
      score += marketBonus * 0.1;
      
      return {
        ...path,
        match: Math.round(score * 100)
      };
    });
  }

  private calculateSkillMatch(requirements: string[], userSkills: string[]): number {
    if (requirements.length === 0) return 0;
    
    const normalizedRequirements = requirements.map(req => req.toLowerCase());
    const normalizedUserSkills = userSkills.map(skill => skill.toLowerCase());
    
    const matches = normalizedRequirements.filter(req => 
      normalizedUserSkills.some(skill => 
        skill.includes(req) || req.includes(skill) || this.getSkillSimilarity(req, skill) > 0.7
      )
    );
    
    return matches.length / normalizedRequirements.length;
  }

  private getSkillSimilarity(skill1: string, skill2: string): number {
    // Simple similarity check - in production, you might use more sophisticated NLP
    const synonyms: { [key: string]: string[] } = {
      'javascript': ['js', 'node.js', 'nodejs', 'react', 'angular', 'vue'],
      'python': ['django', 'flask', 'pandas', 'numpy', 'scikit-learn'],
      'java': ['spring', 'hibernate', 'maven', 'gradle'],
      'database': ['sql', 'postgresql', 'mysql', 'mongodb', 'nosql'],
      'cloud': ['aws', 'azure', 'gcp', 'google cloud', 'amazon web services'],
      'devops': ['docker', 'kubernetes', 'ci/cd', 'jenkins', 'terraform'],
      'machine learning': ['ml', 'ai', 'deep learning', 'neural networks', 'tensorflow', 'pytorch']
    };

    for (const [key, values] of Object.entries(synonyms)) {
      if ((skill1.includes(key) || values.some(v => skill1.includes(v))) &&
          (skill2.includes(key) || values.some(v => skill2.includes(v)))) {
        return 0.8;
      }
    }

    // Basic string similarity
    const longer = skill1.length > skill2.length ? skill1 : skill2;
    const shorter = skill1.length > skill2.length ? skill2 : skill1;
    
    if (longer.length === 0) return 1.0;
    
    const distance = this.levenshteinDistance(longer, shorter);
    return (longer.length - distance) / longer.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));

    for (let i = 0; i <= str1.length; i += 1) {
      matrix[0][i] = i;
    }

    for (let j = 0; j <= str2.length; j += 1) {
      matrix[j][0] = j;
    }

    for (let j = 1; j <= str2.length; j += 1) {
      for (let i = 1; i <= str1.length; i += 1) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }

    return matrix[str2.length][str1.length];
  }

  private calculateExperienceMatch(pathTimeline: string, userExperience: string): number {
    const experienceYears = this.parseExperienceLevel(userExperience);
    const pathDifficulty = this.parsePathDifficulty(pathTimeline);
    
    // Calculate how well user experience matches path requirements
    if (experienceYears >= pathDifficulty.minYears && experienceYears <= pathDifficulty.maxYears) {
      return 1.0; // Perfect match
    } else if (experienceYears < pathDifficulty.minYears) {
      const gap = pathDifficulty.minYears - experienceYears;
      return Math.max(0, 1 - (gap * 0.2)); // Penalize if underqualified
    } else {
      const excess = experienceYears - pathDifficulty.maxYears;
      return Math.max(0.6, 1 - (excess * 0.1)); // Slight penalty for overqualification
    }
  }

  private parseExperienceLevel(experience: string): number {
    const experienceMap: { [key: string]: number } = {
      'entry': 0,
      'junior': 1,
      'mid': 3,
      'senior': 6,
      'lead': 8,
      'principal': 10
    };

    const normalized = experience.toLowerCase();
    for (const [key, years] of Object.entries(experienceMap)) {
      if (normalized.includes(key)) {
        return years;
      }
    }

    // Try to extract years from experience string
    const yearMatch = experience.match(/(\d+)/);
    return yearMatch ? parseInt(yearMatch[1]) : 2;
  }

  private parsePathDifficulty(timeline: string): { minYears: number; maxYears: number } {
    const timelineMap: { [key: string]: { minYears: number; maxYears: number } } = {
      '6-12 months': { minYears: 1, maxYears: 3 },
      '1-2 years': { minYears: 2, maxYears: 5 },
      '2-3 years': { minYears: 4, maxYears: 8 },
      '3+ years': { minYears: 6, maxYears: 15 }
    };

    return timelineMap[timeline] || { minYears: 2, maxYears: 6 };
  }

  private calculateInterestMatch(title: string, description: string, interests: string[]): number {
    if (interests.length === 0) return 0.5; // Neutral if no interests specified

    const content = `${title} ${description}`.toLowerCase();
    const normalizedInterests = interests.map(interest => interest.toLowerCase());

    const matches = normalizedInterests.filter(interest => 
      content.includes(interest) || this.getInterestRelevance(interest, content) > 0.6
    );

    return matches.length / normalizedInterests.length;
  }

  private getInterestRelevance(interest: string, content: string): number {
    const interestKeywords: { [key: string]: string[] } = {
      'frontend': ['react', 'ui', 'ux', 'web', 'javascript', 'css'],
      'backend': ['server', 'api', 'database', 'node', 'python', 'java'],
      'data': ['analytics', 'machine learning', 'statistics', 'python', 'sql'],
      'mobile': ['app', 'ios', 'android', 'react native', 'flutter'],
      'ai': ['artificial intelligence', 'machine learning', 'deep learning', 'neural'],
      'devops': ['deployment', 'infrastructure', 'cloud', 'docker', 'kubernetes'],
      'security': ['cybersecurity', 'penetration', 'security', 'encryption'],
      'management': ['lead', 'manager', 'strategy', 'team', 'product']
    };

    const keywords = interestKeywords[interest] || [interest];
    const matchCount = keywords.filter(keyword => content.includes(keyword)).length;
    
    return matchCount / keywords.length;
  }

  private calculateMarketDemandBonus(title: string): number {
    const highDemandRoles = [
      'data scientist', 'machine learning', 'ai', 'devops', 'cloud', 
      'cybersecurity', 'full stack', 'product manager'
    ];

    const normalizedTitle = title.toLowerCase();
    const isHighDemand = highDemandRoles.some(role => normalizedTitle.includes(role));
    
    return isHighDemand ? 1.0 : 0.7;
  }

  async getSalaryInsights(role: string, location: string = 'United States', experience: string = 'mid'): Promise<SalaryInsight> {
    // Mock salary data - in production, this would come from salary APIs
    const baseSalaries: { [key: string]: number } = {
      'software engineer': 95000,
      'senior software engineer': 130000,
      'data scientist': 120000,
      'product manager': 140000,
      'devops engineer': 115000,
      'machine learning engineer': 135000,
      'cybersecurity specialist': 110000,
      'technical lead': 145000
    };

    const locationMultipliers: { [key: string]: number } = {
      'san francisco': 1.4,
      'new york': 1.3,
      'seattle': 1.25,
      'austin': 1.1,
      'denver': 1.05,
      'united states': 1.0,
      'remote': 0.95
    };

    const experienceMultipliers: { [key: string]: number } = {
      'entry': 0.7,
      'junior': 0.85,
      'mid': 1.0,
      'senior': 1.3,
      'lead': 1.5,
      'principal': 1.8
    };

    const normalizedRole = role.toLowerCase();
    const baseRole = Object.keys(baseSalaries).find(key => normalizedRole.includes(key)) || 'software engineer';
    const baseSalary = baseSalaries[baseRole];
    
    const locationMultiplier = locationMultipliers[location.toLowerCase()] || 1.0;
    const experienceMultiplier = experienceMultipliers[experience.toLowerCase()] || 1.0;
    
    const adjustedSalary = baseSalary * locationMultiplier * experienceMultiplier;
    
    return {
      role,
      location,
      experience,
      salary: {
        min: Math.round(adjustedSalary * 0.8),
        max: Math.round(adjustedSalary * 1.3),
        median: Math.round(adjustedSalary),
        currency: 'USD'
      },
      trends: {
        yearOverYear: Math.round(Math.random() * 10 + 2), // 2-12% growth
        description: 'Salary growth driven by increased demand and skill shortage'
      },
      factors: [
        {
          factor: 'Location',
          impact: `${Math.round((locationMultiplier - 1) * 100)}%`,
          description: 'Geographic location significantly impacts compensation'
        },
        {
          factor: 'Experience Level',
          impact: `${Math.round((experienceMultiplier - 1) * 100)}%`,
          description: 'Years of experience and seniority level'
        },
        {
          factor: 'Company Size',
          impact: '15-25%',
          description: 'Large tech companies typically offer higher compensation'
        },
        {
          factor: 'Specialized Skills',
          impact: '10-20%',
          description: 'High-demand technical skills command premium salaries'
        }
      ]
    };
  }

  async getEmergingRoles(industry: string = 'technology', skillset?: string[]): Promise<EmergingRole[]> {
    const emergingRolesData: { [key: string]: EmergingRole[] } = {
      'technology': [
        {
          title: 'AI Safety Engineer',
          description: 'Ensure AI systems are safe, reliable, and aligned with human values',
          growthRate: 300,
          requiredSkills: ['AI Safety', 'Machine Learning', 'Ethics', 'Risk Assessment'],
          industry: 'Technology',
          salaryRange: { min: 130000, max: 200000, currency: 'USD' }
        },
        {
          title: 'Quantum Software Developer',
          description: 'Develop software for quantum computing systems and algorithms',
          growthRate: 250,
          requiredSkills: ['Quantum Computing', 'Python', 'Linear Algebra', 'Physics'],
          industry: 'Technology',
          salaryRange: { min: 140000, max: 220000, currency: 'USD' }
        },
        {
          title: 'Digital Twin Engineer',
          description: 'Create digital replicas of physical systems for simulation and optimization',
          growthRate: 180,
          requiredSkills: ['IoT', 'Simulation', 'Data Analytics', '3D Modeling'],
          industry: 'Technology',
          salaryRange: { min: 110000, max: 170000, currency: 'USD' }
        },
        {
          title: 'Voice UI Designer',
          description: 'Design conversational interfaces for voice-activated systems',
          growthRate: 160,
          requiredSkills: ['Voice Design', 'UX/UI', 'Natural Language', 'Psychology'],
          industry: 'Technology',
          salaryRange: { min: 95000, max: 145000, currency: 'USD' }
        }
      ],
      'healthcare': [
        {
          title: 'Bioinformatics Engineer',
          description: 'Apply computational methods to analyze biological and medical data',
          growthRate: 200,
          requiredSkills: ['Bioinformatics', 'Python/R', 'Genomics', 'Statistics'],
          industry: 'Healthcare',
          salaryRange: { min: 100000, max: 150000, currency: 'USD' }
        },
        {
          title: 'Digital Health Product Manager',
          description: 'Manage digital health products and medical device software',
          growthRate: 170,
          requiredSkills: ['Product Management', 'Healthcare', 'Regulatory', 'UX'],
          industry: 'Healthcare',
          salaryRange: { min: 120000, max: 180000, currency: 'USD' }
        }
      ]
    };

    let roles = emergingRolesData[industry.toLowerCase()] || emergingRolesData['technology'];

    // Filter roles based on skillset if provided
    if (skillset && skillset.length > 0) {
      const normalizedSkillset = skillset.map(skill => skill.toLowerCase());
      
      roles = roles.filter(role => {
        const roleSkills = role.requiredSkills.map(skill => skill.toLowerCase());
        // Check if user has at least one required skill for this role
        return roleSkills.some(reqSkill => 
          normalizedSkillset.some(userSkill => 
            userSkill.includes(reqSkill) || reqSkill.includes(userSkill) || 
            this.getSkillSimilarity(reqSkill, userSkill) > 0.6
          )
        );
      });

      // Sort by relevance - roles with more matching skills first
      roles.sort((a, b) => {
        const aMatches = this.countSkillMatches(a.requiredSkills, skillset);
        const bMatches = this.countSkillMatches(b.requiredSkills, skillset);
        return bMatches - aMatches;
      });
    }

    return roles;
  }

  async getSkillDemandForecast(skill: string, timeframe: number = 5): Promise<{
    skill: string;
    currentDemand: number;
    projectedDemand: number;
    growthRate: number;
    factors: string[];
    recommendations: string[];
  }> {
    // Mock skill demand data
    const skillDemandData: { [key: string]: any } = {
      'react': {
        currentDemand: 85,
        projectedDemand: 90,
        growthRate: 8,
        factors: ['Growing web applications', 'Component-based architecture adoption'],
        recommendations: ['Learn React 18 features', 'Master performance optimization', 'Study Next.js framework']
      },
      'python': {
        currentDemand: 95,
        projectedDemand: 98,
        growthRate: 12,
        factors: ['AI/ML growth', 'Data science expansion', 'Automation needs'],
        recommendations: ['Focus on data science libraries', 'Learn machine learning frameworks', 'Master async programming']
      },
      'kubernetes': {
        currentDemand: 75,
        projectedDemand: 92,
        growthRate: 25,
        factors: ['Cloud adoption', 'Microservices architecture', 'DevOps transformation'],
        recommendations: ['Get certified in Kubernetes', 'Learn Helm charts', 'Study service mesh technologies']
      },
      'machine learning': {
        currentDemand: 80,
        projectedDemand: 95,
        growthRate: 35,
        factors: ['AI adoption across industries', 'Automation requirements', 'Data-driven decisions'],
        recommendations: ['Specialize in deep learning', 'Learn MLOps practices', 'Focus on domain-specific applications']
      }
    };

    const normalizedSkill = skill.toLowerCase();
    const data = skillDemandData[normalizedSkill] || {
      currentDemand: 60,
      projectedDemand: 70,
      growthRate: 15,
      factors: ['Industry digitization', 'Technology evolution'],
      recommendations: ['Stay updated with latest trends', 'Build practical projects', 'Join professional communities']
    };

    return {
      skill,
      ...data
    };
  }

  private countSkillMatches(requiredSkills: string[], userSkills: string[]): number {
    const normalizedRequired = requiredSkills.map(skill => skill.toLowerCase());
    const normalizedUser = userSkills.map(skill => skill.toLowerCase());
    
    return normalizedRequired.filter(reqSkill => 
      normalizedUser.some(userSkill => 
        userSkill.includes(reqSkill) || reqSkill.includes(userSkill) || 
        this.getSkillSimilarity(reqSkill, userSkill) > 0.6
      )
    ).length;
  }

  getAvailableFields(): string[] {
    return Object.keys(this.careerData);
  }

  async getIndustryComparison(industries: string[]): Promise<{
    industry: string;
    averageSalary: number;
    jobGrowth: number;
    skillsInDemand: string[];
    marketSize: number;
  }[]> {
    const industryData: { [key: string]: any } = {
      'ai': {
        averageSalary: 140000,
        jobGrowth: 22,
        skillsInDemand: ['Machine Learning', 'Python', 'Deep Learning', 'NLP'],
        marketSize: 125000
      },
      'web-dev': {
        averageSalary: 95000,
        jobGrowth: 13,
        skillsInDemand: ['React', 'JavaScript', 'Node.js', 'TypeScript'],
        marketSize: 890000
      },
      'data-science': {
        averageSalary: 125000,
        jobGrowth: 16,
        skillsInDemand: ['Python', 'SQL', 'Statistics', 'Machine Learning'],
        marketSize: 165000
      },
      'cybersecurity': {
        averageSalary: 110000,
        jobGrowth: 18,
        skillsInDemand: ['Network Security', 'Incident Response', 'Risk Assessment'],
        marketSize: 95000
      }
    };

    return industries.map(industry => ({
      industry,
      ...industryData[industry.toLowerCase()] || {
        averageSalary: 85000,
        jobGrowth: 10,
        skillsInDemand: ['Communication', 'Problem Solving', 'Adaptability'],
        marketSize: 50000
      }
    }));
  }
}