import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container" style={{padding:'64px 0', textAlign:'center'}}>
      <div className="stack-16" style={{display:'grid', placeItems:'center'}}>
        <div style={{height:120, width:120, borderRadius:24, background:'linear-gradient(180deg, var(--brand-500), var(--brand-700))'}} />
        <h2 style={{margin:0}}>Page not found</h2>
        <p style={{color:'var(--muted)'}}>We couldn't find what you were looking for.</p>
        <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    </section>
  )
}


