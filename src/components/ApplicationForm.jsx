import { useRef, useState } from 'react'
import { FileText, Loader2, Send, Upload, X } from 'lucide-react'
import FormField from './ui/FormField'
import { FormResult } from './ui/FormStatus'
import { useForm } from '../hooks/useForm'
import { rules } from '../lib/validation'
import { NoFormServiceError, leadToText, submitApplication } from '../lib/leads'
import { integrations } from '../config'
import { site } from '../data/site'
import { roleInterests } from '../data/careers'

const schema = {
  fullName: [rules.required('Full name'), rules.minLength(2, 'Full name')],
  email: [rules.required('Email address'), rules.email()],
  phone: [rules.required('Phone number'), rules.phone()],
  role: [rules.required('Area of interest')],
  portfolio: [rules.maxLength(300, 'Link')],
  message: [rules.required('A short introduction'), rules.minLength(30, 'Introduction')],
}
const initial = { fullName: '', email: '', phone: '', role: '', portfolio: '', message: '' }
const labels = { fullName: 'Full name', email: 'Email', phone: 'Phone', role: 'Area of interest', portfolio: 'Portfolio / LinkedIn', message: 'Introduction' }

const ACCEPT = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const MAX_MB = 5

export default function ApplicationForm() {
  const { values, field, validateAll, reset, formRef } = useForm(initial, schema)
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [status, setStatus] = useState('idle')
  const inputRef = useRef(null)

  const pickFile = (f) => {
    if (!f) return
    if (!ACCEPT.includes(f.type) && !/\.(pdf|docx?)$/i.test(f.name)) return setFileError('Please upload a PDF or Word document.')
    if (f.size > MAX_MB * 1024 * 1024) return setFileError(`File is larger than ${MAX_MB} MB.`)
    setFileError('')
    setFile(f)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const ok = validateAll()
    if (!file) setFileError('Please attach your resume.')
    if (!ok || !file) return
    // No upload service connected yet: hand the application to the visitor's email app.
    if (!integrations.careers) {
      window.location.href = mailto
      setStatus('email')
      return
    }
    setStatus('submitting')
    try {
      await submitApplication(values, file)
      setStatus('success')
    } catch (err) {
      setStatus(err instanceof NoFormServiceError ? 'email' : 'error')
    }
  }

  const plainText = `${leadToText(values, labels)}\n\n(Please attach your resume to this email.)`
  const mailto = `mailto:${site.contact.careersEmail}?subject=${encodeURIComponent(`Application: ${values.role || 'General'} — ${values.fullName}`)}&body=${encodeURIComponent(plainText)}`

  if (status === 'success') {
    return <FormResult status="success" successText="Thank you for applying. We review every application and will be in touch if there is a suitable fit." onReset={() => { reset(); setFile(null); setStatus('idle') }} />
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Job application">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" required autoComplete="name" {...field('fullName')} />
        <FormField label="Email Address" required type="email" autoComplete="email" {...field('email')} />
        <FormField label="Phone Number" required type="tel" autoComplete="tel" {...field('phone')} />
        <FormField label="Area of Interest" required as="select" options={roleInterests} {...field('role')} />
        <FormField label="Portfolio, GitHub or LinkedIn" optional type="url" placeholder="https://" className="sm:col-span-2" {...field('portfolio')} />
        <FormField label="Tell us about yourself" required as="textarea" className="sm:col-span-2" placeholder="Your experience, what you enjoy building and why Nexus Tech interests you." {...field('message')} />

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium text-slate-200" id="resume-label">Resume <span className="text-sky" aria-hidden="true">*</span></p>
          {file ? (
            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <FileText className="h-5 w-5 text-sky" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{file.name}</p>
                <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button type="button" onClick={() => { setFile(null); if (inputRef.current) inputRef.current.value = '' }} className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Remove file">
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); pickFile(e.dataTransfer.files?.[0]) }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-8 text-center transition-colors ${dragOver ? 'border-sky bg-brand/10' : fileError ? 'border-red-400/60 bg-red-400/[0.05]' : 'border-white/15 hover:border-white/30 hover:bg-white/[0.03]'}`}
            >
              <Upload className="h-6 w-6 text-sky" aria-hidden="true" />
              <span className="mt-3 text-sm font-medium text-white">Drop your resume here or <span className="text-sky underline underline-offset-2">browse</span></span>
              <span className="mt-1 text-xs text-slate-500">PDF or Word, up to {MAX_MB} MB</span>
              <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" className="sr-only" aria-labelledby="resume-label" aria-invalid={Boolean(fileError) || undefined} onChange={(e) => pickFile(e.target.files?.[0])} />
            </label>
          )}
          {fileError && <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">{fileError}</p>}
        </div>
      </div>

      {(status === 'email' || status === 'error') && <FormResult status={status} mailto={mailto} plainText={plainText} note="Please attach your resume before sending." />}

      <div className="flex justify-end">
        <button type="submit" disabled={status === 'submitting'} className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand px-6 font-display font-semibold text-white hover:bg-brand-700 disabled:opacity-60">
          {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
        </button>
      </div>
    </form>
  )
}
