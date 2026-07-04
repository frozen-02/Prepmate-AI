const axios = require('axios');

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'openrouter/auto';

const extractJSON = (text) => {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON found in AI response: ' + text.substring(0, 200));
  }
  try {
    return JSON.parse(jsonMatch[0]);
  } catch (e) {
    throw new Error('JSON parse failed: ' + jsonMatch[0].substring(0, 200));
  }
};

const callAI = async (systemPrompt, userPrompt) => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  
  console.log('🤖 Calling OpenRouter API...');
  console.log('📍 Model:', MODEL);
  console.log('🔑 API Key exists:', !!apiKey);

  if (!apiKey || apiKey === 'your_openrouter_key') {
    throw new Error('OpenRouter API key not configured');
  }

  try {
    const response = await axios.post(
      OPENROUTER_URL,
      {
        model: MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 2000,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://prepmate-ai.com',
          'X-Title': 'PrepMate AI',
        },
        timeout: 60000,
      }
    );

    console.log('✅ OpenRouter response status:', response.status);
    console.log('📦 Response data:', JSON.stringify(response.data).substring(0, 300));

    const content = response.data.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Empty AI response: ' + JSON.stringify(response.data));
    }

    console.log('💬 AI content:', content.substring(0, 200));
    return extractJSON(content);

  } catch (error) {
    if (error.response) {
      console.error('❌ OpenRouter API Error:', error.response.status, JSON.stringify(error.response.data));
      throw new Error('OpenRouter API Error: ' + JSON.stringify(error.response.data));
    }
    console.error('❌ Network/Other Error:', error.message);
    throw error;
  }
};

module.exports = { callAI, extractJSON };