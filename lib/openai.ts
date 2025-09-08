import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateRecommendations(stylePreferences: any) {
  try {
    const prompt = `Based on these style preferences, recommend 3 eco-friendly fashion items:
    
    Preferred brands: ${stylePreferences.brands.join(', ')}
    Preferred fits: ${stylePreferences.fits.join(', ')}
    Aesthetics: ${stylePreferences.aesthetics.join(', ')}
    Colors: ${stylePreferences.colors.join(', ')}
    
    For each recommendation, provide:
    1. Brand name (choose from sustainable brands like Patagonia, Everlane, Reformation, Eileen Fisher, Veja, Kotn, Girlfriend Collective, Outerknown, Thought)
    2. Item name and description
    3. Why it matches their style
    4. Environmental impact (water saved, carbon reduction, sustainable materials)
    5. Estimated price range
    
    Format as JSON array with objects containing: brandName, itemName, description, styleMatch, ecoImpact, priceRange`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a sustainable fashion expert who helps users find eco-friendly clothing that matches their personal style.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error('No content generated');

    // Parse the JSON response
    const recommendations = JSON.parse(content);
    return recommendations;
  } catch (error) {
    console.error('Error generating recommendations:', error);
    // Fallback recommendations
    return [
      {
        brandName: 'Everlane',
        itemName: 'Organic Cotton Crew Tee',
        description: 'A classic, versatile tee made from 100% organic cotton',
        styleMatch: 'Perfect for minimalist aesthetics with neutral colors',
        ecoImpact: 'Saves 2,700L water vs conventional cotton, GOTS certified',
        priceRange: '$18-25'
      },
      {
        brandName: 'Reformation',
        itemName: 'Sustainable Midi Dress',
        description: 'Flowy midi dress made from TENCEL™ Lyocell',
        styleMatch: 'Ideal for romantic and bohemian styles',
        ecoImpact: 'Made from sustainably sourced wood, biodegradable',
        priceRange: '$128-168'
      },
      {
        brandName: 'Patagonia',
        itemName: 'Recycled Wool Sweater',
        description: 'Cozy sweater made from recycled wool fibers',
        styleMatch: 'Great for casual and outdoor aesthetics',
        ecoImpact: 'Diverts waste from landfills, reduces new wool production',
        priceRange: '$99-149'
      }
    ];
  }
}
