import { Col, Row } from "../utils/Grid";
import DashboardCard from "./DashboardCard";

const Hero = () => {
      const stats = [
    { value: '6+', label: 'years of experience' },
    { value: '18', label: 'tools and technologies' },
    { value: 'End to end', label: 'front end to back end' },
  ]
    const skills = ['⚛ React + TypeScript', '⬢ Node.js · Express', '🗄 SQL · TypeORM', '🧩 Microservices']
  return (
    <section className="max-w-6xl mx-auto px-4 py-20 overflow-x-clip">
      <Row>
        <Col className="flex flex-col gap-5 items-start">
          <span className="inline-flex items-center gap-2 border border-line bg-white rounded-full px-4 py-1.5 text-sm text-soft">
            <span className="w-2 h-2 rounded-full bg-green-600"></span>
            Full stack engineer · Coimbatore, India
            </span>
          <p className="text-soft">Hi, I'm</p>
        <h1 className="font-display font-bold text-5xl md:text-6xl text-ink whitespace-nowrap">Shahitha  <span className="text-rose">Begum</span></h1>
          <h2 className="font-display font-semibold text-2xl md:text-4xl">
  I build products <em className="text-rose">people trust.</em>
</h2>
        <p className="text-soft text-lg max-w-lg leading-relaxed">
            Full stack engineer who designs and builds fast, reliable web apps
            with React, TypeScript and Node.js, from clean interfaces to solid
            APIs.
          </p>
                    <div className="flex gap-3 mt-2">
            <button className="bg-ink text-cream px-6 py-3 rounded-lg font-semibold hover:bg-rose transition-colors">View my work →</button>
            <a href="#" className="border border-line px-6 py-3 rounded-lg font-semibold hover:border-rose hover:text-rose transition-colors">Download résumé</a>
          </div>
                    <div className="flex gap-6 mt-4 pt-6 border-t border-line">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col pr-6 border-r border-line last:border-r-0">
                <span className="font-display font-bold text-3xl text-ink whitespace-nowrap">{stat.value}</span>
                <span className="text-sm text-soft">{stat.label}</span>
                
              </div>
            ))}
          </div>
        </Col>
        <Col className="relative">
          <div className="max-w-sm mx-auto">
  <DashboardCard />
</div>
           {skills.map((skill, index) => (
            <span
              key={skill}
              className="absolute left-1/2 top-1/2 z-10 animate-chip-cycle"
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
  );
};

export default Hero;
