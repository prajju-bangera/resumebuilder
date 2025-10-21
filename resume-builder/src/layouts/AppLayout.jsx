import { Outlet, Link, useLocation } from 'react-router-dom'

export default function AppLayout() {
  const { pathname } = useLocation()
  const showNav = pathname !== '/auth'
  return (
    <div style={{minHeight:'100%', display:'grid', gridTemplateRows:'auto 1fr auto'}}>
      {showNav && (
        <header className="nav container">
          <Link to="/" style={{display:'flex', alignItems:'center', gap:10}}>
            <div style={{height:36, width:36, borderRadius:10, background:'linear-gradient(180deg, var(--brand-500), var(--brand-700))', boxShadow:'var(--shadow-sm)'}} />
            <strong>CraftCV</strong>
          </Link>
          <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:12}}>
            <Link className="btn btn-ghost" to="/dashboard">Dashboard</Link>
            <Link className="btn btn-primary" to="/editor">Create Resume</Link>
          </div>
        </header>
      )}

      <main>
        <Outlet />
      </main>

      {showNav && (
        <footer className="footer container" role="contentinfo">
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <span>© {new Date().getFullYear()} CraftCV</span>
            <div style={{display:'flex', gap:12}}>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  )
}


