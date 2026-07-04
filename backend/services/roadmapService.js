const Roadmap = require('../models/Roadmap');
const { callAI } = require('../utils/ai');

const generateRoadmap = async (userId, { targetRole, currentSkills, experienceLevel, timelineWeeks }) => {
  if (!targetRole || !timelineWeeks) {
    throw new Error('Target role and timeline are required');
  }

  const systemPrompt = `You are an expert career coach and technical mentor. Generate a learning roadmap and return ONLY valid JSON:
{
  "title": "roadmap title",
  "totalWeeks": number,
  "weeks": [
    {
      "weekNumber": 1,
      "theme": "week theme",
      "topics": ["topic1", "topic2"],
      "resources": [{"title": "resource name", "url": "https://example.com", "type": "video/article/practice"}],
      "goals": ["goal1", "goal2"],
      "estimatedHours": number
    }
  ],
  "milestones": ["milestone1", "milestone2"],
  "tips": ["tip1", "tip2"]
}
Do not include any text outside the JSON object.`;

  const userPrompt = `Target Role: ${targetRole}
Current Skills: ${(currentSkills || []).join(', ') || 'None specified'}
Experience Level: ${experienceLevel || 'Fresher'}
Timeline: ${timelineWeeks} weeks

Generate a detailed week-by-week learning roadmap.`;

  let roadmap;
  try {
    roadmap = await callAI(systemPrompt, userPrompt);
  } catch {
    roadmap = generateFallbackRoadmap(targetRole, currentSkills, timelineWeeks);
  }

  const cleanRoadmap = JSON.parse(JSON.stringify(roadmap));

  try {
    await Roadmap.create({
      userId,
      targetRole,
      currentSkills: currentSkills || [],
      experienceLevel: experienceLevel || 'Fresher',
      timelineWeeks,
      roadmap: cleanRoadmap,
    });
  } catch (saveErr) {
    console.error('Roadmap save error:', saveErr.message);
  }

  return cleanRoadmap;
};

const generateFallbackRoadmap = (targetRole, currentSkills, weeks) => {
  const weekTemplates = [
    { theme: 'Fundamentals Review', topics: ['Core concepts', 'Language basics', 'Development environment setup'] },
    { theme: 'Data Structures', topics: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues'] },
    { theme: 'Algorithms', topics: ['Sorting', 'Searching', 'Two Pointers', 'Sliding Window'] },
    { theme: 'Advanced DSA', topics: ['Trees', 'Graphs', 'Dynamic Programming'] },
    { theme: 'System Design Basics', topics: ['Scalability', 'Databases', 'Caching', 'Load Balancing'] },
    { theme: 'Project Building', topics: ['Full-stack project', 'API design', 'Database modeling'] },
    { theme: 'Interview Prep', topics: ['Mock interviews', 'Behavioral questions', 'Resume review'] },
    { theme: 'Advanced Topics', topics: ['Microservices', 'Cloud deployment', 'Performance optimization'] },
  ];

  const roadmapWeeks = [];
  for (let i = 0; i < weeks; i++) {
    const template = weekTemplates[i % weekTemplates.length];
    roadmapWeeks.push({
      weekNumber: i + 1,
      theme: template.theme,
      topics: template.topics,
      resources: [
        { title: 'LeetCode Practice', url: 'https://leetcode.com', type: 'practice' },
        { title: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap', type: 'article' },
        { title: 'freeCodeCamp', url: 'https://freecodecamp.org', type: 'video' },
      ],
      goals: [`Complete ${template.topics.length} topics`, 'Solve 5-10 practice problems'],
      estimatedHours: 15 + (i % 3) * 5,
    });
  }

  return {
    title: `${targetRole} Preparation Roadmap`,
    totalWeeks: weeks,
    weeks: roadmapWeeks,
    milestones: [
      'Complete 50+ DSA problems',
      'Build 2 portfolio projects',
      'Complete 5 mock interviews',
      'Finalize resume and LinkedIn profile',
    ],
    tips: [
      'Practice coding daily, even if just for 30 minutes',
      'Focus on understanding patterns, not memorizing solutions',
      'Participate in mock interviews weekly',
      'Build projects that demonstrate real-world skills',
    ],
  };
};

module.exports = { generateRoadmap };
