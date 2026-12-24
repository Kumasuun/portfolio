import Image from 'next/image';
import { Columns, Decision, Facts, Figure, LinedRows, Metrics, Note, Outcome, Reasoning, Recording, Row, Section } from '@/components/case-study/blocks';
import { Highlight } from '@/components/case-study/Highlight';
import { ProductShowcase, type Screen } from '@/components/case-study/ProductShowcase';

const stages = [
  { image: 'signals', caption: 'What the system observes' },
  { image: 'prioritisation', caption: 'How risk is prioritised', focus: true },
  { image: 'fault', caption: 'What engineers need to verify' },
];

const responsibilities = [
  ['Identifying unusual sensor patterns', 'Whether a warning warrants investigation'],
  ['Prioritising potential risks', 'Whether intervention is necessary'],
  ['Surfacing historical evidence', 'What is causing the problem'],
  ['Presenting maintenance options', 'Which intervention is appropriate'],
  ['Displaying verification results', 'Whether further investigation is needed'],
];

const screens: Screen[] = [
  { tab: 'Overview', image: 'heineken/screen-overview', alt: 'Overview dashboard with plant health, alerts, upcoming maintenance and trends', caption: 'Identify equipment risks across the plant at a glance.' },
  { tab: 'Diagnostics', image: 'heineken/screen-diagnostics', alt: 'Diagnostics for Conveyor 235 with a rising temperature trend, alert history and maintenance options', caption: 'Investigate the sensor readings behind a critical alert.' },
  { tab: 'Schedule', image: 'heineken/screen-schedule', alt: 'Maintenance schedule listing activities with machine, date, engineer, priority and status', caption: 'Review upcoming maintenance, priorities and assigned engineers.' },
  { tab: 'History', image: 'heineken/screen-history', alt: 'Maintenance history separating completion status from verification outcome', caption: 'Compare completed maintenance with verified outcomes.' },
  { tab: 'Analytics', image: 'heineken/screen-analytics', alt: 'Analytics covering operational efficiency, financial impact, maintenance and prediction effectiveness', caption: 'Explore operational performance and distinguish recorded costs from estimated savings.' },
];

const half = '(max-width: 599px) 100vw, 508px';

export function Heineken() {
  return (
    <>
      <section id="overview" className="cs-overview">
        <p className="label">Case study · Heineken Cider Circuit Hackathon</p>
        <h1 className="is-wide">How do you help engineers trust a warning before a machine fails?</h1>
        <p className="cs-lead is-medium">I explored how predictive maintenance systems could communicate risk, make uncertainty visible and support engineering judgement under pressure.</p>
        <div className="cs-metrics-block">
          <p className="label">Project scale</p>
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

      <Section
        compact
        id="challenge"
        title="A warning is only useful if engineers know when to trust it."
        lead="Acting on an unreliable warning could interrupt production unnecessarily. Ignoring a genuine warning could lead to costly downtime. I wanted to understand how design could help engineers navigate both risks."
      >
        <ol className="cs-flow">
          {stages.map((stage) => (
            <li key={stage.image} className={stage.focus ? 'is-focus' : undefined}>
              <Image src={`/images/heineken/${stage.image}.svg`} alt="" width={300} height={200} unoptimized />
              <p>{stage.caption}</p>
            </li>
          ))}
        </ol>
        <div className="cs-details">
          <Row label="Research">
            <p>I reviewed 40+ research papers, conducted five interviews and compared existing tools to understand how engineers respond to alerts, assess reliability and make decisions under pressure.</p>
          </Row>
          <Row label="My contribution">
            <p>I designed the dashboard, information architecture and interactive prototype. I also proposed how alerts could be prioritised using severity, production impact and changes in sensor readings over time.</p>
            <p className="cs-goal">My goal was to help engineers recognise when to trust a warning and when to investigate further.</p>
          </Row>
        </div>
      </Section>

      <Section compact id="decisions" title="Four decisions that shaped how engineers could trust the system." intro="I explored how design could guide attention, explain priorities, communicate uncertainty and help engineers verify outcomes.">
        <div className="cs-decisions is-roomy">
          <Decision id="attention" eyebrow="Decision 01 · Human attention and cognitive load" title="What deserves an engineer’s attention first?">
            <Figure image="heineken/layers" alt="Dashboard layers: health figures at the top, alerts and maintenance in the middle, trends below" caption="Three layers direct attention from overall plant health to the detail behind a warning." />
            <Columns layout="steps">
              <Note title="1. Immediate plant health" text="KPI cards at the top" />
              <Note title="2. Operational priorities" text="Alerts and upcoming maintenance" />
              <Note title="3. Deeper diagnostic insights" text="Trends, sensor health and downtime analytics below" />
            </Columns>
            <Columns layout="text-outcome">
              <Reasoning
                problem="With hundreds of sensor readings competing for attention, an important warning could easily get lost in the noise."
                judgement="I prioritised critical alerts and plant health information so engineers could identify emerging risks without having to interpret every sensor reading individually."
              />
              <Outcome label="Design outcome">A dashboard that <Highlight>directs attention towards potential risks</Highlight> while keeping supporting information accessible.</Outcome>
            </Columns>
          </Decision>

          <Decision id="alerts" eyebrow="Decision 02 · Explainability" title="Why was this alert considered critical?">
            <Columns layout="pair">
              <Figure image="heineken/framework" alt="Diagram: sensor severity, production impact and changes over time combine into one alert priority" caption="Proposed logic, not a working model: three criteria combine into an alert priority." sizes={half} />
              <Figure image="heineken/alerts" alt="Alerts list with a critical motor overheating warning outlined in red at the top" caption="Visible in the product: the most important alerts are listed first." sizes={half} />
            </Columns>
            <Reasoning
              problem="A critical label communicates urgency, but it gives engineers little reason to trust the priority assigned to it."
              judgement="I proposed prioritising alerts using sensor severity, production impact and changes over time. I wanted engineers to understand the reasoning behind a warning and have a basis for questioning it."
            />
            <Outcome label="Design outcome">A proposed prioritisation framework based on <Highlight>three explicit criteria</Highlight>.</Outcome>
          </Decision>

          <Decision id="understanding" eyebrow="Decision 03 · Communicating uncertainty" title="An alert is not a diagnosis.">
            <div className="cs-visual-group">
              <Figure image="heineken/diagnostics" alt="Conveyor 235 diagnostics, annotated: 1, the sensor trend; 2, the alert history; 3, the label “Root cause not yet confirmed”" />
              <Figure image="heineken/critical-alert" alt="Close-up of the motor overheating alert, marked critical, with “Root cause not yet confirmed” beside it" />
              <dl className="cs-evidence">
                <div><dt className="label">What the system detected</dt><dd>Motor overheating, flagged as critical</dd></div>
                <div><dt className="label">What remains unknown</dt><dd>Root cause not yet confirmed</dd></div>
                <div><dt className="label">What the engineer investigates</dt><dd>Sensor trend and previous alerts</dd></div>
              </dl>
              <p className="cs-small">Making uncertainty visible before an engineer acts.</p>
            </div>
            <Columns layout="text-outcome">
              <Reasoning
                problem="A rising temperature could indicate several different problems. Presenting a single explanation as certain could lead engineers towards the wrong intervention."
                judgement="I deliberately labelled the root cause as unconfirmed. I wanted engineers to examine the sensor readings, review previous alerts and exercise their own judgement before deciding how to respond."
              />
              <Outcome label="Design outcome">A <Highlight>clear distinction</Highlight> between a detected anomaly and a confirmed equipment fault.</Outcome>
            </Columns>
          </Decision>

          <Decision id="action" eyebrow="Decision 04 · Accountability and outcome verification" title="How do we know the intervention worked?">
            <div className="cs-visual-group">
              <Columns layout="pair">
                <div className="cs-question">
                  <h4>Was the work done on time?</h4>
                  <Figure image="heineken/completion" alt="30 of 36 scheduled jobs completed, 67% on time, 6 missed" sizes={half} />
                </div>
                <div className="cs-question">
                  <h4>Did the work resolve the issue?</h4>
                  <Figure image="heineken/effectiveness" alt="79% verified effective: 19 effective, 3 not effective, 2 inconclusive, 6 awaiting verification" sizes={half} />
                </div>
              </Columns>
              <Figure image="heineken/history-table" alt="Maintenance history table with separate columns for completion status and verification outcome" caption="Separating completed maintenance from verified results." />
            </div>
            <Columns layout="text-outcome">
              <Reasoning
                problem="A maintenance task could be marked as complete while the underlying equipment issue remained unresolved."
                judgement="I separated maintenance completion from effectiveness so engineers could check whether the intervention actually improved machine performance. I also accounted for cases where evidence was inconclusive or still pending."
              />
              <Outcome label="Design outcome">A completed task and a verified result became <Highlight>two distinct, visible outcomes</Highlight>.</Outcome>
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section
        compact
        id="oversight"
        title="Where should automation stop?"
        lead="I wanted the system to help engineers investigate risk without taking professional judgement out of their hands. That meant being deliberate about which responsibilities belonged to the system and which remained with people."
      >
        <div>
          <Image className="cs-oversight-art" src="/images/heineken/oversight.svg" alt="" width={1032} height={140} unoptimized />
          <table className="cs-responsibilities">
            <thead><tr><th scope="col">What the system supports</th><th scope="col">What engineers decide</th></tr></thead>
            <tbody>
              {responsibilities.map(([system, engineer]) => <tr key={system}><td>{system}</td><td>{engineer}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>

      <Section compact id="experience" title="From machine signals to meaningful decisions." intro="I brought monitoring, diagnostics, maintenance planning and verification together in an interactive prototype, exploring how engineers could investigate warnings, decide how to respond and review the results.">
        <ProductShowcase screens={screens} note="Interactive prototype using illustrative operational data." />
        <Recording poster="heineken/walkthrough" video="/videos/heineken.mp4" alt="Screen recording: an engineer opens the motor overheating alert, then reviews the diagnostics for Conveyor 235" caption="From a critical alert to the evidence behind it." />
      </Section>

      <Section compact id="impact" title="A research-led foundation for proactive maintenance.">
        <div className="cs-rows">
          <Row label="Judges’ feedback">
            <blockquote>“Good understanding and research of Condition Based Monitoring systems”</blockquote>
            <blockquote>“Dashboard very well designed.”</blockquote>
            <p className="cs-small">Qualitative feedback from the hackathon judges.</p>
          </Row>
        </div>
      </Section>

      <Section compact id="reflection" title="Designing for when the system gets it wrong.">
        <div className="cs-prose">
          <p>One question stayed with me throughout this project. What happens when the system raises a warning that turns out to be wrong?</p>
          <p>Repeated false alarms could make engineers dismiss future warnings, while excessive confidence in predictions could discourage independent investigation.</p>
          <p>I would take this further by testing how engineers respond when the evidence is incomplete, conflicting or incorrect.</p>
        </div>
        <div className="cs-next-tests">
          <h3>What I would test next</h3>
          <LinedRows rows={[
            ['01 — False alarms', 'Would repeated incorrect warnings cause engineers to dismiss a genuine risk?'],
            ['02 — Missing or conflicting data', 'Would engineers recognise when the available evidence was insufficient to make a decision?'],
            ['03 — Overreliance on automation', 'Would engineers challenge a system recommendation when their own expertise suggested otherwise?'],
          ]} />
        </div>
        <p className="cs-closing">I would measure success by whether engineers knew when to rely on the system and when to question it.</p>
      </Section>
    </>
  );
}
