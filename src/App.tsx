import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Intro from './components/Intro/Intro'

function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      {introDone && (
        <>
          <Navbar />
          <Hero />
        </>
      )}
    </>
  )
}

export default App