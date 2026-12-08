import "./Hero.css"
import { useState ,type MouseEvent} from "react";
import { Col, Row } from "../../utils/Grid";
import DashboardCard from "../DashboardCard/DashboardCard";

const Hero = () => {
      const stats = [
    { value: '6+', label: 'years of experience' },
    { value: '18', label: 'tools and technologies' },
    { value: 'End to end', label: 'front end to back end' },
  ]
    const skills = ['⚛ React + TypeScript', '⬢ Node.js · Express', '🗄 SQL · TypeORM', '🧩 Microservices']
      const [tilt, setTilt] = useState({ x: 0, y: 0 })
        const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * 2 - 1
    const y = ((e.clientY - box.top) / box.height) * 2 - 1
    setTilt({ x, y })
  }
  return (
    <div className="relative isolate overflow-x-clip"
    onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Aurora: 3 soft colour orbs slowly drifting behind the hero */}
      <div className="orb w-[460px] h-[460px] bg-[#B9A6F0] -top-32 -right-24"></div>
      <div className="orb orb-2 w-[360px] h-[360px] bg-[#D3C4F7] top-48 right-48"></div>
      <div className="orb orb-3 w-[320px] h-[320px] bg-[#C7B2EE] -bottom-24 -left-24"></div>
    <section className="max-w-6xl mx-auto px-6 py-12 md:py-20">
      <Row>
        <Col className="flex flex-col gap-5 items-start">
          <span className="inline-flex items-center gap-2 border border-line bg-white rounded-full px-4 py-1.5 text-sm text-soft animate-fade-up [animation-delay:0.1s]">
           <span className="relative flex w-2 h-2">
  <span className="absolute inset-0 rounded-full bg-green-500 animate-ping"></span>
  <span className="relative w-2 h-2 rounded-full bg-green-600"></span>
</span>
            Full stack engineer · Coimbatore, India
            </span>
          <p className="text-soft animate-fade-up [animation-delay:0.2s]">Hi, I'm</p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl xl:text-6xl text-ink whitespace-nowrap animate-fade-up [animation-delay:0.3s]">Shahitha  <span className="text-rose">Begum</span></h1>
          <h2 className="font-display font-semibold text-2xl md:text-4xl animate-fade-up [animation-delay:0.45s]">
  I build products <em className="text-rose">people trust.</em>
</h2>
        <p className="text-soft text-lg max-w-lg leading-relaxed animate-fade-up [animation-delay:0.6s]">
            Full stack engineer who designs and builds fast, reliable web apps
            with React, TypeScript and Node.js, from clean interfaces to solid
            APIs.
          </p>
                    <div className="flex flex-wrap gap-3 mt-2">
            <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })} className="bg-ink text-cream px-6 py-3 rounded-lg font-semibold whitespace-nowrap hover:bg-rose transition-colors animate-fade-up [animation-delay:0.75s]">View my work →</button>
            <a href="/Shahitha_Begum_Resume.pdf" download className="border border-line px-6 py-3 rounded-lg font-semibold whitespace-nowrap hover:border-rose hover:text-rose transition-colors animate-fade-up [animation-delay:0.75s]">Download résumé</a>
          </div>
                    <div className="flex gap-3 sm:gap-4 md:gap-6 mt-4 pt-6 border-t border-line animate-fade-up [animation-delay:0.9s]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col pr-3 sm:pr-4 md:pr-6 border-r border-line last:border-r-0">
                <span className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-ink whitespace-nowrap">{stat.value}</span>
                <span className="text-sm text-soft">{stat.label}</span>
                
              </div>
            ))}
          </div>
        </Col>
     <Col className="relative hidden lg:block animate-fade-up [animation-delay:0.5s]">
                  <div
            className="max-w-sm mx-auto transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1100px) rotateY(${tilt.x * 14}deg) rotateX(${-tilt.y * 8}deg)`,
            }}
          >
  <DashboardCard />
</div>
           {skills.map((skill, index) => (
            <span
              key={skill}
              className="chip-orbit absolute left-1/2 top-1/2 z-10 animate-chip-cycle"
              style={{ animationDelay: `${-index * 3}s` }}
            >
              <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white border border-line rounded-lg px-3 py-2 text-sm text-ink shadow-lg">
                {skill}
              </span>
            </span>
          ))}
        </Col>
      </Row>
    </section>
    </div>
  );
};

export default Hero;
