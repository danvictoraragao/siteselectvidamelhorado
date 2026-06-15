import Navbar from './components/Navbar'
import Hero from './components/Hero'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Navbar />
      <main>
        <Hero />
        {/*
          Próximas seções (porte do conteúdo original da Select Vida
          para este mesmo motor React/Tailwind):
          - Benefícios (grid-4)
          - Como Funciona (steps)
          - Especialidades (grid-specialties)
          - Sobre (about + stats flutuantes)
          - Diferenciais (grid-3)
          - Depoimentos (carrossel)
          - FAQ (acordeão)
          - CTA Final
          - Footer + botão flutuante do WhatsApp
        */}
      </main>
    </div>
  )
}
