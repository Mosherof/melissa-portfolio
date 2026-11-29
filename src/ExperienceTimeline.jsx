export default function ExperienceTimeline({ entries, color }) {
  return (
    <div className="timeline">
      {entries.map((entry) => (
        <article className="timeline-item" key={`${entry.company}-${entry.role}-${entry.period}`}>

          {color === "timeline-marker" && (
             <div className="timeline-marker">
            {entry.period}
            </div>
          )}
          {color !== "timeline-marker" && (
             <div className="timeline-marker timeline-marker-research">
            {entry.period}
            </div>
          )}
       
          <div className="timeline-card">
            <h3>{entry.role}</h3>
            <p className="timeline-company">{entry.company}</p>
            <p className="timeline-location">{entry.location}</p>
            {entry.summary ? <p className="timeline-summary">{entry.summary}</p> : null}
            {entry.highlights?.length > 0 ? (
              <ul className="timeline-highlights">
                {entry.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  )
}
