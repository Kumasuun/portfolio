import { Columns, Decision, Facts, Figure, Labelled, LinedRows, Metrics, Note, Outcome, Reasoning, Recording, Section } from '@/components/case-study/blocks';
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
        <p className="cs-lead is-wide">An AI writing assistant that flags exclusionary wording, explains why and suggests alternatives. I designed and built it, then tested it with HR staff and against human judgement.</p>
        <div className="cs-metrics-block is-lined">
          <Metrics columns={4} items={[
            { value: '89%', text: 'false alarms after adding context, down from 98%' },
            { value: '139', text: 'live adverts tested against human reviewers' },
            { value: '8', text: 'HR professionals in usability testing' },
            { value: '123', text: 'bias terms across gender, disability, race and socio-economic status' },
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
          <Labelled label="The problem">My own experience of the job market made me question how wording discourages candidates before they apply. I wanted to help employers at the first point of contact: the advert.</Labelled>
          <Labelled label="My goal">Make inclusive writing easier, without making recruiters feel judged or taking decisions away from them.</Labelled>
        </Columns>
      </Section>

      <Section id="gaps" title="What existing tools missed" compact>
        <p className="cs-body is-gaps">I reviewed the research on coded language and analysed Textio, Applied and Gender Decoder. They catch overt gendered wording well, but three gaps stood out.</p>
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
            <Figure image="bias/dictionary-vs-bert" phoneImage="bias/dictionary-vs-bert-phone" alt="The dictionary flags “strong communication skills” and “benefits”. BERT correctly ignores “William H Brown” and “your opt-out will be invalid”, but still misreads “Oriental Food Technical Coordinator”." />
            <Columns layout="pair">
              <Figure image="bias/hybrid" alt="A submitted advert goes to both BERT and the lexicon, and their results combine into one response" sizes="(max-width: 599px) 100vw, 508px" />
              <Figure image="bias/false-alarms" alt="False-alarm rate: BERT 0.89, whole-word dictionary 0.95, deployed dictionary 0.98, TF-IDF–LR 0.99" sizes="(max-width: 599px) 100vw, 508px" />
            </Columns>
            <Columns layout="text-outcome">
              <Reasoning
                problem="A dictionary flags a word wherever it appears: “strong” in “strong communication skills”, even “fit” inside “benefits”."
                judgement="I paired dictionary matching with a BERT model that reads surrounding context, as two separate paths, so users always see exactly which words were matched."
              />
              <Outcome label="Design outcome" number={{ before: '98%', after: '89%', motion: 'nudge', caption: 'false alarms, a modest improvement' }}>
                Context helped, but modestly: false alarms fell from 98% to 89%.
              </Outcome>
            </Columns>
          </Decision>

          <Decision id="improvement" eyebrow="Decision 02" title="Encourage improvement, not blame">
            <Figure image="bias/fairness-index" phoneImage="bias/fairness-index-phone" alt="A list of flagged words becomes a Fairness Index with bars for gender inclusivity, equity of opportunity, cultural inclusivity and accessibility. Illustrative layout, not measured scores." />
            <Columns layout="text-outcome">
              <Reasoning
                problem="A list of flagged words can read as an accusation, which makes writers defensive instead of reflective."
                judgement="I used a Fairness Index that shows a bias-free percentage for each category, so detection reads as progress towards inclusion rather than a verdict."
              />
              <Outcome label="Design outcome">Testing led me to show <Highlight>how inclusive</Highlight> an advert is, not how biased.</Outcome>
            </Columns>
          </Decision>

          <Decision id="explainable" eyebrow="Decision 03" title="Make every recommendation explainable">
            <Figure image="bias/explained-flag" phoneImage="bias/explained-flag-phone" alt="A flagged term, “Assertive”, labelled with its bias category, a short reason and an inclusive alternative, with accept and dismiss actions" />
            <Columns layout="text-outcome">
              <Reasoning
                problem="People won’t trust or act on a flag they don’t understand."
                judgement="Each flag shows its bias category, a short reason and an inclusive alternative, instead of an unexplained AI decision."
              />
              <Outcome label="Design outcome">In testing, participants <Highlight>stopped to read the explanations</Highlight>, and asked for more context.</Outcome>
            </Columns>
          </Decision>

          <Decision id="assistant" eyebrow="Decision 04" title="An assistant, not an authority">
            <Recording poster="bias/walkthrough" video="/videos/bias-detection.mp4" alt="Screen recording: a job advert is checked and each suggested replacement is accepted, raising the score to 100% fair and inclusive" caption="The interactive high-fidelity prototype." />
            <Columns layout="text-outcome">
              <Reasoning
                problem="Some flagged terms are genuine job requirements. Only the writer knows the role."
                judgement="Every suggestion can be accepted or ignored. Nothing in the advert changes unless the writer chooses it."
              />
              <Outcome label="Design outcome"><Highlight>Keeping the writer in control</Highlight> proved essential.</Outcome>
            </Columns>
          </Decision>
        </div>
      </Section>

      <Section id="testing" title="Testing showed AI alone won’t fix over-flagging.">
        <LinedRows rows={[
          ['HR users', 'Eight HR professionals found it easy to use. Explanations helped them learn, but dense highlighting was hard to take in.'],
          ['The AI', 'Against human judgement on 139 live adverts, context cut false alarms from 98% to 89%. Still high: 133 adverts were longer than the model’s 256-token limit.'],
          ['Users asked for', 'A grouped summary of issues, more rewording options and deeper context for each flag.'],
          ['Not yet validated', 'Real hiring outcomes. This is an academic prototype, so I make no claims about them.'],
        ]} />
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
        <p className="cs-body is-muted">Knowing that now, I would:</p>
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
