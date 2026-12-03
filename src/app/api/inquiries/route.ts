import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'

export const dynamic = 'force-dynamic'

const inquirySchema = z.object({
  workId: z.string().min(1),
  workTitle: z.string().min(1),
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  message: z.string().max(2000).optional().or(z.literal('')),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = inquirySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please provide a valid name and email address.' },
        { status: 400 },
      )
    }

    const { workId, workTitle, name, email, message } = parsed.data

    const inquiry = await db.inquiry.create({
      data: { workId, workTitle, name, email, message: message || null },
    })

    return NextResponse.json({ ok: true, inquiryId: inquiry.id }, { status: 201 })
  } catch (error) {
    console.error('[api/inquiries] error', error)
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 })
  }
}
