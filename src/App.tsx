import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Intro from './components/Intro/Intro'

function App() {
  // Intro once per browser session: if already seen, start with introDone = true
  const [introDone, setIntroDone] = useState(() => sessionStorage.getItem('introSeen') === 'yes')

  const finishIntro = () => {
    sessionStorage.setItem('introSeen', 'yes')
    setIntroDone(true)
  }

  return (
    <>
      {!introDone && <Intro onDone={finishIntro} />}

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