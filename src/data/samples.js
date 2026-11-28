export const SAMPLES = [
  {
    id: 'cognitive-psychology',
    label: 'Cognitive Psychology',
    blurb: 'Memory systems, encoding, and why practice tests beat re-reading.',
    minutes: 12,
    notes: `Cognitive Psychology — Memory, Encoding, and Retrieval

## The modal model
Atkinson and Shiffrin described memory as three stores. Sensory memory holds a raw copy of what you just saw or heard for less than a second. Short-term memory keeps a handful of items alive through attention and rehearsal. Long-term memory stores information for days or decades once it has been encoded.

**Modal model**: A three-store account of memory: sensory memory, short-term memory, and long-term memory.

## Working memory
Baddeley replaced the idea of a single short-term box with working memory, a workspace you use while thinking. The phonological loop stores and rehearses speech-based information, which is why silently repeating a phone number helps for a few seconds. The visuospatial sketchpad holds images and spatial layouts, such as a diagram you are rotating in your head. The central executive directs attention, switches tasks, and stops irrelevant information from crowding the workspace. The episodic buffer binds verbal and visual traces into a single episode that can be linked to long-term memory.

**Phonological loop**: The working-memory subsystem that briefly stores and rehearses sound-based information.
**Visuospatial sketchpad**: The working-memory subsystem that holds visual images and spatial relationships.
**Central executive**: The attentional controller that allocates resources, switches tasks, and inhibits distraction.
**Episodic buffer**: A limited workspace that binds verbal, visual, and long-term information into one episode.

## Encoding and levels of processing
Encoding is not a photocopy. Craik and Lockhart's levels-of-processing account says that deep, meaningful processing leaves a more durable trace than shallow processing of looks or sound. Elaboration — asking why a fact is true, linking it to an example, or explaining it in your own words — outperforms highlighting the same sentence. Divided attention during study sharply reduces later recall because the central executive never fully encodes the material.

**Levels of processing**: The claim that deeper, semantic encoding produces better long-term memory than shallow encoding.
**Elaboration**: Encoding a new idea by connecting it to meaning, examples, or prior knowledge.

## Retrieval
A memory can be stored and still be unreachable. Tulving's encoding specificity principle says retrieval succeeds when the cues at test overlap the cues present at encoding. Context, mood, and even the wording of a question can act as cues. This is why a fact practiced only by re-reading in one notebook can vanish in an exam hall that supplies different cues.

**Encoding specificity**: Retrieval is best when study cues and test cues match.

## Practice that changes memory
The testing effect is the finding that retrieving information from memory strengthens it more than restudying the same material. Roediger and Karpicke showed that students who took practice tests remembered more a week later than students who spent the same time re-reading. The spacing effect says that reviews spread over time beat the same number of reviews crammed together, because each successful retrieval after a little forgetting rebuilds the trace. Ebbinghaus mapped a forgetting curve: retention drops quickly at first, then levels off. Spaced retrieval interrupts that drop.

**Testing effect**: Retrieval practice produces more durable learning than an equal amount of restudy.
**Spacing effect**: Practice distributed across time leads to better retention than massed practice.
**Forgetting curve**: Ebbinghaus's finding that unrehearsed memories drop steeply soon after learning, then decline more slowly.

## Why forgetting happens
Decay is the idea that traces fade with time. Interference is usually the stronger classroom explanation: proactive interference occurs when old learning blocks new learning, and retroactive interference occurs when new learning blocks old learning. Similar topics studied back to back, such as two theories with swapped names, are especially vulnerable.

**Proactive interference**: Older memories interfere with the learning or recall of newer ones.
**Retroactive interference**: Newer memories interfere with the recall of older ones.

## Schemas and metacognition
Bartlett showed that remembering is reconstructive. People use schemas — organized knowledge structures — to fill gaps, which means they may confidently recall details that fit the schema but were never presented. Metacognition is knowledge about your own learning. Judgments of learning made right after study are often fooled by the fluency illusion: text that feels easy to read is judged as learned even when it cannot be recalled later. Delaying the judgment, or attempting retrieval, gives a more accurate signal of what still needs work.

**Schema**: An organized knowledge structure that guides comprehension and can distort reconstructive memory.
**Fluency illusion**: Mistaking easy processing while reading for evidence that the material has been learned.
`,
    study: {
      title: 'Memory, encoding, and retrieval',
      subject: 'Cognitive psychology',
      summary: {
        overview:
          'Memory is an active system: attention selects what enters working memory, meaningful encoding builds a durable trace, and retrieval cues decide whether you can actually use it on exam day. Practice tests and spaced review outperform re-reading because they train the act of retrieval itself.',
        bullets: [
          { text: 'The modal model separates sensory memory, short-term memory, and long-term memory. Attention and rehearsal move information between them.', tag: 'concept' },
          { text: 'Working memory is a workspace, not a storage bin: a phonological loop, a visuospatial sketchpad, a central executive, and an episodic buffer.', tag: 'concept' },
          { text: 'Deep, elaborative encoding — examples, “why” questions, explanations in your own words — beats shallow reading of the same words.', tag: 'process' },
          { text: 'Encoding specificity means a memory is easiest to recover when test cues resemble the cues present while you studied.', tag: 'concept' },
          { text: 'The testing effect: a practice quiz produces better week-later retention than spending the same time re-reading.', tag: 'evidence' },
          { text: 'The spacing effect and Ebbinghaus’s forgetting curve both argue for reviews after a little forgetting, not one long cram session.', tag: 'evidence' },
          { text: 'Similar topics interfere. Proactive interference is old blocking new; retroactive interference is new blocking old.', tag: 'process' },
          { text: 'Schemas make memory reconstructive, and the fluency illusion makes easy reading feel like mastery when recall would fail.', tag: 'concept' },
        ],
        takeaways: [
          { label: 'Core idea', tone: 'flow', text: 'You do not store a photocopy of a lecture. You encode a trace, then you have to retrieve it.' },
          { label: 'Remember', tone: 'good', text: 'Retrieval practice plus spacing beats highlighting and re-reading for delayed exams.' },
          { label: 'Watch for', tone: 'warn', text: 'Similar theories studied together invite interference. Separate them with contrasting examples.' },
          { label: 'Common mix-up', tone: 'bad', text: 'Feeling fluent while rereading is not evidence you can recall the idea without the page.' },
        ],
        vocabulary: [
          { term: 'Phonological loop', definition: 'Working-memory subsystem that briefly stores and rehearses speech-based information.' },
          { term: 'Visuospatial sketchpad', definition: 'Working-memory subsystem that holds images and spatial layouts.' },
          { term: 'Central executive', definition: 'Attentional controller that switches tasks and inhibits distraction.' },
          { term: 'Encoding specificity', definition: 'Retrieval succeeds when study cues and test cues overlap.' },
          { term: 'Testing effect', definition: 'Practicing retrieval strengthens memory more than restudying.' },
          { term: 'Spacing effect', definition: 'Distributed practice beats the same practice massed into one session.' },
          { term: 'Proactive interference', definition: 'Older learning blocks newer learning.' },
          { term: 'Fluency illusion', definition: 'Mistaking easy reading for evidence that material has been learned.' },
        ],
      },
      flashcards: [
        { front: 'What are the three stores in the Atkinson–Shiffrin modal model?', back: 'Sensory memory (a brief raw copy), short-term memory (a few items kept alive by attention and rehearsal), and long-term memory (durable storage after encoding).', hint: 'Sensory, short-term, long-term' },
        { front: 'What does the phonological loop do?', back: 'It briefly stores and rehearses sound-based information, such as silently repeating a phone number or a definition.', hint: 'Sound and speech' },
        { front: 'How is the visuospatial sketchpad different from the phonological loop?', back: 'The sketchpad holds visual images and spatial layouts. The phonological loop holds speech-based information. They can operate at once under the central executive.', hint: 'Images versus sounds' },
        { front: 'What is the central executive?', back: 'The attentional controller of working memory. It allocates resources, switches tasks, and inhibits irrelevant information.', hint: 'Not a storage system' },
        { front: 'What does levels of processing predict?', back: 'Craik and Lockhart: deep semantic encoding leaves a more durable memory than shallow encoding of appearance or sound.', hint: 'Deep versus shallow' },
        { front: 'State the encoding specificity principle.', back: 'Tulving: retrieval is most likely when cues at test overlap cues that were present during encoding. Context and wording both count.', hint: 'Cue overlap' },
        { front: 'What is the testing effect, and who demonstrated the delayed benefit?', back: 'Retrieving information strengthens it more than restudy. Roediger and Karpicke found practice tests beat re-reading on a test a week later.', hint: 'Retrieval practice' },
        { front: 'How do the spacing effect and the forgetting curve fit together?', back: 'Ebbinghaus showed unrehearsed memory drops steeply, then slows. Spacing reviews across that drop forces effortful retrieval and improves long-term retention.', hint: 'Ebbinghaus' },
        { front: 'Contrast proactive and retroactive interference.', back: 'Proactive: old memories block new ones. Retroactive: new memories block old ones. Similar material studied back to back is high risk.', hint: 'Old vs new' },
        { front: 'Why can a confident memory still be wrong?', back: 'Bartlett: remembering is reconstructive. Schemas fill gaps with details that fit prior knowledge, even when those details were never presented.', hint: 'Schemas' },
        { front: 'What is the fluency illusion?', back: 'A metacognitive error: material that is easy to read feels learned, so judgments of learning made right after study overestimate later recall.', hint: 'Easy is not learned' },
        { front: 'Why does divided attention hurt lecture learning?', back: 'The central executive has limited capacity. If attention is split, the material is never deeply encoded, so later cues have little to retrieve.', hint: 'Encoding failure' },
      ],
      quiz: [
        { level: 'easy', question: 'Which working-memory part rehearses a definition you repeat silently?', choices: ['Phonological loop', 'Visuospatial sketchpad', 'Procedural memory', 'Sensory register only'], answerIndex: 0, explanation: 'Silent repetition is articulatory rehearsal inside the phonological loop. The sketchpad handles images and space, and procedural memory is a long-term skill system.' },
        { level: 'easy', question: 'According to levels of processing, which study act should leave the stronger trace?', choices: ['Explaining why the idea is true, in your own words', 'Copying the sentence in a colored pen', 'Reading the heading aloud once', 'Staring at the bold words'], answerIndex: 0, explanation: 'Elaborative, semantic processing is deep encoding. Color, sound, and staring at type are shallower and usually produce weaker delayed recall.' },
        { level: 'medium', question: 'A student can recite a list in the library where they studied it, then blanks in the exam room. Which principle fits best?', choices: ['Encoding specificity', 'The forgetting curve only measures IQ', 'Retroactive interference from sleep', 'The visuospatial sketchpad is full'], answerIndex: 0, explanation: 'Encoding specificity says retrieval depends on overlap between study cues and test cues. A changed room removes context cues even when the trace exists.' },
        { level: 'medium', question: 'Roediger and Karpicke’s testing-effect result is best summarized as:', choices: ['Practice tests beat extra re-reading on a delayed test', 'Re-reading always doubles week-later recall', 'Highlighting equals retrieval practice', 'Cramming removes the forgetting curve'], answerIndex: 0, explanation: 'Students who retrieved the material remembered more a week later than students who restudied for the same amount of time.' },
        { level: 'medium', question: 'You learned Theory A yesterday. Today Theory B will not stick, and you keep writing Theory A’s definition. This is:', choices: ['Proactive interference', 'Retroactive interference', 'The fluency illusion', 'A sensory-memory failure'], answerIndex: 0, explanation: 'Proactive interference is older learning blocking newer learning. Retroactive would be the new theory blocking the old one.' },
        { level: 'hard', question: 'Which statement is NOT supported by this lecture?', choices: ['Schemas can add details that were never presented', 'Spacing reviews after some forgetting improves retention', 'Easy reading is reliable proof the idea is mastered', 'The central executive directs attention but stores little itself'], answerIndex: 2, explanation: 'The fluency illusion is the trap: easy reading feels like mastery. The lecture says delayed retrieval, not reading fluency, is the better signal.' },
        { level: 'hard', question: 'A learner studies two similar memory models in one sitting and later swaps their names. The best pair of explanations is:', choices: ['Interference plus similar cues', 'Sensory memory lasted too long', 'The spacing effect removed the traces', 'Elaboration made the names interchangeable'], answerIndex: 0, explanation: 'Similar material creates interference, and overlapping cues make the wrong trace come to mind. Spacing and elaboration are remedies, not causes.' },
        { level: 'hard', question: 'Which revision plan best matches the spacing effect and the testing effect together?', choices: ['Short retrieval sessions across several days', 'One long reread the night before', 'Copying notes in a new font', 'Reviewing only the sentences that feel fluent'], answerIndex: 0, explanation: 'Distributed retrieval practice combines both findings. Massed rereading and fluency-based review are the habits the lecture warns against.' },
      ],
    },
  },
  {
    id: 'macroeconomics',
    label: 'Macroeconomics',
    blurb: 'GDP, inflation, multipliers, and how policy moves aggregate demand.',
    minutes: 12,
    notes: `Macroeconomics — Output, Prices, and Policy

## Measuring the economy
Gross domestic product is the market value of all final goods and services produced within a country in a period. The expenditure approach writes GDP as C + I + G + NX: consumption, investment, government purchases, and net exports. Intermediate goods are excluded so a tire sold to a carmaker is not counted twice. Nominal GDP is measured in current prices. Real GDP is measured in constant prices, so it tracks quantity rather than inflation.

**Gross domestic product**: Market value of final goods and services produced inside a country during a period.
**Real GDP**: GDP valued at constant prices, used to compare output across time.
**Nominal GDP**: GDP valued at the prices of the year in which it is produced.

## Prices and interest
The consumer price index tracks the cost of a fixed basket of goods bought by a typical household. The inflation rate is the percent change in that price level. The Fisher equation says the nominal interest rate is approximately the real interest rate plus expected inflation. A loan can look expensive in nominal terms and still be cheap in real terms if inflation is high.

**Consumer price index**: A measure of the price of a fixed household basket, used to track inflation.
**Fisher equation**: Nominal interest rate ≈ real interest rate + expected inflation.

## Unemployment
The unemployment rate is unemployed workers divided by the labor force. Frictional unemployment is short-term job search. Structural unemployment is a mismatch of skills or location. Cyclical unemployment rises in recessions when demand for labor falls, and it is the part policy tries to shrink. People who have stopped looking are out of the labor force, so they are not counted as unemployed.

**Frictional unemployment**: Short-term unemployment while workers search or switch jobs.
**Structural unemployment**: Unemployment from a lasting mismatch between workers and jobs.
**Cyclical unemployment**: Unemployment caused by a downturn in economy-wide demand.

## Aggregate demand and supply
Aggregate demand slopes downward: a higher price level reduces real balances, raises interest rates, and can reduce net exports. In the short run, aggregate supply slopes upward because some prices and wages are sticky, so a higher price level raises output. In the long run, output returns to potential GDP, set by labor, capital, and technology, and the long-run supply curve is vertical.

**Aggregate demand**: The total quantity of output demanded at each price level.
**Potential GDP**: The output an economy can sustain when resources are fully employed at normal intensity.

## The multiplier
Households spend a fraction of extra income and save the rest. That fraction is the marginal propensity to consume. A rise in autonomous spending raises income, which raises consumption again, so the total change in GDP is larger than the first injection. A simple spending multiplier is 1 / (1 − MPC). If the MPC is 0.8, the multiplier is 5. Taxes, imports, and rising interest rates make the real-world multiplier smaller.

**Marginal propensity to consume**: The fraction of an extra dollar of income that households spend.
**Spending multiplier**: The factor by which a change in autonomous spending changes equilibrium GDP.

## Fiscal and monetary policy
Expansionary fiscal policy — higher government purchases or lower taxes — shifts aggregate demand right and can close a recessionary gap. If the economy is already at potential, the same shift mostly raises the price level. Government borrowing can raise interest rates and crowd out private investment. A central bank conducts expansionary monetary policy by buying bonds in open market operations, which increases bank reserves, lowers the policy interest rate, encourages borrowing, and also shifts aggregate demand right.

**Crowding out**: Government borrowing raises interest rates and reduces private investment.
**Open market operations**: Central-bank purchases or sales of government bonds that change bank reserves and interest rates.

## Two famous relationships
The short-run Phillips curve shows a temporary tradeoff: lower unemployment often comes with higher inflation when the economy runs hot. The long-run Phillips curve is vertical at the natural rate of unemployment, because expectations adjust and there is no permanent tradeoff. The quantity theory of money, MV = PY, says that with stable velocity and output near potential, sustained money growth shows up as inflation.

**Phillips curve**: A short-run inverse relation between unemployment and inflation that disappears in the long run.
**Quantity theory of money**: MV = PY. With stable velocity, money growth beyond real output becomes inflation.
`,
    study: {
      title: 'Output, prices, and policy',
      subject: 'Macroeconomics',
      summary: {
        overview:
          'Macroeconomics tracks real output, the price level, and jobs, then asks how fiscal and monetary policy shift aggregate demand. Nominal figures can mislead: real GDP, real interest rates, and expected inflation are the quantities that tell you whether the economy is actually growing or merely more expensive.',
        bullets: [
          { text: 'GDP = C + I + G + NX, counting final goods only so intermediate sales are not double-counted.', tag: 'concept' },
          { text: 'Real GDP holds prices constant. Nominal GDP mixes output changes with inflation.', tag: 'concept' },
          { text: 'Fisher: nominal interest ≈ real interest + expected inflation. High inflation can make a high nominal rate cheap in real terms.', tag: 'process' },
          { text: 'Frictional and structural unemployment persist at potential output. Cyclical unemployment is the recession piece.', tag: 'concept' },
          { text: 'Short-run aggregate supply slopes up because some wages and prices are sticky. Long-run supply is vertical at potential GDP.', tag: 'process' },
          { text: 'With an MPC of 0.8 the simple spending multiplier is 5, but taxes, imports, and crowding out shrink it.', tag: 'evidence' },
          { text: 'Bond purchases by the central bank add reserves, lower the policy rate, and shift aggregate demand right.', tag: 'process' },
          { text: 'The short-run Phillips curve trades unemployment against inflation. In the long run the curve is vertical at the natural rate.', tag: 'concept' },
        ],
        takeaways: [
          { label: 'Core idea', tone: 'flow', text: 'Separate real output from the price level before you judge growth, rates, or policy.' },
          { label: 'Remember', tone: 'good', text: 'Multiplier = 1 / (1 − MPC) in the simple model. Leakages make the actual multiplier smaller.' },
          { label: 'Watch for', tone: 'warn', text: 'Fiscal expansion near potential crowds out investment and shows up mainly as inflation.' },
          { label: 'Common mix-up', tone: 'bad', text: 'The Phillips tradeoff is short-run. Expectations adjust, so it is not a permanent menu of choices.' },
        ],
        vocabulary: [
          { term: 'Real GDP', definition: 'Output valued at constant prices, so inflation is not mistaken for growth.' },
          { term: 'Fisher equation', definition: 'Nominal interest rate ≈ real interest rate + expected inflation.' },
          { term: 'Cyclical unemployment', definition: 'Joblessness caused by weak economy-wide demand in a downturn.' },
          { term: 'Potential GDP', definition: 'Sustainable output when resources are employed at normal intensity.' },
          { term: 'Marginal propensity to consume', definition: 'The share of an extra dollar of income that is spent.' },
          { term: 'Crowding out', definition: 'Public borrowing lifts interest rates and displaces private investment.' },
          { term: 'Open market operations', definition: 'Central-bank bond trades that change reserves and the policy rate.' },
          { term: 'Quantity theory', definition: 'MV = PY: excess money growth becomes inflation when velocity and output are stable.' },
        ],
      },
      flashcards: [
        { front: 'Write the expenditure identity for GDP and say what is excluded.', back: 'GDP = C + I + G + NX. Intermediate goods are excluded so inputs, such as tires sold to a carmaker, are not counted twice.', hint: 'C + I + G + NX' },
        { front: 'Why compare real GDP rather than nominal GDP across years?', back: 'Nominal GDP uses current prices, so it rises with inflation even if quantities do not. Real GDP uses constant prices and tracks output.', hint: 'Prices versus quantities' },
        { front: 'State the Fisher equation in words.', back: 'The nominal interest rate is approximately the real interest rate plus expected inflation.', hint: 'Nominal, real, expected inflation' },
        { front: 'Which kinds of unemployment remain when the economy is at potential?', back: 'Frictional unemployment from job search and structural unemployment from mismatch. Cyclical unemployment is near zero at potential.', hint: 'Not cyclical' },
        { front: 'Why is the long-run aggregate supply curve vertical?', back: 'Potential GDP is set by labor, capital, and technology, not by the price level. After wages adjust, output returns to that potential.', hint: 'Potential output' },
        { front: 'Compute the simple spending multiplier when MPC = 0.8.', back: 'Multiplier = 1 / (1 − 0.8) = 5. One dollar of autonomous spending can raise equilibrium GDP by five dollars in the simple model.', hint: '1 / (1 − MPC)' },
        { front: 'What is crowding out?', back: 'Government borrowing to finance a deficit raises interest rates, which reduces private investment and offsets part of the fiscal expansion.', hint: 'Interest rates and investment' },
        { front: 'What happens when the central bank buys government bonds?', back: 'Open-market purchases increase bank reserves, push the policy interest rate down, encourage borrowing, and shift aggregate demand to the right.', hint: 'Expansionary monetary policy' },
        { front: 'How does the Phillips curve differ in the short run and the long run?', back: 'Short run: lower unemployment tends to come with higher inflation. Long run: the curve is vertical at the natural rate because expectations adjust.', hint: 'No permanent tradeoff' },
        { front: 'What does MV = PY imply if velocity is stable and output is near potential?', back: 'Sustained growth in the money supply shows up as growth in the price level — inflation — rather than as lasting extra output.', hint: 'Quantity theory' },
        { front: 'Who is excluded from the unemployment rate even though they have no job?', back: 'People who are not looking for work are out of the labor force, so they are neither employed nor unemployed in the official rate.', hint: 'Labor force' },
        { front: 'What does a rightward shift of aggregate demand do in a recessionary gap versus at potential?', back: 'In a recessionary gap it raises output and jobs with a modest price rise. At potential, sticky-price room is gone, so the shift mostly raises the price level.', hint: 'Depends on the gap' },
      ],
      quiz: [
        { level: 'easy', question: 'Which formula is the expenditure approach to GDP?', choices: ['C + I + G + NX', 'MV = PY', '1 / (1 − MPC)', 'Nominal rate − inflation only'], answerIndex: 0, explanation: 'Consumption, investment, government purchases, and net exports sum to GDP by the expenditure approach. MV = PY is the quantity theory, and 1 / (1 − MPC) is the simple multiplier.' },
        { level: 'easy', question: 'If the MPC is 0.8, the simple spending multiplier is:', choices: ['5', '0.8', '1.8', '0.2'], answerIndex: 0, explanation: '1 / (1 − 0.8) = 5. The 0.2 figure is the marginal propensity to save, not the multiplier.' },
        { level: 'medium', question: 'A savings account pays 8% while expected inflation is 6%. The approximate real rate is:', choices: ['2%', '14%', '8%', '6%'], answerIndex: 0, explanation: 'Fisher: real ≈ nominal − expected inflation = 8% − 6% = 2%. Adding the two rates double-counts inflation.' },
        { level: 'medium', question: 'A factory worker is laid off because orders collapse in a recession. This unemployment is mainly:', choices: ['Cyclical', 'Frictional', 'Structural by definition', 'Outside the labor force'], answerIndex: 0, explanation: 'Cyclical unemployment comes from a fall in economy-wide demand. Frictional is ordinary search, and structural is a lasting mismatch of skills or location.' },
        { level: 'medium', question: 'The central bank buys bonds on the open market. The short-run chain is:', choices: ['Reserves rise, policy rate falls, aggregate demand shifts right', 'Reserves fall, policy rate rises, aggregate supply shifts left', 'Taxes fall automatically, potential GDP rises', 'The CPI basket is redefined'], answerIndex: 0, explanation: 'Bond purchases inject reserves and lower the policy rate. Cheaper borrowing raises spending, so aggregate demand shifts right.' },
        { level: 'hard', question: 'Which claim is NOT supported by this lecture?', choices: ['The long-run Phillips curve is vertical at the natural rate', 'Crowding out works through higher interest rates', 'Nominal GDP is the best measure of real output growth', 'Intermediate goods are left out of GDP to avoid double counting'], answerIndex: 2, explanation: 'Nominal GDP mixes prices and quantities. Real GDP, not nominal GDP, is the measure used to compare output over time.' },
        { level: 'hard', question: 'The economy is already at potential GDP and the government raises spending without raising taxes. The most likely mix of effects is:', choices: ['Higher interest rates, some crowding out, and a higher price level', 'A permanent rise in potential GDP equal to the multiplier', 'A fall in the price level as supply turns vertical', 'Cyclical unemployment becomes structural overnight'], answerIndex: 0, explanation: 'At potential, extra demand has little room to raise real output. Borrowing pushes rates up, private investment is crowded out, and prices rise.' },
        { level: 'hard', question: 'Velocity and potential output are stable, and the money supply grows 10% a year. Quantity theory predicts:', choices: ['Inflation near 10%', 'Real GDP growth near 10%', 'Unemployment stuck at 10%', 'A multiplier of 10'], answerIndex: 0, explanation: 'MV = PY. If V and Y are stable, money growth passes through to P. It does not create a lasting 10% rise in real output.' },
      ],
    },
  },
]

export function getSample(sampleId) {
  return SAMPLES.find((sample) => sample.id === sampleId) || null
}
