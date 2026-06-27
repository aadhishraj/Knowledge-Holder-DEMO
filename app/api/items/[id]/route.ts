import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Item from '@/models/Item'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    const body = await req.json()
    const item = await Item.findByIdAndUpdate(params.id, body, { new: true, runValidators: true })
    if (!item) return NextResponse.json({ success: false, error: 'Item not found' }, { status: 404 })
    return NextResponse.json({ success: true, data: item })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update item' }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()
    await Item.findByIdAndDelete(params.id)
    return NextResponse.json({ success: true, message: 'Item deleted' })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete item' }, { status: 500 })
  }
}
