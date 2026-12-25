import { contactSection, EMAIL, ldOrg, ldCrumbs, urlOf } from '../lib.mjs';

export default {
  slug: 'about',
  title: 'About Flosys | The team behind Flo',
  description: 'FLOSYS is a Texas AI company building Flo, the AI receptionist for any small business. Meet the founders and the team.',
  updated: '2026-12-25',
  jsonld: [ldOrg(), ldCrumbs([{ name: 'Home', url: urlOf('') }, { name: 'About', url: urlOf('about') }])],
  body: () => `
  <section class="page-head" id="hero">
    <div class="wrap">
      <p class="eyebrow reveal">About FLOSYS</p>
      <h1 class="reveal">We build the front desk every business wishes it could afford.</h1>
      <p class="lede reveal">FLOSYS is a Texas AI company. Our product is Flo, an AI receptionist for any small business. She texts back the calls you miss, answers by voice, takes the message, and books the job, depending on the plan you pick. We started it because we watched good businesses lose customers to missed calls and slow follow-up, and we knew the technology to fix it had arrived.</p>
      <div class="cta-row reveal">
        <a class="btn btn-primary btn-lg" href="/demo">Test Flo for your business</a>
        <a class="btn btn-glass btn-lg" href="/pricing">See pricing</a>
      </div>
    </div>
  </section>

  <section id="team">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">The team</p>
        <h2>Three people. One phone line that always gets answered.</h2>
      </div>
      <div class="team-grid">
        <article class="panel glass person">
          <div class="avatar glass"><span>PO</span></div>
          <span class="role">Co-founder &amp; CEO</span>
          <h3>Pete O'Neal</h3>
          <p>Pete sets the direction of the company and owns how FLOSYS shows up for customers: the plans, the pricing, and the promise that Flo earns her keep. He's the voice in the room asking whether a feature makes a business owner's week easier, and if it doesn't, it doesn't ship.</p>
        </article>
        <article class="panel glass person">
          <div class="avatar glass"><span>KG</span></div>
          <span class="role">Co-founder &amp; CTO</span>
          <h3>Kirby Guidry</h3>
          <p>Kirby builds Flo and everything behind her: the voice agent, the booking and text-recap systems, the client dashboard, online sign-up, and the platform that keeps it all running around the clock. When something breaks at 2 AM, he's the one who fixes it, and he designs the systems so that it rarely does.</p>
        </article>
        <article class="panel glass person">
          <div class="avatar glass"><span>JG</span></div>
          <span class="role">Head of Sales</span>
          <h3>Josh Guidry</h3>
          <p>Josh leads sales at Flosys. You sign up for Flo online, on your own, and from then on Josh is your point of contact for as long as you're a client: questions, changes, anything you need. Email him at <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
        </article>
      </div>
    </div>
  </section>

  <section id="values">
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">How we work</p>
        <h2>The rules Flo lives by.</h2>
      </div>
      <div class="values">
        <div class="panel glass"><h3>Never guess a name.</h3><p>Flo only calls someone by name if they told her. She'd rather ask than get it wrong in front of your customer.</p></div>
        <div class="panel glass"><h3>Nothing untested touches a client.</h3><p>Every new feature runs on our own test lines first. Your customers never hear an experiment.</p></div>
        <div class="panel glass"><h3>You see everything.</h3><p>Every call, recording, and transcript is in your dashboard. If Flo makes a mistake, the recap says so.</p></div>
        <div class="panel glass"><h3>Straight pricing.</h3><p>Three plans at list price, with no setup fee. You see your usage allowance and your extra-usage rate before you sign up, and Flo never stops answering.</p></div>
      </div>
    </div>
  </section>

  ${contactSection({ h2: 'Talk to Flo, or talk to us.', sub: 'A Texas company, serving small businesses everywhere.' })}
`,
};
