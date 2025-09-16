// middleware/validation.ts
import { Request, Response, NextFunction } from 'express';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateResumeInput = (req: Request, res: Response, next: NextFunction) => {
  const { resumeText, filename } = req.body;
  const errors: ValidationError[] = [];

  // Check if at least one input method is provided
  if (!resumeText && !filename) {
    errors.push({
      field: 'input',
      message: 'Either resume text or filename must be provided'
    });
  }

  // Validate resume text if provided
  if (resumeText) {
    if (typeof resumeText !== 'string') {
      errors.push({
        field: 'resumeText',
        message: 'Resume text must be a string'
      });
    } else if (resumeText.trim().length < 50) {
      errors.push({
        field: 'resumeText',
        message: 'Resume text must be at least 50 characters long'
      });
    } else if (resumeText.length > 50000) {
      errors.push({
        field: 'resumeText',
        message: 'Resume text is too long (max 50,000 characters)'
      });
    }
  }

  // Validate filename if provided
  if (filename) {
    if (typeof filename !== 'string') {
      errors.push({
        field: 'filename',
        message: 'Filename must be a string'
      });
    } else {
      const allowedExtensions = ['.pdf', '.docx', '.doc', '.txt'];
      const fileExtension = filename.toLowerCase().substring(filename.lastIndexOf('.'));
      
      if (!allowedExtensions.includes(fileExtension)) {
        errors.push({
          field: 'filename',
          message: `File type not supported. Allowed types: ${allowedExtensions.join(', ')}`
        });
      }
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

export const validateCareerPath = (req: Request, res: Response, next: NextFunction) => {
  const { skills, experience, interests } = req.body;
  const errors: ValidationError[] = [];

  // Validate skills
  if (!skills) {
    errors.push({
      field: 'skills',
      message: 'Skills array is required'
    });
  } else if (!Array.isArray(skills)) {
    errors.push({
      field: 'skills',
      message: 'Skills must be an array'
    });
  } else if (skills.length === 0) {
    errors.push({
      field: 'skills',
      message: 'At least one skill must be provided'
    });
  } else if (skills.some(skill => typeof skill !== 'string' || skill.trim().length === 0)) {
    errors.push({
      field: 'skills',
      message: 'All skills must be non-empty strings'
    });
  }

  // Validate experience
  if (experience !== undefined) {
    const validExperienceLevels = ['entry-level', 'junior', 'mid-level', 'senior', 'executive'];
    if (!validExperienceLevels.includes(experience.toLowerCase())) {
      errors.push({
        field: 'experience',
        message: `Experience must be one of: ${validExperienceLevels.join(', ')}`
      });
    }
  }

  // Validate interests
  if (interests !== undefined) {
    if (!Array.isArray(interests)) {
      errors.push({
        field: 'interests',
        message: 'Interests must be an array'
      });
    } else if (interests.some(interest => typeof interest !== 'string' || interest.trim().length === 0)) {
      errors.push({
        field: 'interests',
        message: 'All interests must be non-empty strings'
      });
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

export const validateLearningSprintRequest = (req: Request, res: Response, next: NextFunction) => {
  const { skills, skillGaps, learningStyle, timeframe, goals } = req.body;
  const errors: ValidationError[] = [];

  // Validate skills
  if (!skills || !Array.isArray(skills)) {
    errors.push({
      field: 'skills',
      message: 'Skills array is required'
    });
  }

  // Validate skillGaps
  if (!skillGaps || !Array.isArray(skillGaps)) {
    errors.push({
      field: 'skillGaps',
      message: 'Skill gaps array is required'
    });
  } else {
    skillGaps.forEach((gap, index) => {
      if (!gap.skill || typeof gap.skill !== 'string') {
        errors.push({
          field: `skillGaps[${index}].skill`,
          message: 'Each skill gap must have a skill name'
        });
      }
      if (gap.currentLevel !== undefined && (typeof gap.currentLevel !== 'number' || gap.currentLevel < 0 || gap.currentLevel > 100)) {
        errors.push({
          field: `skillGaps[${index}].currentLevel`,
          message: 'Current level must be a number between 0 and 100'
        });
      }
    });
  }

  // Validate learningStyle
  if (learningStyle && typeof learningStyle === 'object') {
    const validStyles = ['visual', 'auditory', 'kinesthetic', 'reading'];
    if (learningStyle.primary && !validStyles.includes(learningStyle.primary)) {
      errors.push({
        field: 'learningStyle.primary',
        message: `Primary learning style must be one of: ${validStyles.join(', ')}`
      });
    }
  }

  // Validate timeframe
  if (timeframe) {
    const validTimeframes = ['1week', '2weeks', '4weeks', '8weeks', '12weeks'];
    if (!validTimeframes.includes(timeframe)) {
      errors.push({
        field: 'timeframe',
        message: `Timeframe must be one of: ${validTimeframes.join(', ')}`
      });
    }
  }

  // Validate goals
  if (goals !== undefined && !Array.isArray(goals)) {
    errors.push({
      field: 'goals',
      message: 'Goals must be an array'
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

export const validateProgressUpdate = (req: Request, res: Response, next: NextFunction) => {
  const { sprintId } = req.params;
  const { topicId, progress, completedAt } = req.body;
  const errors: ValidationError[] = [];

  // Validate sprintId
  if (!sprintId || typeof sprintId !== 'string' || sprintId.trim().length === 0) {
    errors.push({
      field: 'sprintId',
      message: 'Valid sprint ID is required'
    });
  }

  // Validate topicId
  if (!topicId || typeof topicId !== 'string' || topicId.trim().length === 0) {
    errors.push({
      field: 'topicId',
      message: 'Valid topic ID is required'
    });
  }

  // Validate progress
  if (progress === undefined || progress === null) {
    errors.push({
      field: 'progress',
      message: 'Progress value is required'
    });
  } else if (typeof progress !== 'number' || progress < 0 || progress > 100) {
    errors.push({
      field: 'progress',
      message: 'Progress must be a number between 0 and 100'
    });
  }

  // Validate completedAt if provided
  if (completedAt !== undefined && completedAt !== null) {
    const date = new Date(completedAt);
    if (isNaN(date.getTime())) {
      errors.push({
        field: 'completedAt',
        message: 'Completed date must be a valid date'
      });
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  next();
};

export const validateQueryParams = (allowedParams: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const queryKeys = Object.keys(req.query);
    const invalidParams = queryKeys.filter(key => !allowedParams.includes(key));

    if (invalidParams.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid query parameters',
        errors: invalidParams.map(param => ({
          field: param,
          message: `Parameter '${param}' is not allowed. Valid parameters: ${allowedParams.join(', ')}`
        }))
      });
    }

    next();
  };
};

export const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
  const sanitizeString = (str: string): string => {
    if (typeof str !== 'string') return str;
    
    return str
      .trim()
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
      .replace(/javascript:/gi, '') // Remove javascript: protocol
      .replace(/on\w+\s*=/gi, ''); // Remove event handlers
  };

  const sanitizeObject = (obj: any): any => {
    if (typeof obj === 'string') {
      return sanitizeString(obj);
    } else if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    } else if (obj && typeof obj === 'object') {
      const sanitized: any = {};
      for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = sanitizeObject(value);
      }
      return sanitized;
    }
    return obj;
  };

  req.body = sanitizeObject(req.body);
  req.query = sanitizeObject(req.query);
  req.params = sanitizeObject(req.params);

  next();
};