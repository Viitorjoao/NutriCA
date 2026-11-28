
type HeaderProps = { onLogin: () => void }
export function Header({ onLogin }: HeaderProps) {
  return <header><div className="c">
    <button className="chip" onClick={onLogin}><span className="av">U</span><span><b>Meu perfil</b><small>Acessar conta →</small></span></button>
    <nav><a href="#sobre">Sobre</a><a href="#servicos">Serviços</a><a href="#dep">Depoimentos</a></nav>
    <div className="hr"><a className="instagram-link" href="https://www.instagram.com/nutri.vihcatarina?exln=eWV6bnd6MjBkMXo0" target="_blank" rel="noopener noreferrer" aria-label="Instagram da Vitória Catarina"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.6" cy="6.5" r="1.1" fill="currentColor"/></svg></a><button className="btn" onClick={onLogin}>Agendar consulta</button></div>
  </div></header>
}

