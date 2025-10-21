import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ open, onClose, title, children, actions }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const modalRoot = document.getElementById('modal-root')
  return createPortal(
    <div role="dialog" aria-modal="true" style={{position:'fixed', inset:0, display:'grid', placeItems:'center', background:'rgba(6,9,16,.55)', zIndex:50}} onClick={onClose}>
      <div className="surface" style={{width:'min(880px, 92vw)', maxHeight:'86vh', padding:24, display:'grid', gap:16}} onClick={(e)=>e.stopPropagation()}>
        {title && <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <h3 style={{margin:0}}>{title}</h3>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close">✕</button>
        </div>}
        <div style={{overflow:'auto'}}>{children}</div>
        {actions && <div style={{display:'flex', justifyContent:'flex-end', gap:12}}>{actions}</div>}
      </div>
    </div>,
    modalRoot
  )
}


