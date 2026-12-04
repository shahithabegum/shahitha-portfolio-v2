import { Col, Row } from "../utils/Grid";

const Hero = () => {
      const stats = [
    { value: '6+', label: 'years of experience' },
    { value: '18', label: 'tools and technologies' },
    { value: 'End to end', label: 'front end to back end' },
  ]
  return (
    <section>
      <Row>
        <Col>
          <span>Full stack engineer · Coimbatore, India</span>
          <p>Hi, I'm</p>
          <h1>Shahitha Begum</h1>
          <h2>
            I build products <em>people trust.</em>
          </h2>
          <p>
            Full stack engineer who designs and builds fast, reliable web apps
            with React, TypeScript and Node.js, from clean interfaces to solid
            APIs.
          </p>
                    <div>
            <button>View my work →</button>
            <a href="#">Download résumé</a>
          </div>
                    <div>
            {stats.map((stat) => (
              <div key={stat.label}>
                <span>{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Col>
        <Col>
          <></>
          {/* Right: dashboard */}
        </Col>
      </Row>
    </section>
  );
};

export default Hero;
