import { useEffect } from 'react'

const records = [
  { id: 'D001-A', title: 'Isolation report', text: 'A report describing the isolation of humans and artificial intelligence.' },
  { id: 'D001-B', title: 'Community record', text: 'A hidden community exists where humans and peaceful AI coexist. Citizens maintain shared resources and support one another.' },
  { id: 'D001-C', title: 'Incomplete transmission', text: 'An incomplete transmission with no information about community relationships.' },
]

export default function SanctuaryInvestigation() {
  useEffect(() => {
    if (window.location.hash === '#d001-investigation') {
      document.getElementById('d001-investigation')?.scrollIntoView()
    }
  }, [])
  return (
    <section className="sanctuary-investigation" id="d001-investigation" aria-labelledby="d001-title">
      <h2 id="d001-title">Recovered Dissent Records</h2>
      <p className="sanctuary-intro">Investigation D-001: examine the following records. Identify evidence of human and peaceful AI coexistence and bring its record reference back to your Mission Transmission Terminal.</p>
      <div className="sanctuary-records">
        {records.map(record => (
          <article key={record.id}>
            <h3>{record.title}</h3>
            <p>{record.text}</p>
            <p className="record-reference">
              <span>Record reference</span>
              <strong className="record-id">{record.id}</strong>
            </p>
          </article>
        ))}
      </div>
      <p className="sanctuary-outro">Return to the transmission tab to submit your evidence.</p>
    </section>
  )
}
