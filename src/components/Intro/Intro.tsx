import "./Intro.css"
import { useEffect } from "react"

const Intro = ({ onDone }: { onDone: () => void }) => {
  const words = ['Design.', 'Build.', 'Deploy.']
  useEffect(() => {
    const timer = setTimeout(onDone, 2300)
    return () => clearTimeout(timer)
  }, [onDone])
  return (
    <div className="fixed inset-0 z-50 bg-cream flex items-center justify-center">
      {words.map((word, index) => (
        <span
          key={word}
          className={`absolute font-display italic font-bold text-7xl md:text-9xl ${
            index === 1 ? 'text-rose' : 'text-ink'
          }`}
          style={{ animation: `flashWord 0.55s ease ${0.3 + index * 0.55}s both` }}
        >
          {word}
        </span>
      ))}

      <div
    className="absolute inset-0 bg-[#DCD2F7]"
        style={{ animation: 'pinkFlash 0.7s ease 1.9s both' }}
      ></div>
    </div>
  )
}

export default Intro