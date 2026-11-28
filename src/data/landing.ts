export type Service = { icon: string; title: string; description: string }
export const services: Service[] = [
  { icon: '♡', title: 'Emagrecimento Consciente', description: 'Perca peso sem sofrer, reconstruindo sua relação com a comida e com o espelho.' },
  { icon: '✦', title: 'Saúde da Mulher', description: 'Equilíbrio hormonal, SOP, TPM e menopausa com nutrição feita para o corpo feminino.' },
  { icon: '⚡', title: 'Desempenho e Energia', description: 'Mais disposição no dia a dia, intestino regulado e imunidade fortalecida.' },
]
export type MethodStep = { number: string; title: string; description: string }
export const methodSteps: MethodStep[] = [
  { number: '01', title: 'Escuta e Acolhimento', description: 'Primeira consulta profunda para entender sua história, rotina e relação com a comida.' },
  { number: '02', title: 'Plano Personalizado', description: 'Estratégia feita para sua realidade, sem cortes radicais e com comidas que você ama.' },
  { number: '03', title: 'Acompanhamento Próximo', description: 'Retornos regulares + suporte no WhatsApp para ajustar e manter a motivação.' },
]
export type Testimonial = { quote: string; name: string; result: string }
export const testimonials: Testimonial[] = [
  { quote: 'A Vivi mudou minha relação com a comida. Pela primeira vez em anos, emagreço sem sofrer e sem culpa.', name: 'Mariana S.', result: '-14 kg em 6 meses' },
  { quote: 'Acolhimento que eu nunca tive. Ela entendeu meu SOP, minha rotina corrida e fez tudo caber.', name: 'Camila R.', result: '-8kg + SOP' },
  { quote: 'Saí do efeito sanfona. Hoje como de tudo com equilíbrio e mantenho meu peso há 1 ano.', name: 'Juliana T.', result: '+ energia e leveza' },
]
