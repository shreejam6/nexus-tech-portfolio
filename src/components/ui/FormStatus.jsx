import { useState } from 'react'
import { AlertCircle, CheckCircle2, Copy, Mail } from 'lucide-react'

/**
 * Result panel after submit.
 * status: 'success' | 'error' | 'email'
 *  - email: no form service is connected, so the enquiry was handed to the
 *    visitor's email app (pre-filled) — they just need to press Send.
 */
export function FormResult({
  status,
  mailto,
  plainText,
  onReset,
  note,
  successText = 'Thank you — your enquiry has been received. We will get back to you shortly.',
}) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plainText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex gap-3 rounded-lg border border-emerald-300/25 bg-emerald-400/[0.08] p-5 text-emerald-100">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Enquiry sent</p>
          <p className="mt-1 text-sm">{successText}</p>
          <button type="button" onClick={onReset} className="mt-3 text-sm font-semibold underline underline-offset-4">Send another enquiry</button>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div role="alert" className="flex gap-3 rounded-lg border border-red-300/25 bg-red-400/[0.08] p-5 text-red-100">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">We could not send your enquiry</p>
          <p className="mt-1 text-sm">Please try again in a moment, or contact us directly by email.</p>
          {mailto && <a href={mailto} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4"><Mail className="h-4 w-4" />Email us instead</a>}
        </div>
      </div>
    )
  }

  // email hand-off
  return (
    <div role="status" className="rounded-lg border border-sky/30 bg-sky/[0.08] p-5 text-slate-100">
      <div className="flex gap-3">
        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden="true" />
        <div>
          <p className="font-semibold text-white">Almost done — press Send in your email app</p>
          <p className="mt-1 text-sm text-slate-300">
            We have opened your email app with your details filled in.{note ? ` ${note}` : ''} If it did not open, use the buttons below.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={mailto} className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-ink hover:bg-mist">
              <Mail className="h-4 w-4" aria-hidden="true" />Open email app
            </a>
            <button type="button" onClick={copy} className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 text-sm font-semibold text-white hover:bg-white/10">
              <Copy className="h-4 w-4" aria-hidden="true" />{copied ? 'Copied' : 'Copy details'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
