/**
 * App.jsx
 * Root component — composes all sections in order.
 * Sections are lazy-imported via React.lazy for code-splitting if needed.
 */

import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Stats        from './components/Stats'
import About        from './components/About'
import Experience   from './components/Experience'
import Projects     from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact      from './components/Contact'
import Footer       from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
