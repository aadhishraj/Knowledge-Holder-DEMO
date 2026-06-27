import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Waitlist from '@/models/Waitlist'

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const { email, source } = await req.json()

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 })
    }

    const existing = await Waitlist.findOne({ email })
    if (existing) {
      return NextResponse.json({ success: false, error: "You're already on the waitlist!" }, { status: 409 })
    }

    await Waitlist.create({ email, source: source ?? 'landing-page' })
    const count = await Waitlist.countDocuments()

    return NextResponse.json({
      success: true,
      message: "You're on the list! We'll notify you at launch.",
      position: count,
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    await connectDB()
    const count = await Waitlist.countDocuments()
    return NextResponse.json({ success: true, count })
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 })
  }
}
