import { useEffect } from 'react'
import { dissentInvestigations } from './dissentInvestigations.js'

export default function SanctuaryInvestigation() {
  useEffect(() => {
    const investigation = dissentInvestigations.find(
      ({ id }) => window.location.hash === `#${id}`,
    )
    if (investigation) {
      document.getElementById(investigation.id)?.scrollIntoView()
    }
  }, [])
  return (
    <>
      {dissentInvestigations.map((investigation) => (
        <section
          className="sanctuary-investigation"
          id={investigation.id}
          aria-labelledby={investigation.titleId}
          key={investigation.id}
        >
          <h2 id={investigation.titleId}>{investigation.title}</h2>
          <p className="sanctuary-intro">{investigation.intro}</p>
          {investigation.directive && <p>{investigation.directive}</p>}
          <div className="sanctuary-records">
            {investigation.records.map((record) => (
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
          <p className="sanctuary-outro">{investigation.outro}</p>
        </section>
      ))}
    </>
  )
}
