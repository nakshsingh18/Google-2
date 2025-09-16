// routes/skillRoutes.ts
import express from 'express';
import { SkillAnalyzer } from '../services/skillAnalyzer';
import { ResumeParser } from '../services/resumeParser';
import { validateResumeInput } from '../middleware/validation';

const router = express.Router();
const skillAnalyzer = new SkillAnalyzer();
const resumeParser = new ResumeParser();

// Analyze resume text
router.post('/analyze', validateResumeInput, async (req, res) => {
  try {
    const { resumeText, filename } = req.body;
    
    // Parse resume content
    let parsedContent = resumeText;
    if (filename) {
      // If filename provided, parse the uploaded file
      parsedContent = await resumeParser.parseFile(filename);
    }
    
    // Analyze skills
    const analysis = await skillAnalyzer.analyzeSkills(parsedContent);
    
    res.json({
      success: true,
      data: {
        technicalSkills: analysis.technicalSkills,
        softSkills: analysis.softSkills,
        learningStyle: analysis.learningStyle,
        experienceLevel: analysis.experienceLevel,
        skillGaps: analysis.skillGaps,
        recommendations: analysis.recommendations
      }
    });
  } catch (error) {
    console.error('Skill analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze skills'
    });
  }
});

// Get skill recommendations
router.get('/recommendations/:skillLevel', async (req, res) => {
  try {
    const { skillLevel } = req.params;
    const { domain } = req.query;
    
    const recommendations = await skillAnalyzer.getRecommendations(
      skillLevel as 'beginner' | 'intermediate' | 'advanced',
      domain as string
    );
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get recommendations'
    });
  }
});

// Get skill trends
router.get('/trends', async (req, res) => {
  try {
    const { category, timeframe = '6months' } = req.query;
    
    const trends = await skillAnalyzer.getSkillTrends(
      category as string,
      timeframe as string
    );
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Trends error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get skill trends'
    });
  }
});

export default router;