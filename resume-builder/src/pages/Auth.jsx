import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Auth() {
  const [mode, setMode] = useState('login')
  return (
    <section className="container" style={{padding:'48px 0'}}>
      <div style={{display:'grid', placeItems:'center'}}>
        <div className="surface" style={{width:'min(840px, 100%)', display:'grid', gridTemplateColumns:'1.1fr 1fr'}}>
          <div style={{padding:32, borderRight:'1px solid var(--border)'}}>
            <div className="stack-16">
              <h2 style={{margin:0}}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
              <div className="stack-12">
                <button className="btn" style={{width:'100%'}}>Continue with Google</button>
                <button className="btn" style={{width:'100%'}}>Continue with GitHub</button>
              </div>
              <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center', gap:12}}>
                <div style={{height:1, background:'var(--border)'}} />
                <span style={{color:'var(--muted)'}}>or</span>
                <div style={{height:1, background:'var(--border)'}} />
              </div>
              <form className="stack-12" onSubmit={(e)=> e.preventDefault()}>
                <div className="field">
                  <label>Email</label>
                  <input required className="input" placeholder="you@domain.com" />
                </div>
                <div className="field">
                  <label>Password</label>
                  <input required type="password" className="input" placeholder="••••••••" />
                </div>
                <button className="btn btn-primary" type="submit" style={{width:'100%'}}>{mode === 'login' ? 'Log in' : 'Sign up'}</button>
              </form>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <button className="btn btn-ghost" onClick={()=> setMode(mode === 'login' ? 'signup' : 'login')}>
                  {mode === 'login' ? 'Create account' : 'Have an account? Log in'}
                </button>
                {mode === 'login' && <Link to="#" className="btn btn-ghost">Forgot password?</Link>}
              </div>
            </div>
          </div>
          <div style={{padding:32}}>
            <div className="stack-16">
              <span className="badge">CraftCV</span>
              <h3 style={{margin:0}}>Premium templates. Faster hiring.</h3>
              <p style={{color:'var(--muted)'}}>Build a standout resume with ATS-friendly formatting and designer polish.</p>
              <ul style={{margin:0, paddingLeft:18, color:'var(--muted)'}}>
                <li>Unlimited resumes</li>
                <li>Achievement import</li>
                <li>One-click PDF export</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


