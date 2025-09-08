import { NextRequest, NextResponse } from 'next/server'
import { userService } from '@/lib/supabase'
import { User, StylePreferences } from '@/types'
import { validateStylePreferences } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, stylePreferences } = body

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required field: userId' },
        { status: 400 }
      )
    }

    if (!stylePreferences) {
      return NextResponse.json(
        { error: 'Missing required field: stylePreferences' },
        { status: 400 }
      )
    }

    // Validate style preferences
    const validation = validateStylePreferences(stylePreferences)
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Invalid style preferences', details: validation.errors },
        { status: 400 }
      )
    }

    // Create user object
    const user: User = {
      userId,
      stylePreferences: stylePreferences as StylePreferences,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Save user to database (upsert to handle existing users)
    const savedUser = await userService.upsertUser(user)

    return NextResponse.json({
      success: true,
      user: savedUser,
    })
  } catch (error) {
    console.error('Error creating/updating user:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to create/update user',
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

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: userId' },
        { status: 400 }
      )
    }

    // Get user from database
    const user = await userService.getUserById(userId)

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      user,
    })
  } catch (error) {
    console.error('Error fetching user:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, stylePreferences } = body

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required field: userId' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await userService.getUserById(userId)
    if (!existingUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Validate style preferences if provided
    if (stylePreferences) {
      const validation = validateStylePreferences(stylePreferences)
      if (!validation.isValid) {
        return NextResponse.json(
          { error: 'Invalid style preferences', details: validation.errors },
          { status: 400 }
        )
      }
    }

    // Update user
    const updates: Partial<User> = {}
    if (stylePreferences) {
      updates.stylePreferences = stylePreferences as StylePreferences
    }

    const updatedUser = await userService.updateUser(userId, updates)

    return NextResponse.json({
      success: true,
      user: updatedUser,
    })
  } catch (error) {
    console.error('Error updating user:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to update user',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
