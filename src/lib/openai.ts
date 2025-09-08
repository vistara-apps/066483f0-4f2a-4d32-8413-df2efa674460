import OpenAI from 'openai'
import { StylePreferences, Recommendation } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Curated eco-friendly brands database
const ECO_BRANDS = [
  {
    name: 'Patagonia',
    categories: ['outdoor', 'casual', 'activewear'],
    sustainabilityScore: 95,
    description: 'Pioneer in sustainable outdoor clothing with recycled materials and fair trade practices',
  },
  {
    name: 'Eileen Fisher',
    categories: ['professional', 'minimalist', 'elegant'],
    sustainabilityScore: 90,
    description: 'Timeless designs using organic and recycled fibers with circular design principles',
  },
  {
    name: 'Reformation',
    categories: ['trendy', 'feminine', 'casual'],
    sustainabilityScore: 85,
    description: 'Fashion-forward pieces made from sustainable materials and deadstock fabrics',
  },
  {
    name: 'Everlane',
    categories: ['minimalist', 'professional', 'casual'],
    sustainabilityScore: 80,
    description: 'Transparent pricing and ethical factories with focus on quality basics',
  },
  {
    name: 'Kotn',
    categories: ['casual', 'minimalist', 'comfortable'],
    sustainabilityScore: 88,
    description: 'Egyptian cotton essentials supporting local farming communities',
  },
  {
    name: 'Girlfriend Collective',
    categories: ['activewear', 'casual', 'comfortable'],
    sustainabilityScore: 92,
    description: 'Activewear made from recycled plastic bottles and fishing nets',
  },
  {
    name: 'Thought Clothing',
    categories: ['casual', 'bohemian', 'comfortable'],
    sustainabilityScore: 87,
    description: 'Natural and sustainable fabrics with timeless, versatile designs',
  },
  {
    name: 'Outerknown',
    categories: ['casual', 'surf', 'outdoor'],
    sustainabilityScore: 89,
    description: 'Sustainable surf and lifestyle clothing with ocean-positive materials',
  },
]

// Generate style-matched recommendations using OpenAI
export async function generateRecommendations(
  userId: string,
  stylePreferences: StylePreferences,
  count: number = 5
): Promise<Recommendation[]> {
  try {
    const prompt = createRecommendationPrompt(stylePreferences, count)
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are an expert sustainable fashion stylist. Your job is to recommend eco-friendly clothing items that perfectly match the user's style preferences. Always prioritize sustainability while maintaining style alignment.

Available eco-friendly brands: ${ECO_BRANDS.map(brand => `${brand.name} (${brand.categories.join(', ')}) - ${brand.description}`).join('\n')}

Return recommendations in valid JSON format only, no additional text.`,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    // Parse the JSON response
    const parsedResponse = JSON.parse(response)
    
    // Transform to our Recommendation format
    const recommendations: Recommendation[] = parsedResponse.recommendations.map((rec: any, index: number) => ({
      recommendationId: `${userId}-${Date.now()}-${index}`,
      userId,
      brandName: rec.brandName,
      itemName: rec.itemName,
      itemUrl: rec.itemUrl || generateMockProductUrl(rec.brandName, rec.itemName),
      ecoImpactSummary: rec.ecoImpactSummary,
      timestamp: new Date().toISOString(),
      category: rec.category,
      sustainabilityScore: rec.sustainabilityScore,
      price: rec.price,
      imageUrl: generateMockImageUrl(rec.category),
    }))

    return recommendations
  } catch (error) {
    console.error('Error generating recommendations:', error)
    
    // Fallback to mock recommendations if OpenAI fails
    return generateMockRecommendations(userId, stylePreferences, count)
  }
}

function createRecommendationPrompt(preferences: StylePreferences, count: number): string {
  return `
Generate ${count} personalized eco-friendly fashion recommendations based on these style preferences:

Preferred Brands: ${preferences.brands.join(', ') || 'No specific preference'}
Preferred Fits: ${preferences.fits.join(', ') || 'Various fits'}
Aesthetic Styles: ${preferences.aesthetics.join(', ') || 'Versatile styles'}
Favorite Colors: ${preferences.colors.join(', ') || 'Various colors'}
Price Range: $${preferences.priceRange?.min || 50} - $${preferences.priceRange?.max || 200}
Categories: ${preferences.categories?.join(', ') || 'All categories'}

Please return recommendations in this exact JSON format:
{
  "recommendations": [
    {
      "brandName": "Brand Name",
      "itemName": "Specific Item Name",
      "itemUrl": "https://brand-website.com/item",
      "ecoImpactSummary": "Brief description of environmental benefits (e.g., 'Made from 100% recycled materials, saves 20 plastic bottles from landfills')",
      "category": "clothing category",
      "sustainabilityScore": 85,
      "price": 120
    }
  ]
}

Focus on matching the user's style preferences while highlighting genuine sustainability benefits. Use only the eco-friendly brands from the provided list.`
}

// Generate mock recommendations as fallback
function generateMockRecommendations(
  userId: string,
  preferences: StylePreferences,
  count: number
): Recommendation[] {
  const mockRecommendations = [
    {
      brandName: 'Patagonia',
      itemName: 'Organic Cotton Everyday T-Shirt',
      category: 'casual',
      ecoImpactSummary: 'Made from 100% organic cotton, uses 91% less water than conventional cotton',
      sustainabilityScore: 95,
      price: 45,
    },
    {
      brandName: 'Reformation',
      itemName: 'Sustainable Midi Dress',
      category: 'feminine',
      ecoImpactSummary: 'Crafted from deadstock fabric, preventing 2 yards of waste from landfills',
      sustainabilityScore: 85,
      price: 128,
    },
    {
      brandName: 'Everlane',
      itemName: 'Recycled Cashmere Sweater',
      category: 'professional',
      ecoImpactSummary: 'Made from recycled cashmere fibers, reducing environmental impact by 30%',
      sustainabilityScore: 80,
      price: 168,
    },
    {
      brandName: 'Girlfriend Collective',
      itemName: 'Recycled Leggings',
      category: 'activewear',
      ecoImpactSummary: 'Made from 25 recycled plastic bottles, keeping waste out of oceans',
      sustainabilityScore: 92,
      price: 68,
    },
    {
      brandName: 'Kotn',
      itemName: 'Egyptian Cotton Button-Down',
      category: 'minimalist',
      ecoImpactSummary: 'Supports Egyptian cotton farmers with fair wages and sustainable practices',
      sustainabilityScore: 88,
      price: 95,
    },
  ]

  return mockRecommendations.slice(0, count).map((rec, index) => ({
    recommendationId: `${userId}-${Date.now()}-${index}`,
    userId,
    brandName: rec.brandName,
    itemName: rec.itemName,
    itemUrl: generateMockProductUrl(rec.brandName, rec.itemName),
    ecoImpactSummary: rec.ecoImpactSummary,
    timestamp: new Date().toISOString(),
    category: rec.category,
    sustainabilityScore: rec.sustainabilityScore,
    price: rec.price,
    imageUrl: generateMockImageUrl(rec.category),
  }))
}

function generateMockProductUrl(brandName: string, itemName: string): string {
  const slug = itemName.toLowerCase().replace(/\s+/g, '-')
  const brandSlug = brandName.toLowerCase().replace(/\s+/g, '')
  return `https://${brandSlug}.com/products/${slug}`
}

function generateMockImageUrl(category: string): string {
  const imageMap: Record<string, string> = {
    casual: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
    professional: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop',
    activewear: 'https://images.unsplash.com/photo-1506629905607-d9b0b1a6e4b5?w=400&h=600&fit=crop',
    feminine: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop',
    minimalist: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop',
  }
  
  return imageMap[category] || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=600&fit=crop'
}
