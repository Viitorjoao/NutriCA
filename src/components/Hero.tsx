import { useState } from 'react'
import { useCarousel } from '../hooks/useCarousel'
const photos = [
  { src: '/vitrine/foto-1.jpg', alt: 'Vitória em uma corrida de rua ao lado de outro participante' },
  { src: '/vitrine/foto-2.jpg', alt: 'Vitória participando de uma corrida de rua' },
  { src: '/vitrine/foto-3.jpg', alt: 'Vitória comemorando ao concluir uma prova de corrida' },
]
type HeroProps = { onLogin: () => void }
export function Hero({ onLogin }: HeroProps) {
  const { current, setCurrent } = useCarousel(photos.length)
  const [missing, setMissing] = useState<number[]>([])
  return <section className="hero"><div className="c"><div className="hero-copy">
    <span className="badge">NUTRIÇÃO COMPORTAMENTAL</span><h1>Sentir-se bem começa de dentro <span>para fora.</span></h1>
    <p>Emagrecimento consciente sem dietas restritivas. Uma abordagem que respeita seu corpo, sua história e seu ritmo.</p>
    <div className="bt"><button className="btn" onClick={onLogin}>Quero agendar avaliação</button><a className="btn w" href="#metodo">Conhecer método</a></div>
    <div className="st"><div><b>8+</b><b style={{ display: 'block' }}>anos</b><small>de experiência</small></div><div>Mais de 1200 vidas<small>transformadas</small></div><div>98% recomendam<small>o</small></div></div>
  </div><div className="ph"><div className="pic" role="region" aria-label="Vitrine de fotos"><div className="showcase">
    {photos.map((photo, index) => { const position = (index - current + photos.length) % photos.length; return <div key={photo.src} className={`showcase-slide${position === 0 ? ' active' : ''}${missing.includes(index) ? ' image-missing' : ''}`} data-position={position}><img src={photo.src} alt={photo.alt} onError={() => setMissing((values) => [...values, index])}/><div className="showcase-fallback">A vitrine de fotos da Vitória aparecerá aqui</div></div> })}
    <div className="showcase-dots" aria-label="Selecionar foto">{photos.map((photo, index) => <button key={photo.src} type="button" aria-label={`Mostrar foto ${index + 1}`} aria-current={index === current} onClick={() => setCurrent(index)}/>)}</div>
  </div></div></div></div></section>
}
