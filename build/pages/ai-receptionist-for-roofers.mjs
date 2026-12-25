export default {
  slug: 'ai-receptionist-for-roofers',
  kind: 'trade',
  plan: 'answer',
  updated: '2026-12-25',
  title: 'AI receptionist for roofers and roofing crews | Flosys',
  description: 'After a hail or wind storm every roofer misses calls. Flo answers them, takes the address and the damage, and texts you a list worth working.',
  eyebrow: 'For roofers',
  h1: 'An AI receptionist for roofing companies',
  lede: 'A roof is a bad place to take a call, and the day after a storm is a bad day to let one go. Flo answers as your roofing company and hands you each caller with an address and a description.',
  sections: [
    {
      h2: 'On a roof with a nail gun, the day after hail',
      html: `<p>Roofing has an odd rhythm. For weeks the phone is manageable. Then a line of hail or a night of high wind crosses town, and by breakfast every homeowner with a shingle in the yard is calling roofers. You are already on a roof, harnessed, with a compressor running, and you could not hear the phone if you wanted to.</p>
      <p>Spring and fall storms bring the surges. A long rain brings the leak calls, often at night when a stain appears on a ceiling. In between come the planned jobs: people who have decided this is the year for a new roof and are collecting three estimates.</p>
      <p>In a storm week the homeowner is not loyal to anyone yet. They call until someone takes their address.</p>`,
    },
    {
      h2: 'Leaks, storm damage, estimates and adjusters',
      html: `<ul>
        <li><strong>An active leak.</strong> Flo takes the address, where the water is coming in and whether it is still raining there. If you gave her instructions for leaks, such as telling the caller you offer emergency tarping and will call back shortly, she says that. The message reaches you marked urgent.</li>
        <li><strong>Storm damage.</strong> She asks what they can see from the ground, whether anything has come through the roof, and whether they have contacted their insurer. She does not ask anyone to climb up and look.</li>
        <li><strong>A re-roof estimate.</strong> She collects the address, roughly how old the roof is, the material if they know it, and when they want to do it. You get a lead you can price a visit around.</li>
        <li><strong>A small repair.</strong> A few missing shingles, a flashing problem, a vent boot. She takes it down so you can decide whether to fit it between larger jobs.</li>
        <li><strong>An insurance adjuster.</strong> She takes the claim address, the adjuster's name and number and the time they want to meet. Missing that call can hold up a whole job.</li>
        <li><strong>A supplier with a delivery question.</strong> Message taken, with the job address, so the shingles do not land on the wrong driveway.</li>
      </ul>`,
    },
    {
      h2: 'A repair, a re-roof and a referral: count them separately',
      html: `<p>Roofing has one of the widest gaps between a small job and a large one, which makes an average misleading. A repair is a modest invoice. A full replacement is among the largest things a homeowner ever buys for the house. One missed call in a storm week could have been either.</p>
      <p>So do the sum your own way. Of the calls you missed last storm, how many were estimates for a full roof? How many of those do you normally win when you get to the house first? What is one of those jobs worth to you? And a new roof on a street is an advertisement to every neighbor who had the same hail.</p>
      <p>You do not need our numbers for this, only yours. The <a href="/missed-call-cost">missed call calculator</a> lets you plug them in.</p>`,
    },
    {
      h2: 'Why we point roofers at Flo Answer first',
      html: `<p>Roofing visits depend on weather, crew and where you already are that day, so most roofers prefer to set inspections themselves. <strong><a href="/answer">Flo Answer</a></strong> fits that. She answers every call or just the missed ones, answers questions about your hours, your area and the roofing you do, takes the message, and texts you the recap and the recording. In a storm week that gives you a written list of addresses to route, instead of a full voicemail box.</p>
      <p><strong><a href="/booked">Booked</a></strong> is worth a look if you run fixed inspection slots. She books them on your calendar, only inside the area you cover, with room for the drive between houses, and texts the homeowner a confirmation and a reminder. She can also transfer a caller to you.</p>
      <p><strong><a href="/never-miss">Never-Miss</a></strong> texts back anyone you miss and holds the conversation by text. For a small crew that answers when it can, that alone keeps a storm caller from moving on.</p>
      <p>See all three on the <a href="/pricing">pricing page</a>.</p>`,
    },
    {
      h2: 'What Flo does not do on a roofing call',
      html: `<p>Flo does not assess damage, say whether a roof needs replacing, or tell a homeowner what their insurance will cover. She does not give a price for a roof she has never seen. If you gave her a range for a common repair, she can share that range and nothing beyond it.</p>
      <p>She does not send a crew or promise a tarp unless you told her to offer one. She does not take deposits. Anything she has not been told about your company becomes a message for you.</p>`,
    },
    {
      h2: 'Set up in a dry week',
      html: `<p>The time to set this up is before the forecast turns. You sign up online, keep the number on your yard signs and forward it to Flo, then tell her what you want asked on a leak call and on an estimate call. Calls are recorded and the caller is told so.</p>
      <p>The <a href="/demo">demo</a> lets you hear her as your own company first. Roofing is one of many kinds of small business Flo answers for.</p>`,
    },
  ],
  sample: {
    kind: 'voice',
    business: 'Company ABC',
    lines: [
      { who: 'Flo', text: 'Thanks for calling Company ABC, this is Flo. How can I help you today?' },
      { who: 'Caller', text: 'We had hail last night and there are shingle pieces all over the driveway.' },
      { who: 'Flo', text: 'I am sorry about that. I will get your details to the roofer for an inspection. Is any water coming inside the house?' },
      { who: 'Caller', text: 'Not that we have seen.' },
      { who: 'Flo', text: 'Good. What is the address, and about how old is the roof?' },
      { who: 'Caller', text: '209 Alder Street. Maybe twelve years.' },
      { who: 'Flo', text: 'Thank you. Have you opened a claim with your insurance yet, and is this the best number for you?' },
      { who: 'Caller', text: 'Not yet. And yes, this number.' },
      { who: 'sys', text: 'Recap texted to the owner, with the recording: hail damage at 209 Alder Street, roof about twelve years old, no water inside, no insurance claim opened yet. Wants an inspection.' },
    ],
  },
  faq: [
    { q: 'Can Flo handle the flood of calls after a storm?', a: 'She answers each call and takes the address and the damage, so you end the day with a list instead of a full voicemail box. The calling included in each plan is shown before you sign up.' },
    { q: 'Does she talk to callers about insurance claims?', a: 'She asks whether a claim has been opened, because that helps you. She does not tell anyone what their policy covers or whether to file.' },
    { q: 'What does Flo do with a leak call in the middle of the night?', a: 'She follows the instructions you gave her for leaks, takes the address and where the water is, and marks the message urgent. On Booked with transfers on, she can put the caller through to you.' },
    { q: 'Can she give a ballpark price for a new roof?', a: 'Only if you gave her one to share, and most roofers do not, because a roof has to be measured. Without a range she explains that the price comes after an inspection and takes the details.' },
    { q: 'We put our number on yard signs. Does that have to change?', a: 'No. The number on your signs and trucks stays the same. You forward it to Flo and she answers as your company.' },
  ],
};
