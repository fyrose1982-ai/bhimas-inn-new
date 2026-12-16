interface Props {
  id: string
  eyebrow: string
  title: string
  intro?: string
}

export default function SectionHeading({ id, eyebrow, title, intro }: Props) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro ? <p className="lead">{intro}</p> : null}
    </div>
  )
}
