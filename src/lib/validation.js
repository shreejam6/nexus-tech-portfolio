const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Rule builders. Each returns an error message string, or '' when valid. */
export const rules = {
  required: (label) => (v) => (String(v ?? '').trim() ? '' : `${label} is required.`),
  email: () => (v) => (!v || EMAIL_RE.test(String(v).trim()) ? '' : 'Enter a valid email address.'),
  phone: () => (v) => {
    if (!v) return ''
    const digits = String(v).replace(/\D/g, '')
    if (!/^[+\d\s().-]+$/.test(String(v).trim())) return 'Use digits, spaces, +, - or brackets only.'
    return digits.length >= 7 && digits.length <= 15 ? '' : 'Enter a valid phone number (7–15 digits).'
  },
  minLength: (n, label) => (v) => (!v || String(v).trim().length >= n ? '' : `${label} should be at least ${n} characters.`),
  maxLength: (n, label) => (v) => (!v || String(v).length <= n ? '' : `${label} should be under ${n} characters.`),
}

/** Run a schema `{ field: [rule, ...] }` against values. */
export function validate(schema, values) {
  const errors = {}
  for (const [field, fieldRules] of Object.entries(schema)) {
    for (const rule of fieldRules) {
      const msg = rule(values[field])
      if (msg) {
        errors[field] = msg
        break
      }
    }
  }
  return errors
}
