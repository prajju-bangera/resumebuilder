import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="container" style={{padding:'48px 0 72px'}}>
      <div className="surface" style={{padding:32, overflow:'hidden', position:'relative'}}>
        <div style={{position:'absolute', inset:0, pointerEvents:'none', background:'radial-gradient(600px 400px at 20% -10%, rgba(129,140,248,.18), transparent 60%)'}} />
        <div className="stack-16" style={{textAlign:'center'}}>
          <span className="badge">Premium Resume & Career Suite</span>
          <h1 style={{margin:'0 auto', maxWidth:840, fontSize:48, lineHeight:1.1}}>Build a stunning, ATS-optimized resume in minutes</h1>
          <p style={{margin:'0 auto', maxWidth:720, color:'var(--muted)'}}>Choose a modern template, import achievements, and get smart suggestions. Export as pixel-perfect PDF and share instantly.</p>
          <div style={{display:'flex', justifyContent:'center', gap:12}}>
            <Link className="btn btn-primary" to="/editor">Get Started</Link>
            <Link className="btn btn-ghost" to="/dashboard">View Dashboard</Link>
          </div>
        </div>
        <div className="card" style={{marginTop:32, padding:16}}>
          <div className="grid grid-3">
            {[
              {t:'Premium Templates',d:'Curated designs crafted by designers.'},
              {t:'Achievement Import',d:'Connect platforms and pull verified wins.'},
              {t:'ATS Optimized',d:'Score meter and guidance built-in.'},
            ].map((f,i)=> (
              <div key={i} className="stack-12" style={{padding:16, borderRadius:12, border:'1px solid var(--border)'}}> 
                <div className="badge">{i+1}</div>
                <strong>{f.t}</strong>
                <span style={{color:'var(--muted)'}}>{f.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stack-24" style={{marginTop:48}}>
        <h2 style={{margin:0}}>How it works</h2>
        <div className="grid grid-3">
          {["Pick a template","Import achievements","Edit and export"].map((s, i)=> (
            <div key={i} className="card" style={{padding:20}}>
              <strong>{s}</strong>
              <p style={{color:'var(--muted)'}}>Streamlined from start to finish. Designed for clarity.</p>
            </div>
          ))}
        </div>
        <div className="surface" style={{padding:24, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <strong style={{fontSize:20}}>Ready to craft your resume?</strong>
            <p style={{color:'var(--muted)', margin:0}}>Start for free. No credit card required.</p>
          </div>
          <Link className="btn btn-primary" to="/editor">Use a Template</Link>
        </div>
      </div>
    </section>
  )
}


