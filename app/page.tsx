import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import ChatAssistant from '@/components/ChatAssistant'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
        <ChatAssistant />
      </main>
      <Footer />
    </>
  )
}
