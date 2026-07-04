const pdfParse = require('pdf-parse');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const { callAI } = require('../utils/ai');

const analyzeResume = async (userId, fileBuffer, fileName, targetRole) => {
  if (!targetRole || !targetRole.trim()) {
    throw new Error('Target role is required');
  }

  let text = '';
  try {
    const data = await pdfParse(fileBuffer);
    text = data.text;
  } catch {
    throw new Error('Failed to parse PDF file');
  }

  if (!text.trim()) {
    throw new Error('Could not extract text from PDF');
  }

  const systemPrompt = `You are an expert resume analyst and career coach. Analyze the resume and return ONLY valid JSON:
{
  "extractedSkills": ["skill1", "skill2"],
  "experienceLevel": "Fresher/Junior/Mid/Senior",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "missingSkills": ["skill1", "skill2"],
  "matchScore": number (0-100),
  "suggestions": ["suggestion1", "suggestion2"],
  "overallFeedback": "comprehensive feedback paragraph"
}
Do not include any text outside the JSON object.`;

  const userPrompt = `Target Role: ${targetRole}
Resume Text:
${text.slice(0, 8000)}

Analyze this resume for the target role. Identify skills, gaps, and provide actionable suggestions.`;

  let analysis;
  try {
    analysis = await callAI(systemPrompt, userPrompt);
  } catch {
    analysis = generateFallbackAnalysis(text, targetRole);
  }

  const result = await ResumeAnalysis.create({
    userId,
    fileName,
    targetRole,
    analysis,
  });

  return { analysis, resultId: result._id };
};

const generateFallbackAnalysis = (text, targetRole) => {
  const skills = extractSkillsFromText(text);
  const matchScore = Math.min(85, 30 + skills.length * 8);

  return {
    extractedSkills: skills.length ? skills : ['JavaScript', 'Python', 'Problem Solving'],
    experienceLevel: text.toLowerCase().includes('intern') ? 'Fresher' : 'Junior',
    strengths: ['Resume contains relevant technical keywords', 'Shows educational background'],
    weaknesses: ['Could add more quantifiable achievements', 'Missing project impact metrics'],
    missingSkills: getMissingSkills(skills, targetRole),
    matchScore,
    suggestions: [
      'Add metrics to your project descriptions (e.g., "Improved performance by 40%")',
      'Include relevant certifications for the target role',
      'Tailor your skills section to match job requirements',
      'Add a strong summary statement at the top',
    ],
    overallFeedback: `Your resume shows potential for the ${targetRole} role with a match score of ${matchScore}%. Focus on highlighting specific projects, quantifying achievements, and aligning your skills with the job requirements. Consider adding missing technical skills and improving the overall formatting for better ATS compatibility.`,
  };
};

const extractSkillsFromText = (text) => {
  const skillKeywords = [
    'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'MongoDB', 'SQL',
    'AWS', 'Docker', 'Git', 'TypeScript', 'HTML', 'CSS', 'Express', 'REST API',
    'Data Structures', 'Algorithms', 'Machine Learning', 'TensorFlow', 'Kubernetes',
    'Redis', 'GraphQL', 'Next.js', 'Vue', 'Angular', 'PostgreSQL', 'MySQL',
  ];
  const lower = text.toLowerCase();
  return skillKeywords.filter((skill) => lower.includes(skill.toLowerCase()));
};

const getMissingSkills = (found, targetRole) => {
  const roleSkills = {
    'SDE-1': ['Data Structures', 'Algorithms', 'System Design', 'Java/Python'],
    'Frontend Developer': ['React', 'TypeScript', 'CSS', 'Performance Optimization'],
    'Backend Developer': ['Node.js', 'Databases', 'REST API', 'System Design'],
    'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'System Design'],
    'Data Engineer': ['Python', 'SQL', 'ETL', 'Apache Spark'],
  };
  const required = roleSkills[targetRole] || roleSkills['SDE-1'];
  return required.filter((s) => !found.some((f) => f.toLowerCase().includes(s.toLowerCase())));
};

module.exports = { analyzeResume };
