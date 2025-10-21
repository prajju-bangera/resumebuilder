import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [resumes] = useState([
    { id: '1', title: 'Product Manager — Modern', updatedAt: '2d ago', ats: 86 },
    { id: '2', title: 'Frontend Engineer — Elegant', updatedAt: '5d ago', ats: 92 },
  ])
  return (
    <section className="container stack-24" style={{padding:'32px 0 56px'}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div className="stack-12">
          <h2 style={{margin:0}}>Your dashboard</h2>
          <span style={{color:'var(--muted)'}}>Quickly access resumes and achievements</span>
        </div>
        <div style={{display:'flex', gap:12}}>
          <Link to="/editor" className="btn btn-primary">New Resume</Link>
          <button className="btn">Import Achievements</button>
        </div>
      </div>

      <div className="grid grid-3">
        {resumes.map(r => (
          <div key={r.id} className="card" style={{padding:16, display:'grid', gap:10}}>
            <strong>{r.title}</strong>
            <span style={{color:'var(--muted)'}}>Updated {r.updatedAt}</span>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
              <span className="badge">ATS {r.ats}%</span>
              <div className="row-12">
                <Link className="btn" to="/editor">Edit</Link>
                <button className="btn">Export</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="surface" style={{padding:20, display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div className="card" style={{padding:16}}>
          <strong>Achievements</strong>
          <div className="stack-12" style={{marginTop:12}}>
            {['Coursera ML Certificate','Top 5% on LeetCode','500+ GitHub stars'].map((a,i)=> (
              <span key={i} className="chip">{a}</span>
            ))}
          </div>
        </div>
        <div className="card" style={{padding:16}}>
          <strong>Activity</strong>
          <span style={{color:'var(--muted)'}}>Recent edits, exports, and shares will appear here.</span>
        </div>
      </div>
    </section>
  )
}


