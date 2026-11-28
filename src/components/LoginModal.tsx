import type { MouseEvent } from 'react'
type LoginModalProps = { open: boolean; onClose: () => void }
export function LoginModal({ open, onClose }: LoginModalProps) {
  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => { if (event.target === event.currentTarget) onClose() }
  return <div id="lm" className={open ? 'on' : ''} onClick={closeOnBackdrop} aria-hidden={!open}><div className="mb" role="dialog" aria-modal="true" aria-labelledby="login-title"><h3 id="login-title">Acessar minha conta</h3><input placeholder="E-mail" type="email"/><input placeholder="Senha" type="password"/><button className="btn" style={{ width: '100%' }} onClick={onClose}>Entrar</button><button className="btn w" style={{ width: '100%', marginTop: 8 }} onClick={onClose}>Fechar</button></div></div>
}
