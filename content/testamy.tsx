import { Columns, Decision, Facts, Figure, Metrics, Outcome, Reasoning, Recording, Row, Section } from '@/components/case-study/blocks';

export function Testamy() {
  return (
    <>
      <section id="overview" className="cs-overview">
        <p className="label">Case study · Testamy</p>
        <h1>Making AI-powered hiring more human.</h1>
        <p className="cs-lead is-full">Led the design of an AI recruitment platform that balances hiring efficiency with candidate trust, transparency and control.</p>
        <div className="cs-metrics-block">
          <p className="label">Headline impact</p>
          <Metrics items={[
            { value: '20,000+', text: 'candidate signups in the first 6 months' },
            { value: '300', text: 'candidate payments in the first month' },
            { value: '0%', text: 'wrong-account signups during a reported 60-day period' },
          ]} />
        </div>
        <Facts items={[
          ['Role', 'Lead Product Designer'],
          ['Timeline', '2024–2026'],
          ['Industry', 'AI and recruitment'],
          ['Scope', 'Product strategy, discovery, end-to-end design'],
          ['Status', 'Shipped'],
        ]} />
        <Figure image="testamy/dashboard" alt="Testamy candidate dashboard with activity counts, ways to improve, weekly progress and upcoming events" caption="The candidate dashboard: where applications, tests and results come together." />
      </section>

      <Section id="challenge" title="Two sides of hiring. Unequal control.">
        <Facts items={[
          ['Employers needed', 'Efficiency'],
          ['Shared value', 'Trust and transparency'],
          ['Candidates needed', 'Flexibility, clarity and control'],
        ]} />
        <Row label="The problem">
          <p>Testamy set out to simplify recruitment through AI-powered screening, assessments and interviews. But while employers needed efficiency, candidates needed flexibility, clarity and greater control over decisions affecting their livelihoods.</p>
          <p>My challenge was to ensure that automation improved recruitment without compromising the human experience.</p>
        </Row>
        <Row label="My contribution">
          <p>As lead designer, I shaped product direction, authored requirements and led discovery, design and iteration through to delivery.</p>
        </Row>
        <Row label="How we learned">
          <p>Usability testing, interviews, surveys, and support enquiries informed continuous product improvements.</p>
        </Row>
      </Section>

      <Section id="decisions" title="Four decisions that shaped the product" intro="The problem, my judgement, and the outcome.">
        <div className="cs-decisions">
          <Decision id="intent" eyebrow="Decision 01" title="Internal logic didn’t match candidate behaviour.">
            <Columns layout="pair">
              <Figure image="testamy/signup-before" alt="Original sign-up asking people to choose between job applicant and employer" caption="Before: one entry point for everyone." sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="testamy/signup-after" alt="New candidate sign-up with a link to switch to employer" caption="After: separate candidate and employer journeys." sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
            <Reasoning
              wide
              problem="Candidates were registering as employers by mistake, and support categories were read differently from how the business intended."
              judgement="I separated the candidate and employer journeys and organised support categories around what users were trying to do, not internal classifications."
            />
            <Outcome number={{ before: '15%', after: '0%', motion: 'drop' }}>Wrong-account signups after separating the journeys, in the 3 months post-update.</Outcome>
          </Decision>

          <Decision id="ai-assists" eyebrow="Decision 02" title="AI’s attempt to help had become frustrating.">
            <Columns layout="visual-text">
              <Figure image="testamy/interview" alt="AI interview in progress with progress steps, a timer and an “I am done” button" caption="The interview, with three deliberate limits: informed consent first, two follow-ups at most, recovery after failure." sizes="(max-width: 1099px) 100vw, 600px" />
              <div className="cs-stack">
                <Reasoning
                  problem="Candidates found repetitive AI interview questions frustrating."
                  judgement="Candidate feedback was divided. Some valued the opportunity to elaborate, while others found repeated questions frustrating. I capped AI follow-ups at two to balance interview depth with candidate comfort. I also introduced informed consent and assessment recovery, while keeping hiring decisions in human hands."
                />
                <Outcome number={{ after: '70%', motion: 'settle' }}>of surveyed candidates preferred fewer AI follow-ups.</Outcome>
              </div>
            </Columns>
          </Decision>

          <Decision id="clarity" eyebrow="Decision 03" title="Giving candidates answers before they had to ask.">
            <Columns layout="pair">
              <Figure image="testamy/applications-before" alt="Legacy grid of job applications showing only the date applied" caption="Before: legacy list of job applications." sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="testamy/applications-after" alt="Redesigned applications with a status, a timeline and the next step on each card" caption="Where am I in the process, and what happens next." sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
            <Columns layout="text-outcome">
              <Reasoning
                problem="Candidates contacted support to find out their status, missed important emails, and sometimes bypassed Testamy to contact employers after distressing rejection messages."
                judgement="I mapped the candidate journey to identify what information candidates needed and when, without overwhelming them or leaving them uncertain. I brought email updates into the app to encourage engagement, personalised communications and introduced feedback deadlines to prevent indefinite waiting."
              />
              <Outcome number={{ before: '75%', after: '35%', motion: 'sink' }}>of support enquiries related to candidate uncertainty. Candidates still contacted employers directly.</Outcome>
            </Columns>
          </Decision>

          <Decision id="value" eyebrow="Decision 04" title="Balancing monetisation with candidate trust." spaced>
            <Columns layout="pair">
              <Figure image="testamy/results-before" alt="Original screen offering results for five dollars with no context" caption="Before: an immediate paid-results prompt." sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="testamy/results-after" alt="Application insights screen listing what the report includes before asking for payment" caption="After: reconsidered timing, ₦1,000 price. Insights locked screen." sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
            <Columns layout="text-outcome">
              <Reasoning
                problem="Candidate Insights launched without a single purchase. It was unclear whether candidates found it too expensive or simply didn’t see enough value in it."
                judgement="The team agreed to lower the price, but I felt timing mattered too. I suggested testing where and when we introduced the offer, so candidates could better understand its value when it was most relevant to them."
              />
              <Outcome number={{ before: '0', after: '300', motion: 'jump' }}>Payments post-update</Outcome>
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section id="experience" title="An experience built around the candidate.">
        <Recording poster="testamy/walkthrough" video="/videos/testamy.mp4" alt="Screen recording: a candidate reads the test instructions, gives consent and completes three test modules" caption="Dashboard, interview and results as one connected candidate journey." />
      </Section>

      <Section id="reflection" title="Efficiency should never come at the expense of humanity.">
        <div className="cs-prose">
          <p>Designing Testamy reinforced my belief that responsible AI is not simply about what technology can do, but how thoughtfully we introduce it into people’s lives.</p>
          <p>The strongest product decisions considered customer outcomes, commercial sustainability and human accountability together.</p>
          <div>
            <p className="label">What I would explore next</p>
            <p>Long-term candidate engagement, the usefulness of AI-generated feedback and the fairness of assessment outcomes.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
