import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET user credits
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('credits')
      .eq('user_id', params.id)
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ credits: data?.credits || 0 });
  } catch (error) {
    console.error('Error fetching credits:', error);
    return NextResponse.json(
      { error: 'Failed to fetch credits' },
      { status: 500 }
    );
  }
}

// POST add credits
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { credits } = await request.json();

    if (typeof credits !== 'number' || credits <= 0) {
      return NextResponse.json(
        { error: 'Invalid credits amount' },
        { status: 400 }
      );
    }

    // Get current credits
    const { data: currentData, error: fetchError } = await supabase
      .from('users')
      .select('credits')
      .eq('user_id', params.id)
      .single();

    if (fetchError) {
      throw fetchError;
    }

    const newCredits = (currentData?.credits || 0) + credits;

    // Update credits
    const { data, error } = await supabase
      .from('users')
      .update({ credits: newCredits, updated_at: new Date().toISOString() })
      .eq('user_id', params.id)
      .select('credits')
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ credits: data.credits });
  } catch (error) {
    console.error('Error adding credits:', error);
    return NextResponse.json(
      { error: 'Failed to add credits' },
      { status: 500 }
    );
  }
}

// PUT update credits (for using credits)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { credits } = await request.json();

    if (typeof credits !== 'number' || credits < 0) {
      return NextResponse.json(
        { error: 'Invalid credits amount' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('users')
      .update({ credits, updated_at: new Date().toISOString() })
      .eq('user_id', params.id)
      .select('credits')
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({ credits: data.credits });
  } catch (error) {
    console.error('Error updating credits:', error);
    return NextResponse.json(
      { error: 'Failed to update credits' },
      { status: 500 }
    );
  }
}
