import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const [exhibitions, photographers, prints] = await Promise.all([
      db.exhibition.findMany({
        orderBy: { sortOrder: 'asc' },
        include: {
          photographer: true,
          works: { orderBy: { sortOrder: 'asc' }, include: { photographer: true } },
        },
      }),
      db.photographer.findMany({
        orderBy: { born: 'asc' },
        include: { exhibitions: { select: { slug: true, title: true, status: true } } },
      }),
      db.work.findMany({
        where: { forSale: true },
        orderBy: { price: 'desc' },
        include: { photographer: true, exhibition: { select: { slug: true, title: true } } },
      }),
    ])

    return NextResponse.json({ exhibitions, photographers, prints })
  } catch (error) {
    console.error('[api/museum] error', error)
    return NextResponse.json({ error: 'Failed to load museum data' }, { status: 500 })
  }
}
