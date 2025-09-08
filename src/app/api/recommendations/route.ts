import { NextRequest, NextResponse } from 'next/server'
import { generateRecommendations } from '@/lib/openai'
import { recommendationService } from '@/lib/supabase'
import { StylePreferences } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, stylePreferences, count = 5 } = body

    // Validate required fields
    if (!userId || !stylePreferences) {
      return NextResponse.json(
        { error: 'Missing required fields: userId and stylePreferences' },
        { status: 400 }
      )
    }

    // Validate style preferences structure
    if (!stylePreferences.brands || !Array.isArray(stylePreferences.brands)) {
      return NextResponse.json(
        { error: 'Invalid stylePreferences: brands must be an array' },
        { status: 400 }
      )
    }

    // Generate recommendations using OpenAI
    const recommendations = await generateRecommendations(
      userId,
      stylePreferences as StylePreferences,
      count
    )

    // Save recommendations to database
    await recommendationService.createRecommendations(recommendations)

    return NextResponse.json({
      success: true,
      recommendations,
      count: recommendations.length,
    })
  } catch (error) {
    console.error('Error generating recommendations:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to generate recommendations',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const limit = parseInt(searchParams.get('limit') || '20')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: userId' },
        { status: 400 }
      )
    }

    // Get user's recommendations from database
    const recommendations = await recommendationService.getRecommendationsByUserId(userId, limit)

    return NextResponse.json({
      success: true,
      recommendations,
      count: recommendations.length,
    })
  } catch (error) {
    console.error('Error fetching recommendations:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch recommendations',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
