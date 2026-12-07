/**
 * Page section. All sections sit on the same continuous dark canvas
 * (set on <body>) so there are no visible breaks between them.
 */
export default function Section({ id, className = '', containerClassName = '', children, ...props }) {
  delete props.tone
  return (
    <section id={id} className={`relative py-20 sm:py-24 lg:py-32 ${className}`} {...props}>
      <div className={`container-x relative ${containerClassName}`}>{children}</div>
    </section>
  )
}
