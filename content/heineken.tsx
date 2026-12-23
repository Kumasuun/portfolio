import { Columns, Decision, Facts, Figure, Metrics, Note, Outcome, Reasoning, Recording, Row, Section } from '@/components/case-study/blocks';

export function Heineken() {
  return (
    <>
      <section id="overview" className="cs-overview">
        <p className="label">Case study · Heineken Cider Circuit Hackathon</p>
        <h1>When every second counts, every signal can’t matter equally.</h1>
        <p className="cs-lead">A condition-based monitoring dashboard designed to help Heineken’s engineering teams identify equipment risks, prioritise maintenance and make informed decisions before failures disrupt production.</p>
        <div className="cs-metrics-block">
          <p className="label">Project scale · not business impact</p>
          <Metrics items={[
            { label: 'Design scope', value: '5', text: 'packaging lines' },
            { label: 'Considered in the design', value: '400+', text: 'sensor data streams' },
            { label: 'Research', value: '5', text: 'manufacturing professionals interviewed' },
          ]} />
        </div>
        <Facts items={[
          ['Role', 'UX & Product Designer'],
          ['Client challenge', 'Heineken'],
          ['Timeline', 'October 2025'],
          ['Team', '1 UX designer, 1 full-stack engineer'],
          ['Industry', 'Industrial technology, manufacturing'],
          ['Status', 'Hackathon concept prototype'],
        ]} />
        <Figure image="heineken/dashboard" alt="Monitoring dashboard with plant health, alerts, upcoming maintenance, a calendar and trend charts" caption="Plant health, prioritised alerts and diagnostics in one dashboard. Figures shown are prototype data, not measured results." />
      </section>

      <Section id="challenge" title="More data doesn’t necessarily mean better decisions.">
        <Columns layout="steps">
          <Note title="Machine data" text="Already provided by existing sensors" />
          <Note title="The gap" text="Timely, trustworthy, actionable insight: where this project works" emphasis />
          <Note title="Engineering decisions" text="Made under time pressure" />
        </Columns>
        <Row label="The problem">
          <p>Heineken’s Hereford facility produces approximately 440 million pints annually. Unexpected conveyor failures can interrupt production, with documented incidents lasting up to 104 minutes.</p>
          <p>Existing sensors and monitoring systems already provided machine data. The challenge was turning that information into timely, trustworthy and actionable insights without disrupting established operations.</p>
        </Row>
        <Row label="My contribution">
          <p>I designed the information architecture, dashboard experience and proposed alert prioritisation logic, delivering an interactive high-fidelity prototype.</p>
        </Row>
        <Row label="Research">
          <p>I combined findings from 40+ research papers, five semi-structured interviews and competitive analysis to understand maintenance workflows, alert fatigue, trust and decision-making under pressure.</p>
        </Row>
      </Section>

      <Section id="decisions" title="Four decisions that shaped the product" intro="The problem, my judgement, and the intended outcome. Everything below is proposed in a concept prototype: nothing was deployed or measured.">
        <div className="cs-decisions">
          <Decision id="attention" eyebrow="Decision 01" title="Design for attention, not information volume.">
            <Figure image="heineken/layers" alt="Dashboard layers: health figures at the top, alerts and maintenance in the middle, trends below" caption="Three layers, from overview to investigation." />
            <Columns layout="steps">
              <Note title="1. Immediate plant health" text="KPI cards at the top" />
              <Note title="2. Operational priorities" text="Alerts and upcoming maintenance" />
              <Note title="3. Deeper diagnostic insights" text="Trends, sensor health and downtime analytics below" />
            </Columns>
            <Columns layout="text-outcome">
              <Reasoning
                problem="Engineers needed to understand equipment health quickly without interpreting hundreds of individual sensor readings."
                judgement="I organised the dashboard into three information layers: immediate plant health, operational priorities and deeper diagnostic insights. A proposed composite health score and machine status visualisation provided an overview, while detailed trends remained available for investigation."
              />
              <Outcome label="Proposed outcome">Proposed structure.</Outcome>
            </Columns>
          </Decision>

          <Decision id="alerts" eyebrow="Decision 02" title="Not every alert deserves equal attention.">
            <Columns layout="pair">
              <Figure image="heineken/alerts" alt="Alerts list with a critical motor overheating warning outlined in red at the top" caption="The most important issues surface first." sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="heineken/framework" alt="Diagram: sensor severity, production impact and emerging trends combine into one alert priority" caption="Proposed framework: technical severity weighed against operational consequence." sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
            <Reasoning
              problem="Research revealed that high volumes of low-priority alerts and false positives could cause engineers to disregard warnings."
              judgement="I designed a multi-factor prioritisation framework combining sensor severity, production impact and emerging trends to surface the most important issues first."
            />
            <Outcome label="Proposed outcome">Proposed framework. No response-time claim.</Outcome>
          </Decision>

          <Decision id="understanding" eyebrow="Decision 03" title="Trust requires understanding, not just warnings.">
            <Figure image="heineken/trends" alt="Performance trends line chart beside a sensor health bar chart" caption="Context behind each warning, and whether the sensor itself is reliable." />
            <Columns layout="text-outcome">
              <Reasoning
                problem="Engineers wanted to understand why equipment warnings occurred and distinguish genuine machine problems from unreliable sensor readings."
                judgement="I separated sensor health from equipment health and introduced contextual performance trends with normal, warning and critical states. The intention was to provide evidence that supported engineering judgement rather than unexplained predictions."
              />
              <Outcome label="Proposed outcome">Proposed separation of sensor health and equipment health.</Outcome>
            </Columns>
          </Decision>

          <Decision id="action" eyebrow="Decision 04" title="From monitoring to planned action.">
            <Columns layout="text-visual">
              <div className="cs-stack">
                <Reasoning
                  problem="Identifying potential failures is only valuable when engineers can act on the information within their existing workflows."
                  judgement="I positioned maintenance tasks and scheduling alongside operational alerts, helping engineers connect emerging equipment risks with planned maintenance. Downtime analytics connected maintenance activity with operational performance."
                />
                <Outcome label="Proposed outcome">Proposed. Not a complete fault-to-resolution workflow.</Outcome>
              </div>
              <Figure image="heineken/planning" alt="Alerts, upcoming maintenance and a maintenance calendar side by side" caption="Emerging risks sit beside planned maintenance." sizes="(max-width: 1099px) 100vw, 600px" />
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section id="experience" title="From machine signals to meaningful decisions." intro="The proposed experience brings plant health, prioritised alerts, diagnostics and maintenance planning into a unified monitoring dashboard.">
        <Recording poster="heineken/walkthrough" alt="The Heineken monitoring dashboard prototype shown on a laptop" caption="The interactive high-fidelity prototype." />
      </Section>

      <Section id="impact" title="A research-led foundation for proactive maintenance.">
        <div className="cs-rows">
          <Row label="Delivered"><p>A high-fidelity interactive prototype designed around existing industrial infrastructure.</p></Row>
          <Row label="Proposed"><p>An alert prioritisation framework and a structured operational dashboard.</p></Row>
          <Row label="Intended benefit"><p>Help engineers prioritise and act before failures disrupt production. Not measured.</p></Row>
          <Row label="Judges’ feedback">
            <blockquote>“Good understanding and research of Condition Based Monitoring systems”</blockquote>
            <blockquote>“Dashboard very well designed.”</blockquote>
            <p className="cs-small">Qualitative feedback from the hackathon judges.</p>
          </Row>
        </div>
        <p className="cs-footnote">A concept prototype: not deployed, with no downtime saving or predictive accuracy measured.</p>
      </Section>

      <Section id="reflection" title="A monitoring tool must work when things go wrong.">
        <div className="cs-prose">
          <p>My next step would be to observe engineers during live production shifts and test the dashboard under simulated fault conditions, where time pressure and competing alerts influence decisions.</p>
          <p>I would also extend the experience from plant-level monitoring into line-level diagnosis, investigation and resolution.</p>
          <p>This project reinforced that effective enterprise UX is not about displaying more information, but helping people make better decisions with the information available.</p>
        </div>
      </Section>
    </>
  );
}
