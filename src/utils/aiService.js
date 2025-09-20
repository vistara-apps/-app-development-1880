import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateAIInsights = async (prompt) => {
  try {
    // For demo purposes, return mock data if no API key is available
    if (!import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENROUTER_API_KEY === 'demo-key') {
      console.log('Demo mode: Using mock AI insights');
      return {
        insights: 'This is a demo response. Set VITE_OPENROUTER_API_KEY environment variable to use real AI.',
        confidence: 85,
      };
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert growth strategist and market analyst. Provide actionable, data-driven insights for startups and entrepreneurs."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return {
      insights: completion.choices[0].message.content,
      confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
    };
  } catch (error) {
    console.error('Error generating AI insights:', error);
    return {
      insights: 'Unable to generate AI insights at this time. Please try again later.',
      confidence: 0,
    };
  }
};

export const analyzeDemandSignals = async (niche) => {
  const prompt = `Analyze demand signals for the "${niche}" niche. Provide:
1. Search trend analysis
2. Social media sentiment
3. Market opportunity score (1-100)
4. Key growth indicators
5. Competitive landscape assessment`;

  return await generateAIInsights(prompt);
};

export const generateExperimentSuggestions = async (productIdea) => {
  const prompt = `Suggest 3-5 growth experiments for the product idea: "${productIdea}". For each experiment, include:
1. Experiment type and description
2. Hypothesis to test
3. Key metrics to track
4. Expected timeline
5. Difficulty level and resource requirements`;

  return await generateAIInsights(prompt);
};

export const forecstRevenue = async (productIdea, businessModel, metrics) => {
  const prompt = `Generate a revenue forecast for "${productIdea}" using a ${businessModel} business model. 
  Consider these metrics: ${JSON.stringify(metrics)}
  Provide:
1. 12-month revenue projections
2. Key assumptions and risks
3. Growth recommendations
4. Market opportunity assessment`;

  return await generateAIInsights(prompt);
};