/**
 * Page section. All sections sit on the same continuous dark canvas
 * (set on <body>) so there are no visible breaks between them.
 */
export default function Section({ id, className = '', containerClassName = '', children, ...props }) {
  delete props.tone
  return (
    <section id={id} className={`relative py-14 sm:py-16 lg:py-20 ${className}`} {...props}>
      <div className={`container-x relative ${containerClassName}`}>{children}</div>
    </section>
  )
}
