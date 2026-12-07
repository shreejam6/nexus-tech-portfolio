import { useCallback, useRef, useState } from 'react'
import { validate } from '../lib/validation'

/**
 * Small form-state hook: values, touched-based validation and
 * focus management for the first invalid field on submit.
 */
export function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const formRef = useRef(null)

  const onChange = useCallback(
    (e) => {
      const { name, value } = e.target
      setValues((v) => {
        const next = { ...v, [name]: value }
        if (touched[name]) setErrors((err) => ({ ...err, [name]: validate({ [name]: schema[name] ?? [] }, next)[name] }))
        return next
      })
    },
    [schema, touched],
  )

  const onBlur = useCallback(
    (e) => {
      const { name } = e.target
      setTouched((t) => ({ ...t, [name]: true }))
      setErrors((err) => ({ ...err, [name]: validate({ [name]: schema[name] ?? [] }, values)[name] }))
    },
    [schema, values],
  )

  /** Validate everything; focus first invalid field. Returns true if valid. */
  const validateAll = useCallback(() => {
    const all = validate(schema, values)
    setErrors(all)
    setTouched(Object.fromEntries(Object.keys(schema).map((k) => [k, true])))
    const first = Object.keys(schema).find((k) => all[k])
    if (first && formRef.current) formRef.current.querySelector(`[name="${first}"]`)?.focus()
    return !first
  }, [schema, values])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  const field = (name) => ({ name, value: values[name] ?? '', onChange, onBlur, error: errors[name] })

  return { values, errors, field, validateAll, reset, formRef, setValues }
}
