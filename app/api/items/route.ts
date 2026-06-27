import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Item from '@/models/Item'
import { IItem } from '@/lib/types'

// Seed data for first run
const SEED_ITEMS: Omit<IItem, '_id'>[] = [
  { title: 'CSS Grid vs Flexbox: A Complete Guide', type: 'article', url: 'https://example.com', tags: ['#dev', '#css'], status: 'saved', collection: 'Learning' },
  { title: 'Building a SaaS with Next.js 14', type: 'youtube', url: 'https://youtube.com', tags: ['#nextjs', '#dev'], status: 'saved', collection: 'Learning' },
  { title: 'Keychron Q1 Pro Keyboard', type: 'product', url: 'https://keychron.com', tags: ['#buy', '#peripherals'], status: 'want_to_buy', collection: 'Wishlist' },
  { title: 'App architecture ideas for v2 launch', type: 'note', tags: ['#ideas'], status: 'saved', collection: 'Ideas' },
  { title: 'TypeScript Best Practices 2025', type: 'article', url: 'https://example.com', tags: ['#ts', '#dev'], status: 'saved', collection: 'Learning' },
  { title: 'Sony WH-1000XM6 Headphones', type: 'product', url: 'https://sony.com', tags: ['#audio', '#buy'], status: 'comparing', collection: 'Wishlist' },
]

export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type')
    const collection = searchParams.get('collection')
    const tag = searchParams.get('tag')

    // Build query
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = {}
    if (type) query.type = type
    if (collection) query.collection = collection
    if (tag) query.tags = { $in: [tag] }

    let items = await Item.find(query).sort({ createdAt: -1 }).lean()

    // Seed if empty
    if (items.length === 0) {
      await Item.insertMany(SEED_ITEMS)
      items = await Item.find(query).sort({ createdAt: -1 }).lean()
    }

    return NextResponse.json({ success: true, data: items })
  } catch (error) {
    console.error('[GET /api/items]', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch items' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const body: Partial<IItem> = await req.json()

    const { title, type } = body
    if (!title || !type) {
      return NextResponse.json({ success: false, error: 'title and type are required' }, { status: 400 })
    }

    const item = await Item.create(body)
    return NextResponse.json({ success: true, data: item }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/items]', error)
    return NextResponse.json({ success: false, error: 'Failed to create item' }, { status: 500 })
  }
}
