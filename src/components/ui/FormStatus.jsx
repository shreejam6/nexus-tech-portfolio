import { useState } from 'react'
import { AlertCircle, CheckCircle2, Copy, Info, Mail } from 'lucide-react'

/** Persistent notice shown above forms while no form service is connected. */
export function DemoNotice() {
  return (
    <div className="flex gap-3 rounded-lg border border-amber-300/25 bg-amber-400/[0.08] p-4 text-sm text-amber-100" role="note">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <p>
        <strong className="font-semibold">Demo mode:</strong> this form validates your details but is not yet connected to a form
        service, so submissions are <strong className="font-semibold">not sent</strong>. You can email the same details using the
        option shown after you submit.
      </p>
    </div>
  )
}

/**
 * Result panel after submit.
 * status: 'demo' | 'success' | 'error'
 */
export function FormResult({ status, mailto, plainText, onReset, successText = 'Thank you — your enquiry has been received. We will get back to you shortly.' }) {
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

  // demo
  return (
    <div role="alert" className="rounded-lg border border-amber-300/30 bg-amber-400/[0.08] p-5 text-amber-50">
      <div className="flex gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Your details look good — but nothing has been sent.</p>
          <p className="mt-1 text-sm">
            This website’s form service has not been connected yet. To reach us now, send the same details from your email app.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={mailto} className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-ink hover:bg-mist">
              <Mail className="h-4 w-4" aria-hidden="true" />Open in email app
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
