import { schedule } from "./schedule-data";
import { course, courseDescription, originalCourseDeveloper, presentations, showPhotoCredit, showPhotos } from "./course-content";

export default function Fall2026() {
  return <main className="site-shell">
    <header className="site-header"><a href="/">Open Call</a><span>{course.term}</span></header>
    <div className="course-layout">
      <aside className="course-nav">
        <h1>{course.term}</h1>
        <p>{course.time}<br />{course.credits}<br />Instructor: <a href={course.instructor.href}>{course.instructor.name}</a><br />GA: {course.ga}</p>
        <nav aria-label={course.term}><a href="#course-description">Course Description</a><a href="#fall-2026-exhibition">Fall 2026 Exhibition</a><a href="#presentations">Presentations</a><a href="#course-schedule">Course Schedule</a><a href="#show-documentation">Show Documentation</a><a href="/fall-2026/readings">Readings</a><a href={course.syllabusHref}>Course Syllabus</a></nav>
      </aside>
      <div className="course-content">
        <section id="course-description"><h2>Course Description</h2>{courseDescription.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<p>{originalCourseDeveloper.text} <a href={originalCourseDeveloper.href}>{originalCourseDeveloper.name}</a> - {originalCourseDeveloper.affiliation}</p></section>
        <section id="fall-2026-exhibition" className="exhibition-feature">
          <a className="exhibition-poster" href="/images/fall-2026-show-poster.png" aria-label="Open the Fall 2026 exhibition poster at full size"><img src="/images/fall-2026-show-poster.png" alt="Poster for Would You Like the Usual?, a collaborative group show at Clive Davis Gallery" width="3375" height="4219" /></a>
          <div className="exhibition-details"><p className="exhibition-label">Fall 2026 Exhibition</p><h2>Would You Like the Usual?</h2><dl><div><dt>On view</dt><dd>November 17–December 14, 2026</dd></div><div><dt>Opening reception</dt><dd>Friday, November 20<br />4–6 PM</dd></div><div><dt>Location</dt><dd>Clive Davis Gallery<br />370 Jay St., Brooklyn, NY 11201</dd></div></dl></div>
        </section>
        <section id="presentations"><h2>Presentations</h2><div className="presentation-grid">{presentations.map(presentation => <article key={presentation.title}><h3>{presentation.title}</h3><p><strong>{presentation.timing}</strong></p>{presentation.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{presentation.bullets.length > 0 && <ul>{presentation.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</article>)}</div></section>
        <section id="course-schedule"><h2>Course Schedule</h2><p>{course.scheduleSummary}</p>
          <div className="schedule-table">{schedule.map(item=><article className="schedule-row" key={item.week}><div className="week-label"><strong>Week {item.week}</strong><span>{item.date}</span></div><div><h3>{item.theme}</h3>{item.question && <p>{item.question}</p>}{item.event && <a className="schedule-event-link" href={item.event.href}>{item.event.title}</a>}</div><div><h4>In-class activity</h4><ul className="activity-list">{item.activity.map(step => <li key={step}>{step}</li>)}</ul></div><div><h4>Due on this day</h4><p>{item.due}</p>{item.readings && <div className="week-readings"><h4>Readings</h4>{item.readings.map(reading=><a key={reading.title} href={reading.href}>{reading.title}{reading.optional ? " (Optional)" : ""}</a>)}</div>}</div></article>)}</div>
        </section>
        <section id="show-documentation">
          <h2>Show Documentation</h2>
          <div className="show-gallery">
            {showPhotos.map(({ src, alt }) => (
              <a key={src} href={src}>
                <img src={src} alt={alt} loading="lazy" decoding="async" />
              </a>
            ))}
          </div>
          <p>{showPhotoCredit}</p>
        </section>
      </div>
    </div>
  </main>;
}
