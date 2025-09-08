import { NextRequest, NextResponse } from 'next/server'
import { transactionService } from '@/lib/supabase'
import { PaymentTransaction } from '@/types'
import { generateId } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, amount, recommendationCount } = body

    // Validate required fields
    if (!userId || !amount || !recommendationCount) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, amount, recommendationCount' },
        { status: 400 }
      )
    }

    // Validate amount
    if (typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount: must be a positive number' },
        { status: 400 }
      )
    }

    // Validate recommendation count
    if (typeof recommendationCount !== 'number' || recommendationCount <= 0) {
      return NextResponse.json(
        { error: 'Invalid recommendationCount: must be a positive number' },
        { status: 400 }
      )
    }

    // Create transaction record
    const transaction: PaymentTransaction = {
      transactionId: generateId('tx'),
      userId,
      amount,
      currency: 'USD',
      status: 'pending',
      timestamp: new Date().toISOString(),
      recommendationCount,
    }

    // Save transaction to database
    const savedTransaction = await transactionService.createTransaction(transaction)

    // In a real implementation, you would integrate with a payment processor here
    // For this demo, we'll simulate payment processing
    
    // Simulate payment processing delay
    setTimeout(async () => {
      try {
        // Simulate successful payment (90% success rate)
        const isSuccessful = Math.random() > 0.1
        
        if (isSuccessful) {
          await transactionService.updateTransactionStatus(transaction.transactionId, 'completed')
        } else {
          await transactionService.updateTransactionStatus(transaction.transactionId, 'failed')
        }
      } catch (error) {
        console.error('Error updating transaction status:', error)
      }
    }, 2000)

    return NextResponse.json({
      success: true,
      transaction: savedTransaction,
      message: 'Payment initiated successfully',
    })
  } catch (error) {
    console.error('Error processing payment:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to process payment',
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
    const transactionId = searchParams.get('transactionId')

    if (transactionId) {
      // Get specific transaction by ID
      // Note: In a real app, you'd verify the user owns this transaction
      const transaction = await transactionService.getTransactionsByUserId(userId || '')
      const specificTransaction = transaction.find(t => t.transactionId === transactionId)
      
      if (!specificTransaction) {
        return NextResponse.json(
          { error: 'Transaction not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        transaction: specificTransaction,
      })
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing required parameter: userId or transactionId' },
        { status: 400 }
      )
    }

    // Get all transactions for user
    const transactions = await transactionService.getTransactionsByUserId(userId)

    return NextResponse.json({
      success: true,
      transactions,
      count: transactions.length,
    })
  } catch (error) {
    console.error('Error fetching transactions:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch transactions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

// Webhook endpoint for payment processor callbacks
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { transactionId, status } = body

    // Validate required fields
    if (!transactionId || !status) {
      return NextResponse.json(
        { error: 'Missing required fields: transactionId, status' },
        { status: 400 }
      )
    }

    // Validate status
    const validStatuses = ['pending', 'completed', 'failed']
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status: must be one of pending, completed, failed' },
        { status: 400 }
      )
    }

    // Update transaction status
    const updatedTransaction = await transactionService.updateTransactionStatus(
      transactionId,
      status as PaymentTransaction['status']
    )

    return NextResponse.json({
      success: true,
      transaction: updatedTransaction,
      message: 'Transaction status updated successfully',
    })
  } catch (error) {
    console.error('Error updating transaction status:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to update transaction status',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
