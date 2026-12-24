import { Columns, Decision, Facts, Figure, Labelled, Metrics, Note, Recording, Section } from '@/components/case-study/blocks';
import { OutcomeNumber } from '@/components/case-study/OutcomeNumber';
import { Highlight } from '@/components/case-study/Highlight';
import type { ImageName } from '@/content/images';

const gaps: { image: ImageName; alt: string; title: string; text: string }[] = [
  { image: 'bias/gap-gender', alt: 'Of gender, disability, socio-economic and racial bias, only gender is covered', title: 'Gender only', text: 'Disability, socio-economic and racial bias were largely overlooked.' },
  { image: 'bias/gap-matching', alt: '“strong” flagged in “strong communication skills”, and “fit” flagged inside “benefits”', title: 'Surface-level matching', text: 'Words were judged without the context they appear in.' },
  { image: 'bias/gap-uk', alt: 'A large circle of mostly US training data barely overlapping a small UK circle', title: 'Not built for the UK', text: 'Mostly trained on US data, not UK hiring language or the Equality Act 2010.' },
];

const stages: { image: ImageName; title: string; steps: [string, string][] }[] = [
  { image: 'bias/stage-research', title: 'Research & Modelling', steps: [
    ['01 · Research', 'Literature review, competitive analysis of existing tools, and analysis of 50,000 UK job adverts.'],
    ['02 · Model', 'Built a bias dictionary of 123 words and phrases across gender, disability, race and socio-economic status.'],
  ] },
  { image: 'bias/stage-design', title: 'Design & Development', steps: [
    ['03 · Prototype', 'Designed in Figma for simplicity, accessibility and no information overload.'],
    ['04 · Build', 'Shipped a real-time editor in React with a NestJS and FastAPI back end.'],
  ] },
  { image: 'bias/stage-testing', title: 'Testing & Evaluation', steps: [
    ['05 · Test with users', 'Observed HR staff on set tasks, then ran surveys and thematic analysis.'],
    ['06 · Test the AI', 'Compared its flags with human judgement on 139 live adverts.'],
  ] },
];

export function BiasDetection() {
  return (
    <>
      <section id="overview" className="cs-overview">
        <p className="label">Case study · AI bias detection</p>
        <h1>Designing an AI writing assistant for more inclusive job adverts</h1>
        <p className="cs-lead is-wide">A tool that flags potentially exclusionary language in job adverts, explains why, and suggests alternatives. I designed and built it, tested it with HR staff, then tested the AI itself against human judgement.</p>
        <div className="cs-metrics-block is-lined">
          <Metrics columns={4} items={[
            { value: '17,741', text: 'UK job adverts cleaned to train the model' },
            { value: '139', text: 'live adverts tested against human reviewers' },
            { value: '8', text: 'HR professionals in usability testing' },
            { value: '84%', text: 'final-year project grade' },
          ]} />
        </div>
        <Facts columns={4} lined={false} items={[
          ['Role', 'Product Designer & AI Developer'],
          ['Project', 'Research project'],
          ['Scope', 'Research, UX design, development, evaluation'],
          ['Tools', 'Figma, React, NestJS, BERT'],
        ]} />
        <Figure image="bias/editor" alt="Job advert editor with flagged terms, four Fairness Index scores and suggested replacements" caption="The editor: flagged terms, the Fairness Index and suggestions in one view." />
      </section>

      <Section id="challenge" title="Exclusion can begin before a candidate applies" wide>
        <Figure image="bias/journey" phoneImage="bias/journey-phone" alt="A job advert with flagged words leads either to applying, then screening, interview and hiring, or to deciding not to apply. This project acts on the advert." />
        <Columns layout="halves">
          <Labelled label="The problem">My own experience of the job market made me ask how recruitment wording can discourage candidates before they ever apply. Rather than addressing bias later in hiring, I wanted to support employers at the first point of contact: the job advert.</Labelled>
          <Labelled label="My goal">Make inclusive writing easier, without making recruiters feel judged or taking decisions away from them.</Labelled>
        </Columns>
      </Section>

      <Section id="gaps" title="What existing tools missed" compact>
        <p className="cs-body is-gaps">Before designing, I reviewed the research on coded language and analysed tools employers already use: Textio, Applied and Gender Decoder. They catch overt gendered wording well, but in my analysis three gaps stood out.</p>
        <ul className="cs-gaps">
          {gaps.map((gap) => (
            <li key={gap.title}>
              <Figure image={gap.image} alt={gap.alt} sizes="(max-width: 599px) 100vw, 333px" />
              <h3>{gap.title}</h3>
              <p>{gap.text}</p>
            </li>
          ))}
        </ul>
        <p className="cs-body is-strong">So I designed for several types of bias, for context, and for UK job adverts.</p>
      </Section>

      <Section id="process" title="How I worked" compact>
        <ol className="cs-stages">
          {stages.map((stage) => (
            <li key={stage.title}>
              <Figure image={stage.image} alt="" sizes="(max-width: 599px) 100vw, 240px" />
              <div>
                <h3>{stage.title}</h3>
                <div className="cs-stage-steps">
                  {stage.steps.map(([step, text]) => <div key={step}><h4>{step}</h4><p>{text}</p></div>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="decisions" title="Four decisions that shaped the product" compact>
        <div className="cs-decisions is-close">
          <Decision id="context" eyebrow="Decision 01" title="Bias depends on context, not just keywords">
            <Columns layout="text-visual">
              <div className="cs-reasoning">
                <Labelled label="The problem">A dictionary flags a word wherever it appears: “strong” in “strong communication skills”, even “fit” inside “benefits”.</Labelled>
                <Labelled label="My judgement">Pair dictionary matching with a BERT model that reads surrounding context, as two separate paths, so users always see exactly which words were matched.</Labelled>
              </div>
              <Figure image="bias/hybrid" alt="A submitted advert goes to both BERT and the lexicon, and their results combine into one response" sizes="(max-width: 1099px) 100vw, 600px" />
            </Columns>
            <Figure image="bias/dictionary-vs-bert" phoneImage="bias/dictionary-vs-bert-phone" alt="The dictionary flags “strong communication skills” and “benefits”. BERT correctly ignores “William H Brown” and “your opt-out will be invalid”, but still misreads “Oriental Food Technical Coordinator”." />
            <div className="cs-rule">
              <Columns layout="visual-text">
                <Figure image="bias/false-alarms" alt="False-alarm rate: BERT 0.89, whole-word dictionary 0.95, deployed dictionary 0.98, TF-IDF–LR 0.99" sizes="(max-width: 1099px) 100vw, 600px" />
                <div className="cs-stack is-close">
                  <OutcomeNumber before="98%" after="89%" motion="nudge">false alarms, a modest improvement</OutcomeNumber>
                  <Labelled label="Outcome">Testing on 139 live adverts showed context helped, but modestly: false alarms fell from <strong>98%</strong> to <strong>89%</strong>. BERT correctly ignored “William H Brown” (a company name) and “your opt-out will be invalid”, but still misread “Oriental Food Technical Coordinator”.</Labelled>
                  <p className="cs-body is-strong">What it taught me: AI alone won’t fix over-flagging. The interface has to help people judge.</p>
                </div>
              </Columns>
            </div>
          </Decision>

          <Decision id="improvement" eyebrow="Decision 02" title="Encourage improvement, not blame">
            <Columns layout="halves">
              <Labelled label="The problem">A list of flagged words can read as an accusation, which makes writers defensive instead of reflective.</Labelled>
              <Labelled label="My judgement">A Fairness Index shows a bias-free percentage for each category, so detection reads as progress towards inclusion rather than a verdict.</Labelled>
            </Columns>
            <Figure image="bias/fairness-index" phoneImage="bias/fairness-index-phone" alt="A list of flagged words becomes a Fairness Index with bars for gender inclusivity, equity of opportunity, cultural inclusivity and accessibility. Illustrative layout, not measured scores." />
            <div className="cs-rule">
              <Labelled label="Outcome">Testing pushed this further: I changed the score from how biased an advert was to <Highlight>how inclusive it is</Highlight> (Iteration 2, below).</Labelled>
            </div>
          </Decision>

          <Decision id="explainable" eyebrow="Decision 03" title="Make every recommendation explainable">
            <Figure image="bias/explained-flag" phoneImage="bias/explained-flag-phone" alt="A flagged term, “Assertive”, labelled with its bias category, a short reason and an inclusive alternative, with accept and dismiss actions" />
            <Columns layout="thirds">
              <Labelled label="The problem">People won’t trust or act on a flag they don’t understand.</Labelled>
              <Labelled label="My judgement">Each flag shows its bias category, a short reason and an inclusive alternative, instead of an unexplained AI decision.</Labelled>
              <Labelled label="Outcome">In testing, participants <Highlight>stopped to read the explanations</Highlight> rather than skipping past them, and asked for even more context.</Labelled>
            </Columns>
          </Decision>

          <Decision id="assistant" eyebrow="Decision 04" title="An assistant, not an authority">
            <Recording poster="bias/walkthrough" video="/videos/bias-detection.mp4" alt="Screen recording: a job advert is checked and each suggested replacement is accepted, raising the score to 100% fair and inclusive" caption="The interactive high-fidelity prototype." />
            <Columns layout="thirds">
              <Labelled label="The problem">Some flagged terms are genuine job requirements. Only the writer knows the role.</Labelled>
              <Labelled label="My judgement">Every suggestion can be accepted or ignored. Nothing in the advert changes unless the writer chooses it.</Labelled>
              <Labelled label="Outcome"><Highlight>Keeping people in control</Highlight> proved essential once testing showed how often the AI flags acceptable wording.</Labelled>
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section id="feedback" title="What HR users told me">
        <p className="cs-body is-muted">Eight HR professionals completed the same tasks in observed sessions, then a post-task survey. I grouped their responses into themes.</p>
        <div className="cs-themes">
          <Note title="Easy to use" text="Described as “smooth”, “clear” and “easy to navigate”. Observed sessions showed few navigation mistakes." />
          <Note title="Explanations helped" text="Knowing why a term was flagged helped people learn, not just fix the advert." />
          <Note title="Too much at once" text="Dense highlighting was hard to take in, and some replacements read awkwardly in the sentence." />
          <Note title="What they asked for" text="A grouped summary of issues, more rewording options and deeper context for each flag." />
        </div>
      </Section>

      <Section id="changes" title="What I changed after testing">
        <p className="cs-body is-muted">Two changes went straight into the product.</p>
        <div className="cs-decisions is-iterations">
          <Decision eyebrow="Iteration 1" title="A narrower text column">
            <Columns layout="halves">
              <Labelled label="What I observed">In sessions, participants’ eyes darted from one side of the wide text area to the other. Long lines made it hard to keep their place while reading the advert.</Labelled>
              <Labelled label="What I changed">I reduced the width of the text area, so lines are shorter and easier to follow.</Labelled>
            </Columns>
            <Columns layout="pair">
              <Figure image="bias/column-wide" alt="Before: the job advert set in a wide column with long lines" sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="bias/column-narrow" alt="After: the job advert set in a narrower column with shorter lines" sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
          </Decision>
          <Decision eyebrow="Iteration 2" title="From “% biased” to “% fair & inclusive”">
            <Figure image="bias/score-reframed" phoneImage="bias/score-reframed-phone" alt="The score changes from “9% bias” to “91% fair and inclusive”, with a Fairness Index and a suggested replacement" />
            <Columns layout="halves">
              <Labelled label="What I observed">Showing how biased an advert was put the focus on failure, the defensive reaction this tool was meant to avoid.</Labelled>
              <Labelled label="What I changed">I reframed the score to show how inclusive the advert is, so the same result reads as <Highlight>progress to build on</Highlight>.</Labelled>
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section id="reflection" title="Reflection: what I’d do differently">
        <p className="cs-body is-muted">Users’ “too much highlighting” and the AI’s 89% false-alarm rate turned out to be the same problem seen from two sides. Knowing that now, I would:</p>
        <div className="cs-reflections">
          <Note emphasis title="Show fewer, higher-confidence flags" text="Put what most likely matters first, so reviewing stays manageable." />
          <Note emphasis title="Lead with a grouped summary" text="Issues by category before individual highlights, as users asked." />
          <Note emphasis title="Read the whole advert" text="133 of 139 adverts were longer than the model’s 256-token limit, so it missed the end." />
          <Note emphasis title="Explain the score" text="Show how the Fairness Index is calculated, so users can trust it." />
          <Note emphasis title="Not rely on colour alone" text="Colour-coded categories can exclude people with colour vision deficiencies. Add labels and icons too." />
        </div>
      </Section>

      <Section id="closing" title="An inclusive tool must itself be inclusive">
        <p className="cs-body is-muted">Responsible AI design isn’t about the model always being right. It’s about helping people understand, question and confidently decide. This is an academic prototype, so I make no claims about real hiring outcomes.</p>
      </Section>
    </>
  );
}
