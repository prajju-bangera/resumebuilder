export default function Settings() {
  return (
    <section className="container" style={{padding:'32px 0 56px'}}>
      <div className="surface" style={{display:'grid', gridTemplateColumns:'260px 1fr'}}>
        <aside style={{padding:16, borderRight:'1px solid var(--border)'}}>
          <div className="stack-12">
            {['Profile','Connected accounts','Preferences','Notifications'].map((s,i)=> (
              <button key={i} className="btn" style={{width:'100%', justifyContent:'flex-start'}}>{s}</button>
            ))}
          </div>
        </aside>
        <div style={{padding:16}}>
          <div className="card" style={{padding:16}}>
            <div className="grid grid-2">
              <div className="field">
                <label>Full name</label>
                <input className="input" placeholder="Jane Doe" />
              </div>
              <div className="field">
                <label>Email</label>
                <input className="input" placeholder="jane@domain.com" />
              </div>
              <div className="field">
                <label>Headline</label>
                <input className="input" placeholder="Product Designer" />
              </div>
              <div className="field">
                <label>Location</label>
                <input className="input" placeholder="Remote" />
              </div>
            </div>
            <div style={{display:'flex', justifyContent:'flex-end', marginTop:16}}>
              <button className="btn btn-primary">Save changes</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


