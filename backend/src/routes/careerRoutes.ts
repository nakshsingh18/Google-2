// routes/careerRoutes.ts
import express from 'express';
import { CareerAnalyzer } from '../services/careerAnalyzer';

const router = express.Router();
const careerAnalyzer = new CareerAnalyzer();

// Get future career landscape
router.get('/futurescape/:field', async (req, res) => {
  try {
    const { field } = req.params;
    const { timeframe = '5years' } = req.query;
    
    const landscape = await careerAnalyzer.getFutureLandscape(field, timeframe as string);
    
    res.json({
      success: true,
      data: landscape
    });
  } catch (error) {
    console.error('FutureScape error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get career landscape'
    });
  }
});

// Get career paths based on skills
router.post('/paths', async (req, res) => {
  try {
    const { skills, experience, interests } = req.body;
    
    const paths = await careerAnalyzer.getCareerPaths({
      skills,
      experience,
      interests
    });
    
    res.json({
      success: true,
      data: paths
    });
  } catch (error) {
    console.error('Career paths error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get career paths'
    });
  }
});

// Get salary insights
router.get('/salary/:role', async (req, res) => {
  try {
    const { role } = req.params;
    const { location, experience } = req.query;
    
    const salaryData = await careerAnalyzer.getSalaryInsights(
      role,
      location as string,
      experience as string
    );
    
    res.json({
      success: true,
      data: salaryData
    });
  } catch (error) {
    console.error('Salary insights error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get salary insights'
    });
  }
});

// Get emerging roles
router.get('/emerging-roles', async (req, res) => {
  try {
    const { industry, skillset } = req.query;

    // Normalize skillset into a string[]
    const normalizedSkillset = Array.isArray(skillset)
      ? skillset.map(String) // cast each to string
      : skillset
      ? [String(skillset)]   // wrap single string
      : [];

    const emergingRoles = await careerAnalyzer.getEmergingRoles(
      industry as string,
      normalizedSkillset
    );

    res.json({
      success: true,
      data: emergingRoles
    });
  } catch (error) {
    console.error('Emerging roles error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get emerging roles'
    });
  }
});


export default router;