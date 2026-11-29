import './App.css'

export default function ProjectsDetailsCard({title, link, summary, background, challenge, solution, results}) {
  return (
    <div className="project-detail-card">
      <h1>{title}</h1>
      {/* <p>{summary}</p>
      <h2>Background</h2>
      <p>{background}</p>
      <h2>Chanllege</h2>
      <p>{challenge}</p>
      <h2>Solution</h2>
      <p>{solution}</p>
      <h2>Results</h2>
      <p>{results}</p> */}
      <h2>Presentation Materials</h2>
      <iframe
        src={link}
        width="60%"
        height="700rem"
        // title="Resume"
      />
    </div>
  )
}