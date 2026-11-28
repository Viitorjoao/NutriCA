import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Servicos } from './components/Servicos'
import { Sobre } from './components/Sobre'
import { Metodo } from './components/Metodo'
import { Depoimentos } from './components/Depoimentos'
import { Footer } from './components/Footer'
import { LoginModal } from './components/LoginModal'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import './styles/tokens.css'
import './styles/landing.css'

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  useRevealOnScroll()
  return <><Header onLogin={() => setLoginOpen(true)}/><main><Hero onLogin={() => setLoginOpen(true)}/><Servicos/><Sobre onLogin={() => setLoginOpen(true)}/><Metodo/><Depoimentos/></main><Footer/><LoginModal open={loginOpen} onClose={() => setLoginOpen(false)}/></>
}

