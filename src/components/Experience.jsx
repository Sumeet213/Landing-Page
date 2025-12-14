import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timeline = [
  {
    date: 'Oct 2024 — Present',
    title: 'Founding Engineer',
    company: 'August Innovate',
    description: 'Leading automation of financial document workflows, processing millions of documents monthly using GCP and Generative AI. Built workflow management tools with React Flow and orchestration layers for scalable document processing.',
  },
  {
    date: 'Nov 2022 — Oct 2024',
    title: 'Full Stack Developer',
    company: 'dotkonnekt',
    description: 'Spearheaded MVP development with LLMs, Data Pipelines, and REST APIs. Built high-performance microservices using FastAPI, NestJS, Elasticsearch, and DynamoDB on AWS and Azure.',
  },
]

export default function Experience() {
  const expRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
        }
      })

      tl.from('.timeline-item', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      })
        .from('.timeline-marker', {
          scale: 0,
          duration: 0.4,
          stagger: 0.2,
          ease: 'back.out(1.7)',
        }, '-=0.5')
    }, expRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="experience" id="experience" ref={expRef}>
      <div className="section-header">
        <span className="section-number">04</span>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Where I've worked</p>
      </div>

      <div className="timeline">
        {timeline.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <span className="timeline-date">{item.date}</span>
              <h3 className="timeline-title">{item.title}</h3>
              <span className="timeline-company">{item.company}</span>
              <p className="timeline-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
