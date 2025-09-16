// models/User.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  email: string;
  password: string;
  profile: {
    firstName: string;
    lastName: string;
    title?: string;
    location?: string;
    bio?: string;
  };
  skills: {
    technical: Array<{
      name: string;
      proficiency: number;
      category: string;
      lastAssessed: Date;
    }>;
    soft: Array<{
      name: string;
      proficiency: number;
      lastAssessed: Date;
    }>;
  };
  learningStyle: {
    primary: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
    preferences: string[];
    assessmentDate: Date;
  };
  careerGoals: {
    targetRole?: string;
    targetIndustry?: string;
    timeframe?: string;
    priorities: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  profile: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    title: String,
    location: String,
    bio: String
  },
  skills: {
    technical: [{
      name: { type: String, required: true },
      proficiency: { type: Number, min: 0, max: 100 },
      category: String,
      lastAssessed: { type: Date, default: Date.now }
    }],
    soft: [{
      name: { type: String, required: true },
      proficiency: { type: Number, min: 0, max: 100 },
      lastAssessed: { type: Date, default: Date.now }
    }]
  },
  learningStyle: {
    primary: {
      type: String,
      enum: ['visual', 'auditory', 'kinesthetic', 'reading']
    },
    preferences: [String],
    assessmentDate: Date
  },
  careerGoals: {
    targetRole: String,
    targetIndustry: String,
    timeframe: String,
    priorities: [String]
  }
}, {
  timestamps: true
});

export const User = mongoose.model<IUser>('User', userSchema);

// models/SkillAnalysis.ts
export interface ISkillAnalysis extends Document {
  userId: string;
  resumeFile?: string;
  resumeText: string;
  analysis: {
    technicalSkills: Array<{
      name: string;
      proficiency: number;
      category: string;
      confidence: number;
    }>;
    softSkills: Array<{
      name: string;
      proficiency: number;
      confidence: number;
    }>;
    experienceLevel: string;
    learningStyle: {
      primary: string;
      preferences: string[];
    };
    skillGaps: Array<{
      skill: string;
      currentLevel: number;
      targetLevel: number;
      priority: 'high' | 'medium' | 'low';
    }>;
  };
  recommendations: Array<{
    type: string;
    title: string;
    description: string;
    priority: number;
    estimatedTime: string;
  }>;
  createdAt: Date;
}

const skillAnalysisSchema = new Schema<ISkillAnalysis>({
  userId: { type: String, required: true },
  resumeFile: String,
  resumeText: { type: String, required: true },
  analysis: {
    technicalSkills: [{
      name: String,
      proficiency: Number,
      category: String,
      confidence: Number
    }],
    softSkills: [{
      name: String,
      proficiency: Number,
      confidence: Number
    }],
    experienceLevel: String,
    learningStyle: {
      primary: String,
      preferences: [String]
    },
    skillGaps: [{
      skill: String,
      currentLevel: Number,
      targetLevel: Number,
      priority: { type: String, enum: ['high', 'medium', 'low'] }
    }]
  },
  recommendations: [{
    type: String,
    title: String,
    description: String,
    priority: Number,
    estimatedTime: String
  }]
}, {
  timestamps: true
});

export const SkillAnalysis = mongoose.model<ISkillAnalysis>('SkillAnalysis', skillAnalysisSchema);

// models/LearningSprint.ts
export interface ILearningSprint extends Document {
  userId: string;
  title: string;
  description: string;
  duration: string;
  status: 'active' | 'completed' | 'paused';
  learningTopics: Array<{
    id: string;
    title: string;
    duration: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    progress: number;
    resources: Array<{
      type: string;
      title: string;
      url: string;
      estimatedTime: string;
    }>;
  }>;
  miniProjects: Array<{
    id: string;
    title: string;
    description: string;
    skills: string[];
    timeEstimate: string;
    status: 'not_started' | 'in_progress' | 'completed';
    resources: string[];
  }>;
  overallProgress: number;
  createdAt: Date;
  updatedAt: Date;
}

const learningSprintSchema = new Schema<ILearningSprint>({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  duration: String,
  status: {
    type: String,
    enum: ['active', 'completed', 'paused'],
    default: 'active'
  },
  learningTopics: [{
    id: String,
    title: String,
    duration: String,
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
    progress: { type: Number, default: 0 },
    resources: [{
      type: String,
      title: String,
      url: String,
      estimatedTime: String
    }]
  }],
  miniProjects: [{
    id: String,
    title: String,
    description: String,
    skills: [String],
    timeEstimate: String,
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started'
    },
    resources: [String]
  }],
  overallProgress: { type: Number, default: 0 }
}, {
  timestamps: true
});

export const LearningSprint = mongoose.model<ILearningSprint>('LearningSprint', learningSprintSchema);

// models/CareerInsight.ts
export interface ICareerInsight extends Document {
  field: string;
  emergingSkills: Array<{
    name: string;
    growthRate: number;
    demandLevel: 'high' | 'medium' | 'low';
    timeframe: string;
  }>;
  futureRoles: Array<{
    title: string;
    description: string;
    requiredSkills: string[];
    salaryRange: {
      min: number;
      max: number;
      currency: string;
    };
    growthProjection: number;
  }>;
  obsoleteSkills: string[];
  industryTrends: Array<{
    trend: string;
    impact: 'high' | 'medium' | 'low';
    description: string;
  }>;
  lastUpdated: Date;
}

const careerInsightSchema = new Schema<ICareerInsight>({
  field: { type: String, required: true, unique: true },
  emergingSkills: [{
    name: String,
    growthRate: Number,
    demandLevel: { type: String, enum: ['high', 'medium', 'low'] },
    timeframe: String
  }],
  futureRoles: [{
    title: String,
    description: String,
    requiredSkills: [String],
    salaryRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'USD' }
    },
    growthProjection: Number
  }],
  obsoleteSkills: [String],
  industryTrends: [{
    trend: String,
    impact: { type: String, enum: ['high', 'medium', 'low'] },
    description: String
  }],
  lastUpdated: { type: Date, default: Date.now }
});

export const CareerInsight = mongoose.model<ICareerInsight>('CareerInsight', careerInsightSchema);