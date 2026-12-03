'use client'

import { useEffect, useState } from 'react'
import type { PrintWork } from '@/lib/museum-types'
import { formatDimensions, formatEdition, formatPrice } from '@/lib/museum-types'
import { MUSEUM } from '@/lib/museum-theme'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export function InquiryDialog({
  work,
  onClose,
}: {
  work: PrintWork | null
  onClose: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  useEffect(() => {
    if (!work) {
      setName('')
      setEmail('')
      setMessage('')
      setPending(false)
    }
  }, [work])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!work) return
    setPending(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workId: work.id,
          workTitle: work.title,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.error ?? 'Failed to send inquiry')
      }
      toast.success('Inquiry sent', {
        description: `Regarding “${work.title}” — the editions desk will reply to ${email.trim()}.`,
      })
      onClose()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to send inquiry')
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog open={!!work} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md gap-0 overflow-y-auto p-0">
        {work ? (
          <>
            <DialogHeader className="space-y-3 p-8 pb-0">
              <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500">
                Limited Edition Print
              </p>
              <DialogTitle className="font-display text-3xl font-light italic leading-tight">
                {work.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-stone-500">
                {work.photographer?.name}, {work.year} ·{' '}
                {formatDimensions(work.printWidthCm, work.printHeightCm)}
                {formatEdition(work) ? ` · ${formatEdition(work)}` : ''}
              </DialogDescription>
              <p className="text-lg tabular-nums text-stone-900">
                {formatPrice(work.price) ?? 'Price on request'}
              </p>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 p-8 pt-0">
              <div className="space-y-2">
                <Label htmlFor="inquiry-name" className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                  Name
                </Label>
                <Input
                  id="inquiry-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  className="h-12 rounded-none border-stone-300 bg-transparent focus-visible:ring-stone-900"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="inquiry-email" className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                  Email
                </Label>
                <Input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12 rounded-none border-stone-300 bg-transparent focus-visible:ring-stone-900"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="inquiry-message" className="text-[10px] uppercase tracking-[0.25em] text-stone-500">
                  Message <span className="normal-case tracking-normal text-stone-400">(optional)</span>
                </Label>
                <Textarea
                  id="inquiry-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Framing, shipping, availability…"
                  className="resize-none rounded-none border-stone-300 bg-transparent focus-visible:ring-stone-900"
                />
              </div>
              <button
                type="submit"
                disabled={pending}
                className="inline-flex h-12 w-full items-center justify-center gap-2 bg-stone-900 text-[11px] uppercase tracking-[0.25em] text-white transition-colors hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  'Send Inquiry'
                )}
              </button>
              <p className="text-[11px] leading-relaxed text-stone-400">
                The editions desk replies within two working days. {MUSEUM.editionsDesk}
              </p>
            </form>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
