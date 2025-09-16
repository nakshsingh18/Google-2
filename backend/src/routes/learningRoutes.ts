import express from 'express';
import { LearningPathGenerator } from '../services/learningPathGenerator';

const router = express.Router();
const learningPathGenerator = new LearningPathGenerator();

// Generate adaptive learning sprint
router.post('/sprint/generate', async (req, res) => {
  try {
    const { skills, skillGaps, learningStyle, timeframe, goals } = req.body;
    
    const sprint = await learningPathGenerator.generateSprint({
      currentSkills: skills,
      skillGaps,
      learningStyle,
      timeframe: timeframe || '4weeks',
      goals
    });
    
    res.json({
      success: true,
      data: sprint
    });
  } catch (error) {
    console.error('Sprint generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate learning sprint'
    });
  }
});

// Get learning resources
router.get('/resources', async (req, res) => {
  try {
    const { skill, difficulty, type } = req.query;
    
    const resources = await learningPathGenerator.getResources(
      skill as string,
      difficulty as 'beginner' | 'intermediate' | 'advanced',
      type as string
    );
    
    res.json({
      success: true,
      data: resources
    });
  } catch (error) {
    console.error('Resources error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get learning resources'
    });
  }
});

// Track learning progress
router.post('/progress/:sprintId', async (req, res) => {
  try {
    const { sprintId } = req.params;
    const { topicId, progress, completedAt } = req.body;
    
    const updatedProgress = await learningPathGenerator.updateProgress(
      sprintId,
      topicId,
      progress,
      completedAt
    );
    
    res.json({
      success: true,
      data: updatedProgress
    });
  } catch (error) {
    console.error('Progress update error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update progress'
    });
  }
});

// Get project templates
router.get('/projects/:skillLevel', async (req, res) => {
  try {
    const { skillLevel } = req.params;
    const { technology, domain } = req.query;
    
    const projects = await learningPathGenerator.getProjectTemplates(
      skillLevel as 'beginner' | 'intermediate' | 'advanced',
      technology as string,
      domain as string
    );
    
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.error('Projects error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project templates'
    });
  }
});

export default router;