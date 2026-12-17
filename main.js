(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Content. Titles and roles are Nick's; the case-study copy is sample text to
  // replace. `grade` is the colour grade for each project's generated still.
  // ---------------------------------------------------------------------------
  const ROLES = ['Design Strategy', 'UX/UI', 'Art Direction', 'Sprint Lead'];

  const PROJECTS = [
    {
      title: 'An on-the-go mobile experience for Sales Reps',
      image: 'images/mobile-hero.webp',
      alt: 'Two screens from the Outreach mobile app: a home view with tasks and meetings, and a daily tasks view.',
      kind: 'Mobile app',
      platform: 'iOS and Android',
      roles: ROLES,
      lede: 'Giving sales reps what they need between meetings: the next account, the next step, and a fast way to log what happened.',
      challenge: 'Reps spend much of their day away from a desk, but the tools they rely on were built for a laptop. Updating a deal or prepping for a call meant waiting until they got back.',
      approach: 'We shadowed reps through their day, found the handful of tasks they need on the move, and designed a mobile flow around those first: glance, act, and get back to the customer.',
      // Long-form case study (overlay renders the story layout when this exists)
      story: {
        client: 'Outreach Mobile',
        tone: ['var(--outreach-a)', 'var(--outreach-b)'],
        intro: [
          'Sales reps traveling between meetings, conferences, or client visits needed a solution to stay connected and productive on the go.',
          'The Outreach mobile app bridges this gap, delivering key capabilities of the Outreach platform directly to salespeople, wherever they are.',
        ],
        skills: [
          { label: 'Design Strategy', icon: 'compass' },
          { label: 'Interaction design', icon: 'pen' },
          { label: 'UX/UI', icon: 'layout' },
          { label: 'Rapid prototyping', icon: 'rocket' },
        ],
        sprint: {
          title: 'Opportunity in action',
          text: 'In a weeklong design sprint in Prague, I partnered with Outreach’s design team to define the vision for their first mobile app.',
          days: [
            { label: 'Day 1', name: 'Discovery', desc: 'Grounded the team in research and the competitive landscape: why mobile, and for whom.', c1: 'var(--day-1)', c2: 'var(--day-2)', items: ['The why and context', 'Competitive review', 'Opportunities', 'Define product principles', 'Key user journeys'] },
            { label: 'Day 2', name: 'Strategy', desc: 'Mapped what reps need most on the go, then narrowed it to an MVP and app structure.', c1: 'var(--day-2)', c2: 'var(--day-3)', items: ['Bubble mapping', 'Define MVP scope', 'App sitemap (IA and navigation)'] },
            { label: 'Day 3', name: 'Ideation', desc: 'Explored many ways through the core workflows, then converged on the strongest.', c1: 'var(--day-3)', c2: 'var(--day-4)', items: ['Workflow mapping', 'Divergent ideation', 'Convergence on best concepts'] },
            { label: 'Days 4,5', name: 'Refinement', desc: 'Turned the chosen concepts into key screens and a first clickable prototype.', c1: 'var(--day-4)', c2: 'var(--day-5)', items: ['Key screen wireframes', 'V1 prototyping'] },
          ],
        },
        method: {
          title: 'Method',
          text: 'During a weeklong sprint in Prague, I helped shape the vision for their first mobile app.',
          steps: [
            { day: 'Day 1', title: 'Setting the stage', text: 'On the first day of our workshop, we kicked off a focused mobile sprint to lay a strong foundation for the Outreach mobile app.', image: { src: 'images/cs-mobile-day1.webp', w: 462, h: 280, alt: 'Workshop board of user needs, customer requests and sticky notes.' } },
            { day: 'Day 2', title: 'Shape the vision', text: 'Refined our design principles, outlined 12–18 month timelines, and developed an initial information architecture.', image: { src: 'images/cs-mobile-day2.webp', w: 462, h: 280, alt: 'Information architecture map of the app’s main tab navigation.' } },
            { day: 'Day 3', title: 'Brainstorming', text: 'Leveraging customer interviews and prior exercises, we identified and developed core workflows to support on-the-go sales professionals.', image: { src: 'images/cs-mobile-day3.webp', w: 462, h: 280, alt: 'Diverging ideation sketches and voting on the best concepts.' } },
            { day: 'Days 4,5', title: 'Converge on solutions', text: 'We explored diverse ideas for core workflows, prioritizing solutions that balance functionality and simplicity. After aligning with product principles and user needs, we focused on these key workflows.', image: { src: 'images/cs-mobile-day45.webp', w: 462, h: 280, alt: 'Annotated wireframes comparing two home screen options.' } },
          ],
        },
        result: {
          title: 'Result',
          text: 'By the end of the workshop, my team and I developed a prototype of the Outreach mobile experience, securing buy-in from senior leadership. The approved direction was shared with customers, guiding development and set to launch later this year.',
          slides: [
            { src: 'images/mobile-mockup-1.webp', w: 990, h: 894, alt: 'Home screen with today’s tasks and meetings.' },
            { src: 'images/mobile-mockup-2.webp', w: 1095, h: 992, alt: 'Morning view with daily tasks, quick links and recent activity.' },
            { src: 'images/mobile-mockup-3.webp', w: 1230, h: 852, alt: 'The home and daily tasks screens together.' },
          ],
        },
        // Layout 2 of this case study (switch with the Layout control beside Close)
        alt: {
          lede: 'Crafting a simple, intuitive, and workflow-based app <b>that improves seller efficiency on the go.</b>',
          roles: [['compass', 'Design strategy'], ['pen', 'Interaction design'], ['lightbulb', 'Creative direction']],
          facts: [['calendar', '2025'], ['clock', '1 Week']],
          background: {
            lede: 'Sales professionals are constantly on the move, but until recently, <b>Outreach didn’t have a mobile app to support them.</b>',
            text: 'While mobile apps are common across the industry, the lack of one had become both a competitive gap and a pain point. The Outreach mobile app bridges this gap, delivering key capabilities directly to salespeople, wherever they are.',
            goals: [
              { label: 'User goal', title: 'Sales happen on the move. It’s time Outreach did too.', text: 'Reps struggle to stay connected between meetings and client visits, attempting, and struggling, to use the desktop experience.' },
              { label: 'Business goal', title: 'Customers are asking, reps need it—mobile is a must.', text: 'Over 90 organizations requested a mobile app. It’s what customers expect—and they were ready to walk without it.' },
            ],
            stats: [
              { value: '17%', text: 'of users accessed Outreach from mobile devices.' },
              { value: '94', text: 'organizations requested a mobile app.' },
            ],
          },
          process: {
            lede: 'In a weeklong design sprint in Prague, <b>I co-led Outreach’s design team to define the vision for their first mobile app.</b>',
            text: 'My role was to help facilitate the sessions, work through the asks, help create driving principles, create a design system, and work with the team as the main production / creative director.',
            principles: [
              { title: 'Workflows, not features', text: 'Focus on what matters most to a rep on the move.' },
              { title: 'Personal by default', text: 'A tailored experience drives adoption.' },
              { title: 'Built for reps, not managers', text: 'Value for AEs and field reps comes first.' },
            ],
            days: [
              { label: 'Day 1', name: 'Discovery', color: 'var(--day-1)', outcome: 'Research, competitors and our design principles', text: 'On the first day of our workshop, we synthesized research and competitive analysis to find customer challenges and opportunities, then defined success criteria and an initial set of design principles.', items: ['Reviewed research to identify customer challenges', 'Analyzed competitors to uncover opportunities', 'Defined criteria for success and failure', 'Created an initial set of design principles'] },
              { label: 'Day 2', name: 'Strategy', color: 'var(--day-3)', outcome: 'MVP scope, key workflows and the app sitemap', text: 'Refined our design principles, outlined 12–18 month timelines, and developed an initial information architecture.', items: ['Bubble mapping', 'Defined MVP scope', 'App sitemap (IA and navigation)'] },
              { label: 'Day 3', name: 'Concept development', color: 'var(--day-4)', outcome: 'Core workflows mapped, ideas converged', text: 'Leveraging customer interviews and prior exercises, we identified and developed core workflows to support on-the-go sales professionals.', items: ['Workflow mapping', 'Divergent ideation', 'Convergence on best concepts'] },
              { label: 'Days 4,5', name: 'Refinement', color: 'var(--day-5)', outcome: 'Key screen wireframes and the V1 prototype', text: 'We explored diverse ideas for core workflows, prioritizing solutions that balance functionality and simplicity, then focused on the key workflows that fit our principles and user needs.', items: ['Key screen wireframes', 'V1 prototyping'] },
            ],
          },
          result: {
            lede: 'By the end of the week, <b>I had built an interactive prototype of the Outreach mobile experience and won senior leadership’s buy-in.</b>',
            stats: [
              { value: '5', label: 'Days' },
              { value: '45+', label: 'Unique screens' },
              { value: '13', label: 'MVP workflows' },
            ],
            text: 'Working with the PM, I built the prototype and the talk track we pitched to senior executives, and won company-wide buy-in. The layout, information architecture, design system and visual direction I set became the foundation for the first release, and I handed the work off to global teams and supported them through the initial launch.',
            // Add the store URL to show the link, e.g. href: 'https://apps.apple.com/…'
            link: { label: 'View on the App Store', href: '' },
          },
        },
      },
      scene: 'phone',
      grade: { deep: '#081418', mid: '#173a40', light: '#8fc7bf', lx: 0.78, ly: 0.2, s1: '#eef2ee', s2: '#d3e0db', ui: '#0f2226', accent: '#2f7f78', edge: '#bfe3dc' },
    },
    {
      title: 'Reimagining notifications in Outreach',
      image: 'images/notifications-hero.webp',
      alt: 'Outreach notification settings with email and in-app toggles, beside the notifications panel.',
      cardTitle: 'Reimagining notifications<br>in Outreach',
      kind: 'Web app',
      platform: 'Web',
      roles: ROLES,
      lede: 'Turning a constant stream of alerts into a short list of things worth acting on.',
      challenge: 'Notifications had grown one feature at a time. Everything was urgent, so nothing was, and people turned them off entirely.',
      approach: 'We mapped every notification type, grouped them by what someone needs to do next, and designed controls that let people decide what reaches them and when.',
      scene: 'notify',
      grade: { deep: '#0b0f19', mid: '#28344d', light: '#b4c3e0', lx: 0.2, ly: 0.15, s1: '#1d2638', s2: '#111726', ui: '#dfe6f5', accent: '#9fb7e8', edge: '#c9d6f0', card: '#eef2fb', ink: '#1a2236' },
    },
    {
      title: 'AI summaries that fit how you work',
      image: 'images/summaries-hero.webp',
      alt: 'An AI summary view with a menu for choosing the summary template.',
      kind: 'AI feature',
      platform: 'Web',
      roles: ROLES,
      lede: 'AI summaries that capture what was decided in a meeting and what happens next, ready the moment the call ends.',
      challenge: 'After calls, people rewatched recordings or relied on memory to write follow-ups, and important details slipped through.',
      approach: 'We designed summaries around decisions and next steps rather than transcripts, with clear signals for what the AI generated and easy ways to correct it.',
      // Layout 2 showcase. Square brackets are details still to fill in.
      show: {
        sub: 'Custom AI summaries for users, and a reusable summarization framework for the platform.',
        roles: [['compass', '[Role]']],
        facts: [['flag', '[Team / partners]'], ['calendar', '[Timeline]']],
        sections: [
          {
            name: 'Background',
            lede: 'Kaia’s sidebar gives users the high-level picture of a recorded meeting, <b>but its summaries were one-size-fits-all.</b>',
            text: 'Kaia is Outreach’s recorded meeting tool. Its sidebar holds insights, key data points and a way to ask AI about the call. It had fallen behind, and customer feedback kept raising the same problem: to find what mattered, users had to ask the AI or search the transcript.',
            goals: [
              { label: 'User goal', title: 'Put what matters up front.', text: 'So nobody has to dig through the transcript to find it.' },
              { label: 'Platform goal', title: 'Build summarization once.', text: 'As a reusable pattern, instead of every team creating its own.' },
            ],
          },
          {
            name: 'Process',
            lede: 'I designed a summary creator from scratch, <b>and built it with engineering as a pattern the whole platform could reuse.</b>',
            strip: [
              { label: 'Step 1', name: 'Prioritize the feedback', color: 'var(--day-1)', text: 'Sorted customer requests by [criteria] into a clear order of work.' },
              { label: 'Step 2', name: 'Summary creator', color: 'var(--day-3)', text: 'Prompts shape each summary, like a Typeform for meetings. Tested and iterated with [users].' },
              { label: 'Step 3', name: 'Designed for reuse', color: 'var(--day-4)', text: 'A repeatable pattern with engineering, plus guidelines for teams, including utterance handling.' },
              { label: 'Step 4', name: 'User and org control', color: 'var(--day-5)', text: 'Users set their own default. Organizations manage what their teams can use.' },
            ],
            cards: {
              label: 'Foundational improvements',
              items: [
                { title: 'Readability', text: 'Insights that are easier to scan.' },
                { title: 'Visual refresh', text: 'A sidebar brought up to modern standards.' },
                { title: 'Language support', text: 'Summaries for global teams.' },
              ],
            },
          },
        ],
        result: {
          lede: 'The result: <b>AI summaries that could show up across the platform without being rebuilt.</b>',
          text: 'We didn’t track success metrics for this project, but the framework’s value across the platform was a key part of my promotion to [title].',
          outcomes: [
            { title: 'Reusable framework', text: 'Built with engineering and adopted by [teams / surfaces].' },
            { title: 'Custom summaries', text: 'At the user and organization level, with defaults.' },
            { title: 'Shared guidelines', text: 'Including utterance handling, so every team starts from the same foundation.' },
            { title: 'Modern sidebar', text: 'Better readability and language support.' },
          ],
          slides: 3,
        },
      },
      scene: 'meeting',
      grade: { deep: '#160d07', mid: '#47291a', light: '#f0b277', lx: 0.72, ly: 0.22, s1: '#24170e', s2: '#140c07', ui: '#f6e6d4', accent: '#e08a4a', edge: '#f3c79c', card: '#f6ece0', ink: '#2a1a10' },
    },
    {
      title: 'Mobile calendaring that keeps pace',
      image: 'images/mobile-calendaring-hero.webp',
      alt: 'Mobile calendar screens showing month, day and agenda views, and the details of a meeting.',
      kind: 'Mobile app',
      platform: 'iOS and Android',
      roles: ROLES,
      lede: 'A calendar inside the app, so reps can see their day, switch views and join a meeting in a tap.',
      challenge: 'Reps lived in their calendar but had to leave the app to check it, then hunt for the meeting link and the account it belonged to.',
      approach: 'We brought day, week and agenda views into the app, tied every meeting to its account and opportunity, and put joining one tap away.',
      scene: 'tablet',
      grade: { deep: '#0b120c', mid: '#2a3a26', light: '#cfe0a8', lx: 0.25, ly: 0.2, s1: '#f2f1e7', s2: '#dde1cf', ui: '#1c2618', accent: '#6f8f4e', edge: '#dfe9c4', warn: '#c98a3c' },
    },
  ];

  const OUTCOME_TODO = 'Placeholder: what changed for people after launch, and how you measured it.';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMQ.matches;
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  // ---------------------------------------------------------------------------
  // Generated stills: lit, colour-graded product frames drawn as SVG.
  // Swap for real imagery by returning an <img> from `still()` instead.
  // ---------------------------------------------------------------------------
  let uidCounter = 0;

  function still(p) {
    const g = p.grade;
    const uid = `s${uidCounter++}`;
    const id = (k) => `${uid}-${k}`;
    return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${id('bg')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g.deep}"/><stop offset="1" stop-color="${g.mid}"/></linearGradient>
        <radialGradient id="${id('lt')}" cx="${g.lx}" cy="${g.ly}" r=".7"><stop offset="0" stop-color="${g.light}" stop-opacity=".5"/><stop offset="1" stop-color="${g.light}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id('vg')}" cx=".5" cy=".5" r=".78"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
        <linearGradient id="${id('sc')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g.s1}"/><stop offset="1" stop-color="${g.s2}"/></linearGradient>
        <linearGradient id="${id('sheen')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#${id('bg')})"/>
      <rect width="1600" height="1000" fill="url(#${id('lt')})"/>
      ${SCENES[p.scene](g, id)}
      <rect width="1600" height="1000" fill="url(#${id('vg')})"/>
    </svg>`;
  }

  // Jam Icons (MIT): [viewBox, path]
  const ICONS = {
    compass: ['-2 -2 24 24', 'M11.932 9.482a2.003 2.003 0 0 1-2.45 2.45L6.464 14.95a1 1 0 1 1-1.414-1.414l3.018-3.018a2.003 2.003 0 0 1 2.45-2.45l3.018-3.018a1 1 0 0 1 1.414 1.414l-3.018 3.018zM10 20C4.477 20 0 15.523 0 10S4.477 0 10 0s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16z'],
    pen: ['-2.5 -3 24 24', 'M5.648 12.276l-1.65 1.1-.415 1.68 1.665-.42 1.104-1.656-.704-.704zM7.1 10.899l.627.627.091-.032c.937-.334 1.88-1.019 2.824-2.089 1.139-1.29 3.061-3.587 5.757-6.879a.211.211 0 0 0-.297-.297c-3.286 2.693-5.583 4.616-6.881 5.758-1.076.946-1.76 1.888-2.088 2.819l-.033.093zm-.615 5.486L.843 17.814l1.4-5.671 3.004-2.004C5.7 8.863 6.583 7.645 7.9 6.486c1.32-1.162 3.632-3.097 6.936-5.804a2.21 2.21 0 0 1 3.111 3.112c-2.71 3.309-4.645 5.62-5.804 6.934-1.156 1.31-2.373 2.193-3.652 2.65l-2.005 3.007z'],
    layout: ['-3 -2 24 24', 'M9 18h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4V8H2V6h14v2H9v10zM3 0h12a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z'],
    rocket: ['-2.5 -2.5 24 24', 'M9.808 12.971l.076-1.064.927-.529A11.644 11.644 0 0 0 13.243 9.5c2.64-2.641 3.446-5.746 2.475-6.718-.972-.97-4.077-.166-6.718 2.475-.76.76-1.397 1.59-1.878 2.432l-.53.927-1.063.076a3.973 3.973 0 0 0-2.355.988 10.984 10.984 0 0 1 3.351 2.295c.98.98 1.752 2.117 2.295 3.351a3.973 3.973 0 0 0 .988-2.355zM6.835 15.8a6.687 6.687 0 0 1-.663.771C5 17.743 3.232 18.096.868 17.631c-.464-2.363-.11-4.131 1.06-5.303.248-.246.506-.468.772-.663a8.975 8.975 0 0 0-2.598-.81 5.974 5.974 0 0 1 1.473-2.416 5.977 5.977 0 0 1 3.81-1.741 13.637 13.637 0 0 1 2.2-2.855c3.32-3.32 7.594-4.427 9.547-2.475 1.952 1.953.844 6.227-2.475 9.546a13.637 13.637 0 0 1-2.855 2.2 5.977 5.977 0 0 1-1.741 3.81 5.955 5.955 0 0 1-2.416 1.474 8.975 8.975 0 0 0-.81-2.598zM5.11 13.39a2.6 2.6 0 0 0-.54-.415c-.432.15-.94.48-1.405.944-.219.22-.487.959-.49 1.905.946-.003 1.688-.274 1.905-.49.465-.466.795-.973.944-1.405a2.6 2.6 0 0 0-.414-.54zm7.778-7.78a1 1 0 1 1 1.414-1.413A1 1 0 0 1 12.89 5.61z'],
    search: ['-2.5 -2.5 24 24', 'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zm6.32-1.094l3.58 3.58a1 1 0 1 1-1.415 1.413l-3.58-3.58a8 8 0 1 1 1.414-1.414z'],
    lightbulb: ['-5 -2 24 24', 'M9 14v-2.298l.856-.597a5 5 0 1 0-5.712 0l.856.597V14h1V6a1 1 0 1 1 2 0v8h1zm0 2H5v2h4v-2zM0 7a7 7 0 1 1 11 5.745V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5.255A6.992 6.992 0 0 1 0 7z'],
    map: ['-2 -2 24 24', 'M2 17.613l3.419-1.14A5 5 0 0 1 6 16.317V2.387L2 3.721v13.892zm-.662 2.328A1 1 0 0 1 0 19V3a1 1 0 0 1 .706-.956L5.419.473a5 5 0 0 1 3.162 0l3.47 1.157a3 3 0 0 0 1.898 0L18.662.059A1 1 0 0 1 20 1v16a1 1 0 0 1-.706.956l-4.713 1.571a5 5 0 0 1-3.162 0l-3.47-1.157a3 3 0 0 0-1.898 0l-4.713 1.571zM18 16.28V2.387l-3.419 1.14a5 5 0 0 1-.581.156v13.93l4-1.334zm-6 1.334V3.683a5 5 0 0 1-.581-.156L8 2.387v13.93a5 5 0 0 1 .581.156L12 17.613z'],
    flag: ['-4 -2 24 24', 'M2 1h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H2v7a1 1 0 0 1-2 0V1a1 1 0 1 1 2 0zm0 9h12V3H2v7z'],
    calendar: ['0 0 24 24', 'M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zM5 9h14v10H5z', 'evenodd'],
    clock: ['0 0 24 24', 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM11 7h2v5h4v2h-6z', 'evenodd'],
    prev: ['-8 -5 24 24', 'M2.757 7l4.95 4.95a1 1 0 1 1-1.414 1.414L.636 7.707a1 1 0 0 1 0-1.414L6.293.636A1 1 0 0 1 7.707 2.05L2.757 7z'],
    next: ['-8 -5 24 24', 'M5.314 7.071l-4.95-4.95A1 1 0 0 1 1.778.707l5.657 5.657a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 0 1-1.414-1.414l4.95-4.95z'],
  };
  const icon = (k) => `<svg viewBox="${ICONS[k][0]}" aria-hidden="true" focusable="false"><path${ICONS[k][2] ? ` fill-rule="${ICONS[k][2]}"` : ''} d="${ICONS[k][1]}"/></svg>`;
  const pic = (im, { eager = false, cls = '' } = {}) =>
    `<img${cls ? ` class="${cls}"` : ''} src="${im.src}" alt="${im.alt}" width="${im.w}" height="${im.h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;

  // Small Czech flag, drawn so it looks the same everywhere (Windows shows flag emoji as letters)
  const FLAG_CZ = '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false"><rect width="30" height="10" fill="#f4f4f4"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0l15 10L0 20z" fill="#11457e"/></svg>';

  // Roles or dates as an icon list (the header's two columns, split by a rule)
  const metaList = (rows) => `<ul>${rows.map(([k, t]) => `<li>${icon(k)}<span>${t}</span></li>`).join('')}</ul>`;
  // Section intro graphic: grey placeholder until the final image is ready
  const introArt = () => '<div class="alt-art alt-wide reveal" aria-hidden="true"></div>';

  // Result section, shared by both layouts. Layout 1: label, intro art, lede, figures, text,
  // carousel with arrows. Layout 2 (v2): lede, text, then large figures, and a carousel whose
  // side slides sit smaller beside the middle one. Slides are grey placeholders for now.
  const resultHTML = (s, v2 = false) => {
    const r = s.alt ? s.alt.result : { lede: s.result.text, text: '' };
    const figs = r.stats ? `<dl class="alt-figs reveal">${r.stats.map((st) => `<div><dt>${st.label}</dt><dd>${st.value}</dd></div>`).join('')}</dl>` : '';
    const text = r.text ? `<p class="alt-text reveal">${r.text}</p>` : '';
    return `
      <div class="alt alt--result">
        <section class="alt-sec" aria-label="Result">
          ${v2 ? '<h3 class="alt-label alt-kicker reveal">Result</h3>' : `${introArt()}<h3 class="alt-label reveal">Result</h3>`}
          <p class="alt-lede${r.stats ? '' : ' alt-lede--bright'} reveal">${r.lede}</p>
          ${v2 ? text + figs : figs + text}
          ${r.link && r.link.href ? `<a class="alt-link reveal" href="${r.link.href}" target="_blank" rel="noopener">${r.link.label} ${ARROW}</a>` : ''}
        </section>
      </div>

      <div class="story-carousel alt-carousel reveal" data-carousel>
        <div class="story-carousel__track" role="region" aria-label="Result screens" tabindex="0">
          ${s.result.slides.map(() => '<div class="story-slide alt-slide"></div>').join('')}
        </div>
        ${v2 ? '' : `<div class="story-carousel__nav">
          <button class="btn story-carousel__btn" type="button" data-dir="-1" aria-label="Previous image">${icon('prev')}</button>
          <button class="btn story-carousel__btn" type="button" data-dir="1" aria-label="Next image">${icon('next')}</button>
        </div>`}
      </div>`;
  };

  // Key figures: a full-width band on a soft purple glow. Numbers roll up from 1 when the
  // band comes into view.
  // Each digit is a column of blank + 0-9 that slides to the right place.
  const figuresHTML = (stats) => `
    <div class="figs reveal" data-figs role="group" aria-label="Key figures: ${stats.map((st) => `${st.value} ${st.text}`).join('; ')}">
      <span class="figs__row" aria-hidden="true">
        ${stats.map((st) => {
          const [, pre, num, post] = st.value.match(/^(\D*)(\d+)(.*)$/);
          return `
          <span class="figs__item">
            <span class="figs__num" data-to="${num}">${pre}${[...num].map(() => `<span class="figs__digit"><span class="figs__col">${['', ...range(10)].map((d) => `<span>${d === '' ? '&nbsp;' : d}</span>`).join('')}</span></span>`).join('')}${post}</span>
            <span class="figs__text">${st.text}</span>
          </span>`;
        }).join('')}
      </span>
    </div>`;

  // Sprint timeline: day pills on a throughline. On phones the row scrolls sideways and the
  // arrows step one day at a time.
  const sprintHTML = (days, cls = '') => `
    <div class="sprint-wrap${cls} reveal" data-sprint>
      <ol class="sprint" aria-label="Sprint timeline">
        ${days.map((d, i) => `
          <li class="sprint-day" style="--c1: ${d.c1}; --c2: ${d.c2}; --d: ${i};">
            <span class="sprint-day__pill"><span class="sprint-day__name">${d.name}</span><span class="sprint-day__label">${d.label}</span></span>
            ${d.desc ? `<div class="sprint-day__desc"><p>${d.desc}</p></div>` : ''}
            <ul class="sprint-day__items">${d.items.map((t) => `<li>${t}</li>`).join('')}</ul>
          </li>`).join('')}
      </ol>
      <div class="sprint-nav">
        <button class="btn story-carousel__btn" type="button" data-sprint-dir="-1" aria-label="Previous day">${icon('prev')}</button>
        <button class="btn story-carousel__btn" type="button" data-sprint-dir="1" aria-label="Next day">${icon('next')}</button>
      </div>
    </div>`;

  // Long-form case study: full-colour intro, then sections that fade in as they're reached
  function storyHTML(p, next) {
    const s = p.story;
    return `
      <section class="story-intro" style="--tone-a: ${s.tone[0]}; --tone-b: ${s.tone[1]};">
        <div class="story-intro__inner grid">
          <div class="story-intro__text">
            <p class="label story-kicker reveal">${s.client}</p>
            <h2 class="story-title reveal" id="case-title">${p.title}</h2>
            <div class="story-intro__copy reveal">${s.intro.map((t) => `<p>${t}</p>`).join('')}</div>
            ${s.alt ? `<div class="alt-meta story-meta reveal">${metaList(s.alt.roles)}${metaList(s.alt.facts)}</div>` : `
            <ul class="story-skills reveal" aria-label="My role">
              ${s.skills.map((k) => `<li>${icon(k.icon)}<span>${k.label}</span></li>`).join('')}
            </ul>`}
          </div>
        </div>
      </section>

      <section class="story-section story-center">
        <h3 class="story-h reveal">${s.sprint.title} ${FLAG_CZ}</h3>
        <p class="story-sub reveal">${s.sprint.text}</p>
        ${sprintHTML(s.sprint.days)}
      </section>

      <section class="story-section story-center">
        <h3 class="story-h reveal">${s.method.title}</h3>
        <p class="story-sub reveal">${s.method.text}</p>
        <ol class="story-steps">
          ${s.method.steps.map((st) => `
            <li class="story-step reveal">
              <span class="story-step__art">${pic(st.image)}</span>
              <span class="story-step__day">${st.day}</span>
              <h4>${st.title}</h4>
              <p>${st.text}</p>
            </li>`).join('')}
        </ol>
      </section>

      ${resultHTML(s)}

      <div class="story-end grid">
        <button class="case__next" type="button" data-next-case><small>Next project</small><span>${next.title} <i aria-hidden="true">${ARROW}</i></span></button>
      </div>`;
  }

  // Layout 2: one calm reading column, goals and stats, a day-by-day accordion, then the result
  const CHEVRON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
  function altStoryHTML(p, next) {
    const s = p.story;
    const a = s.alt;
    const list = (rows) => `<ul>${rows.map(([k, t]) => `<li>${icon(k)}<span>${t}</span></li>`).join('')}</ul>`;
    return `
      <div class="alt alt--intro">
        <header class="alt-intro">
          <p class="alt-label alt-kicker reveal">${s.client}</p>
          <h2 class="alt-title reveal" id="case-title">${p.title}</h2>
          <div class="alt-meta reveal">${list(a.roles)}${list(a.facts)}</div>
        </header>

        <figure class="alt-hero alt-wide reveal">
          <span class="alt-hero__glow" aria-hidden="true"></span>
          ${pic({ src: p.image, alt: p.alt, w: 1600, h: 900 }, { eager: true })}
        </figure>

        <section class="alt-sec" aria-label="Background">
          <h3 class="alt-label alt-kicker reveal">Background</h3>
          <p class="alt-lede reveal">${a.background.lede}</p>
          <p class="alt-text reveal">${a.background.text}</p>
          <div class="alt-goals">
            ${a.background.goals.map((g) => `
              <div class="alt-goal reveal">
                <p class="alt-label">${g.label}</p>
                <h4>${g.title}</h4>
                <p>${g.text}</p>
              </div>`).join('')}
          </div>
        </section>

        <figure class="alt-shot alt-wide reveal">
          ${pic({ src: 'images/mobile-process-2.webp', alt: 'Key screens of the app: Home, Calls, Meetings, Messages and Records.', w: 2000, h: 1151 })}
        </figure>

        <section class="alt-sec" aria-label="Process">
          <h3 class="alt-label alt-kicker reveal">Process</h3>
          <p class="alt-lede reveal">${a.process.lede}</p>
          <p class="alt-text reveal">${a.process.text}</p>
          ${sprintHTML(s.sprint.days, ' alt-wide')}
        </section>

        <hr class="alt-rule">

        <figure class="alt-shot alt-wide reveal">
          ${pic({ src: 'images/mobile-screens-2.webp', alt: 'App screens: home with tasks and meetings, quick links and recent activity, the calendar, and a task list.', w: 2000, h: 1151 })}
        </figure>
      </div>

      ${resultHTML(s, true)}

      <div class="alt alt--end">
        <button class="case__next" type="button" data-next-case><small>Next project</small><span>${next.title} <i aria-hidden="true">${ARROW}</i></span></button>
      </div>`;
  }

  // Layout 2 for every other case study. It reads `p.show` when the project has one; otherwise it
  // builds a short version from the project's lede, challenge and approach, so each study shares
  // the same shape: title and details, hero, sections split by rules, result and carousel.
  function showHTML(p, next) {
    const ROLE_ICONS = ['compass', 'pen', 'lightbulb', 'rocket'];
    const sh = p.show || {
      sub: p.lede,
      roles: p.roles.map((r, i) => [ROLE_ICONS[i % ROLE_ICONS.length], r]),
      facts: [['layout', p.platform], ['search', p.kind]],
      sections: [
        { name: 'Background', lede: p.challenge },
        { name: 'Process', lede: p.approach },
      ],
      result: { lede: OUTCOME_TODO, slides: 3 },
    };
    const list = (rows) => `<ul>${rows.map(([k, t]) => `<li>${icon(k)}<span>${t}</span></li>`).join('')}</ul>`;
    const brackets = (t) => t.replace(/\[[^\]]+\]/g, (m) => `<span class="is-todo">${m}</span>`);
    const cards = (items, numbered, extra = '') => `
      <ul class="alt-cards${extra} alt-wide reveal" data-glow>
        ${items.map((c, i) => `
          <li>
            ${numbered ? `<span class="alt-cards__num">0${i + 1}</span>` : ''}
            <h4>${c.title}</h4>
            <p>${brackets(c.text)}</p>
          </li>`).join('')}
      </ul>`;
    const section = (sec) => `
        <section class="alt-sec" aria-label="${sec.name}">
          <h3 class="alt-label alt-kicker reveal">${sec.name}</h3>
          <p class="alt-lede${sec.lede.includes('<b>') ? '' : ' alt-lede--bright'} reveal">${brackets(sec.lede)}</p>
          ${sec.text ? `<p class="alt-text reveal">${brackets(sec.text)}</p>` : ''}
          ${sec.goals ? `<div class="alt-goals">${sec.goals.map((g) => `
            <div class="alt-goal reveal">
              <p class="alt-label">${g.label}</p>
              <h4>${g.title}</h4>
              <p>${brackets(g.text)}</p>
            </div>`).join('')}</div>` : ''}
          ${sec.strip ? `<ol class="alt-strip alt-wide reveal" aria-label="Steps" data-glow>${sec.strip.map((d) => `
            <li style="--dot: ${d.color};">
              <p class="alt-strip__day"><span aria-hidden="true"></span>${d.label}</p>
              <h4>${d.name}</h4>
              <p>${brackets(d.text)}</p>
            </li>`).join('')}</ol>` : ''}
          ${sec.cards ? `<p class="alt-cards__label alt-wide reveal">${sec.cards.label}</p>${cards(sec.cards.items, true)}` : ''}
        </section>`;
    const r = sh.result;
    return `
      <div class="alt alt--intro">
        <header class="alt-intro">
          <h2 class="alt-title reveal" id="case-title">${p.title}</h2>
          ${sh.sub ? `<p class="alt-sub reveal">${sh.sub}</p>` : ''}
          <div class="alt-meta reveal">${brackets(list(sh.roles))}${brackets(list(sh.facts))}</div>
        </header>

        <figure class="alt-hero alt-wide reveal">
          <span class="alt-hero__glow" aria-hidden="true"></span>
          ${p.image ? pic({ src: p.image, alt: p.alt, w: 1600, h: 900 }, { eager: true }) : `<span class="still">${still(p)}</span>`}
        </figure>

        ${sh.sections.map(section).join('\n        <hr class="alt-rule">\n')}

        <hr class="alt-rule">
      </div>

      <div class="alt alt--result">
        <section class="alt-sec" aria-label="Result">
          <h3 class="alt-label alt-kicker reveal">Result</h3>
          <p class="alt-lede${r.lede.includes('<b>') ? '' : ' alt-lede--bright'} reveal${r.lede === OUTCOME_TODO ? ' is-todo' : ''}">${brackets(r.lede)}</p>
          ${r.text ? `<p class="alt-text reveal">${brackets(r.text)}</p>` : ''}
          ${r.stats ? `<dl class="alt-figs reveal">${r.stats.map((st) => `<div><dt>${st.label}</dt><dd>${st.value}</dd></div>`).join('')}</dl>` : ''}
        </section>
        ${r.outcomes ? cards(r.outcomes, false, ' alt-cards--two') : ''}
      </div>

      <div class="story-carousel alt-carousel reveal" data-carousel>
        <div class="story-carousel__track" role="region" aria-label="Result screens" tabindex="0">
          ${range(r.slides || 3).map(() => '<div class="story-slide alt-slide"></div>').join('')}
        </div>
      </div>

      <div class="alt alt--end">
        <button class="case__next" type="button" data-next-case><small>Next project</small><span>${next.title} <i aria-hidden="true">${ARROW}</i></span></button>
      </div>`;
  }

  // A project's picture: its image file when it has one, otherwise the generated still.
  // On cards the image is decorative (the title says what it is); in the overlay it gets alt text.
  function media(p, { decorative = false, eager = false } = {}) {
    if (!p.image) return `<span class="still">${still(p)}</span>`;
    return `<img src="${p.image}" alt="${decorative ? '' : p.alt}" width="1600" height="900" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  }

  // A desktop window frame shared by the web-app scenes
  const windowFrame = (g, id, inner) => `
    <ellipse cx="800" cy="935" rx="560" ry="32" fill="#000" opacity=".5"/>
    <g transform="translate(800 500) rotate(-3)">
      <rect x="-610" y="-360" width="1220" height="740" rx="20" fill="url(#${id('sc')})" stroke="${g.edge}" stroke-opacity=".35" stroke-width="2"/>
      <g fill="${g.ui}">
        <circle cx="-578" cy="-330" r="7" opacity=".3"/><circle cx="-556" cy="-330" r="7" opacity=".3"/><circle cx="-534" cy="-330" r="7" opacity=".3"/>
        <rect x="-610" y="-300" width="1220" height="1.5" opacity=".14"/>
      </g>
      ${inner}
      <rect x="-610" y="-360" width="1220" height="740" rx="20" fill="url(#${id('sheen')})"/>
    </g>`;

  const SCENES = {
    phone(g, id) {
      const rows = range(4).map((k) => {
        const y = -10 + k * 92;
        return `<circle cx="-124" cy="${y + 24}" r="24" opacity=".14"/>
          <rect x="-86" y="${y + 10}" width="${150 - k * 12}" height="13" rx="6" opacity=".72"/>
          <rect x="-86" y="${y + 33}" width="${96 + k * 8}" height="10" rx="5" opacity=".32"/>
          <rect x="${92 - k * 4}" y="${y + 14}" width="${58 + k * 4}" height="15" rx="7" opacity=".7"/>`;
      }).join('');
      return `
        <ellipse cx="820" cy="945" rx="320" ry="30" fill="#000" opacity=".5"/>
        <g transform="translate(1210 360) rotate(7)">
          <rect x="-170" y="-96" width="340" height="192" rx="24" fill="${g.s1}" opacity=".9"/>
          <rect x="-136" y="-62" width="90" height="12" rx="6" fill="${g.ui}" opacity=".45"/>
          <rect x="-136" y="-30" width="200" height="34" rx="9" fill="${g.ui}" opacity=".85"/>
          <rect x="-136" y="32" width="268" height="30" rx="15" fill="${g.accent}"/>
        </g>
        <g transform="translate(760 500) rotate(-9)">
          <rect x="-204" y="-424" width="408" height="848" rx="62" fill="#0a0b0d" stroke="${g.edge}" stroke-opacity=".55" stroke-width="3"/>
          <rect x="-184" y="-404" width="368" height="808" rx="46" fill="url(#${id('sc')})"/>
          <rect x="-56" y="-390" width="112" height="28" rx="14" fill="#0a0b0d"/>
          <g fill="${g.ui}">
            <rect x="-150" y="-322" width="120" height="13" rx="6" opacity=".45"/>
            <rect x="-150" y="-290" width="236" height="48" rx="10" opacity=".9"/>
            <path d="M-150 -110 C -104 -150, -66 -86, -18 -128 S 92 -210, 150 -176" fill="none" stroke="${g.accent}" stroke-width="7" stroke-linecap="round"/>
            <rect x="-150" y="-212" width="300" height="1.5" opacity=".18"/>
            <rect x="-150" y="-70" width="300" height="1.5" opacity=".18"/>
            ${rows}
            <rect x="-150" y="350" width="300" height="1.5" opacity=".18"/>
          </g>
          <rect x="-204" y="-424" width="408" height="848" rx="62" fill="url(#${id('sheen')})"/>
        </g>`;
    },

    notify(g, id) {
      const nav = range(6).map((k) => `<rect x="-560" y="${-238 + k * 44}" width="${120 - (k % 3) * 22}" height="12" rx="6" opacity="${k === 2 ? 0.9 : 0.35}"/>`).join('');
      const inbox = range(7).map((k) => `
        <circle cx="-300" cy="${-196 + k * 78}" r="17" opacity=".16"/>
        <rect x="-268" y="${-208 + k * 78}" width="${180 - (k % 3) * 26}" height="12" rx="6" opacity="${k < 2 ? 0.8 : 0.5}"/>
        <rect x="-268" y="${-186 + k * 78}" width="${330 - (k % 4) * 30}" height="9" rx="4" opacity=".24"/>
        <rect x="170" y="${-206 + k * 78}" width="44" height="9" rx="4" opacity=".24"/>
        <rect x="-330" y="${-150 + k * 78}" width="560" height="1.5" opacity=".08"/>`).join('');
      const stack = [2, 1, 0].map((k) => {
        const y = k * -46;
        const s = 1 - k * 0.06;
        return `<g transform="translate(0 ${y}) scale(${s})" opacity="${1 - k * 0.28}">
          <rect x="-230" y="-66" width="460" height="132" rx="20" fill="${g.card}"/>
          <circle cx="-172" cy="0" r="30" fill="${k === 0 ? g.accent : g.ink}" opacity="${k === 0 ? 1 : 0.18}"/>
          <rect x="-124" y="-24" width="200" height="14" rx="7" fill="${g.ink}" opacity=".85"/>
          <rect x="-124" y="2" width="280" height="10" rx="5" fill="${g.ink}" opacity=".35"/>
          <rect x="-124" y="22" width="150" height="10" rx="5" fill="${g.ink}" opacity=".35"/>
          <circle cx="196" cy="-30" r="7" fill="${g.accent}"/>
        </g>`;
      }).join('');
      return windowFrame(g, id, `
        <g fill="${g.ui}">
          <rect x="-380" y="-300" width="1.5" height="680" opacity=".14"/>
          ${nav}
          <rect x="-330" y="-264" width="220" height="26" rx="8" opacity=".9"/>
          ${inbox}
          <path d="M520 -318 q0 -24 22 -24 q22 0 22 24 l0 12 l6 8 l-56 0 l6 -8 z" opacity=".8"/>
          <circle cx="542" cy="-292" r="5" opacity=".8"/>
        </g>
        <circle cx="560" cy="-338" r="9" fill="${g.accent}"/>
        <g transform="translate(330 120) rotate(3)">${stack}</g>`);
    },

    meeting(g, id) {
      const tiles = range(4).map((k) => {
        const x = -580 + (k % 2) * 330;
        const y = -278 + Math.floor(k / 2) * 230;
        return `<rect x="${x}" y="${y}" width="310" height="210" rx="14" fill="${g.ui}" opacity=".07"
            ${k === 1 ? `stroke="${g.accent}" stroke-width="4" stroke-opacity="1"` : ''}/>
          <circle cx="${x + 155}" cy="${y + 88}" r="34" fill="${g.ui}" opacity=".26"/>
          <path d="M${x + 92} ${y + 210} Q${x + 155} ${y + 118} ${x + 218} ${y + 210} Z" fill="${g.ui}" opacity=".26"/>`;
      }).join('');
      const notes = range(5).map((k) => `
        <circle cx="44" cy="${150 + k * 74}" r="6" fill="${g.accent}"/>
        <rect x="64" y="${143 + k * 74}" width="${320 - (k % 2) * 90}" height="13" rx="6" fill="${g.ink}" opacity=".75"/>
        <rect x="64" y="${166 + k * 74}" width="${250 - (k % 3) * 40}" height="10" rx="5" fill="${g.ink}" opacity=".3"/>`).join('');
      return windowFrame(g, id, `
        ${tiles}
        <g fill="${g.ui}">
          <circle cx="-460" cy="232" r="24" opacity=".16"/>
          <circle cx="-400" cy="232" r="24" opacity=".16"/>
          <rect x="-352" y="210" width="72" height="44" rx="22" fill="${g.accent}"/>
          <rect x="-580" y="290" width="520" height="10" rx="5" opacity=".16"/>
          <rect x="-580" y="316" width="400" height="10" rx="5" opacity=".1"/>
        </g>
        <g transform="translate(110 -280)">
          <rect width="470" height="620" rx="18" fill="${g.card}"/>
          <path transform="translate(44 56)" d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z" fill="${g.accent}"/>
          <rect x="80" y="44" width="200" height="22" rx="7" fill="${g.ink}" opacity=".88"/>
          <rect x="80" y="76" width="130" height="10" rx="5" fill="${g.ink}" opacity=".32"/>
          <rect x="30" y="112" width="410" height="1.5" fill="${g.ink}" opacity=".12"/>
          ${notes}
          <rect x="30" y="530" width="170" height="48" rx="24" fill="${g.accent}"/>
          <rect x="214" y="530" width="140" height="48" rx="24" fill="none" stroke="${g.ink}" stroke-opacity=".35" stroke-width="2"/>
        </g>`);
    },

    tablet(g, id) {
      const ring = (cx, val, col) => {
        const c = 2 * Math.PI * 62;
        return `<circle cx="${cx}" cy="0" r="62" fill="none" stroke="${g.ui}" stroke-opacity=".12" stroke-width="14"/>
          <circle cx="${cx}" cy="0" r="62" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round"
            stroke-dasharray="${(c * val).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${cx} 0)"/>`;
      };
      const people = range(5).map((k) => `
        <rect x="-420" y="${k * 66}" width="420" height="1.5" fill="${g.ui}" opacity=".12"/>
        <circle cx="-396" cy="${k * 66 + 33}" r="9" fill="${k < 2 ? g.warn : g.accent}"/>
        <rect x="-370" y="${k * 66 + 22}" width="${170 - k * 14}" height="12" rx="6" fill="${g.ui}" opacity=".75"/>
        <rect x="-370" y="${k * 66 + 42}" width="${110 + k * 6}" height="9" rx="4" fill="${g.ui}" opacity=".3"/>
        <rect x="-90" y="${k * 66 + 24}" width="70" height="20" rx="10" fill="${g.ui}" opacity=".1"/>`).join('');
      const bars = range(12).map((k) => {
        const h = 30 + ((k * 37) % 90);
        return `<rect x="${k * 30}" y="${-h}" width="18" height="${h}" rx="4" fill="${k === 9 ? g.accent : g.ui}" opacity="${k === 9 ? 1 : 0.22}"/>`;
      }).join('');
      return `
        <ellipse cx="800" cy="935" rx="520" ry="30" fill="#000" opacity=".5"/>
        <g transform="translate(800 500) rotate(5)">
          <rect x="-560" y="-380" width="1120" height="760" rx="48" fill="#0a0b0d" stroke="${g.edge}" stroke-opacity=".45" stroke-width="3"/>
          <rect x="-532" y="-352" width="1064" height="704" rx="26" fill="url(#${id('sc')})"/>
          <g fill="${g.ui}">
            <rect x="-470" y="-300" width="240" height="30" rx="8" opacity=".9"/>
            <rect x="-470" y="-252" width="170" height="12" rx="6" opacity=".4"/>
          </g>
          <g transform="translate(-50 -40)">${people}</g>
          <g transform="translate(140 -190)">${ring(0, 0.72, g.accent)}${ring(180, 0.38, g.warn)}</g>
          <g transform="translate(110 230)">${bars}</g>
          <rect x="-560" y="-380" width="1120" height="760" rx="48" fill="url(#${id('sheen')})"/>
        </g>`;
    },
  };


  const CONTACT_EMAIL = 'hello@example.com';
  const ARROW = '<svg class="btn__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';

  // ---------------------------------------------------------------------------
  // Theme toggle (theme.js picked the starting theme before first paint)
  // ---------------------------------------------------------------------------
  const themeMeta = $('meta[name="theme-color"]');
  const themeToggles = $$('[data-theme-toggle]');

  function syncThemeUI() {
    const t = root.dataset.theme;
    themeToggles.forEach((b) => b.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} theme`));
    if (themeMeta) themeMeta.content = t === 'dark' ? '#161617' : '#f3f2ef';
  }

  // Colours ease to the new theme; the class only lives for the length of the fade
  let themingTimer = 0;
  function setTheme(theme, animate) {
    if (animate && !reduced()) {
      root.classList.add('is-theming');
      clearTimeout(themingTimer);
      themingTimer = setTimeout(() => root.classList.remove('is-theming'), 700);
    }
    root.dataset.theme = theme;
    syncThemeUI();
  }

  themeToggles.forEach((b) => b.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode: still switch */ }
    setTheme(next, true);
  }));
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    let stored = null;
    try { stored = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (!stored) setTheme(e.matches ? 'light' : 'dark', true);
  });
  syncThemeUI();

  // ---------------------------------------------------------------------------
  // Header links: each letter gets a copy beneath it for the hover roll.
  // The link keeps its name for screen readers; the letters are hidden from them.
  // ---------------------------------------------------------------------------
  $$('.nav a').forEach((a) => {
    const text = a.textContent.trim();
    const row = [...text].map((ch, i) => `<span class="roll__c" style="--i:${i}">${ch}</span>`).join('');
    a.setAttribute('aria-label', text);
    a.innerHTML = `<span class="roll" aria-hidden="true"><span class="roll__row">${row}</span><span class="roll__row">${row}</span></span>`;
  });

  // ---------------------------------------------------------------------------
  // Masked words for the headline reveal
  // ---------------------------------------------------------------------------
  $$('[data-split] > span').forEach((line) => {
    line.innerHTML = line.textContent.trim().split(/\s+/)
      .map((w) => `<span class="w"><span>${w}</span></span>`).join(' ');
  });

  // ---------------------------------------------------------------------------
  // Spotlight: the ash light behind the headline drifts after the pointer
  // ---------------------------------------------------------------------------
  const glows = $$('.glow');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (glows.length && finePointer) {
    const spots = glows.map((el) => ({ el, x: null, y: null, tx: 0, ty: 0 }));
    let spotRaf = 0;
    const tick = () => {
      spotRaf = 0;
      let moving = false;
      spots.forEach((s) => {
        if (s.x === null) { s.x = s.tx; s.y = s.ty; }
        s.x += (s.tx - s.x) * 0.07;
        s.y += (s.ty - s.y) * 0.07;
        s.el.style.setProperty('--x', `${s.x.toFixed(1)}px`);
        s.el.style.setProperty('--y', `${s.y.toFixed(1)}px`);
        if (Math.abs(s.tx - s.x) > 0.5 || Math.abs(s.ty - s.y) > 0.5) moving = true;
      });
      if (moving) spotRaf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', (e) => {
      if (reduced()) return;
      spots.forEach((s) => {
        const r = s.el.getBoundingClientRect();
        if (s.x === null) { s.x = r.width / 2; s.y = r.height * 0.42; }
        s.tx = e.clientX - r.left;
        s.ty = e.clientY - r.top;
      });
      if (!spotRaf) spotRaf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // Header and intro: react to scroll
  // ---------------------------------------------------------------------------
  const header = $('.site-header');
  const fadeLines = [...$$('.intro .w > span'), ...$$('[data-scroll-fade]')];
  let lastY = scrollY;
  let scrollRaf = 0;
  let pointerNearHeader = false;
  let pinnedUntil = 0;

  const pinHeader = () => header.classList.remove('is-tucked');
  addEventListener('pointermove', (e) => {
    pointerNearHeader = e.pointerType === 'mouse' && e.clientY <= header.offsetHeight + 16;
    if (pointerNearHeader) pinHeader();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointerNearHeader = false; });
  // Keep the header in view while a link scrolls the page
  const holdHeader = () => { pinnedUntil = performance.now() + 1400; pinHeader(); };
  $$('.site-header a, a[href^="#"]').forEach((a) => a.addEventListener('click', holdHeader));

  // In-page jumps stop just below the header
  const setHeaderHeight = () => root.style.setProperty('--header-h', `${header.offsetHeight}px`);
  setHeaderHeight();
  addEventListener('resize', setHeaderHeight, { passive: true });

  // A header link to the page you're already on scrolls to the top instead of reloading
  $$('.site-header a').forEach((a) => a.addEventListener('click', (e) => {
    const url = new URL(a.href, location.href);
    const here = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
    if (!here || url.hash) return;
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
  }));

  // Each intro word fades, lifts and softens as it reaches the header, and comes back on the way down
  function fadeIntroLines() {
    const edge = header.offsetHeight + 24;
    fadeLines.forEach((el) => {
      const r = el.getBoundingClientRect();
      const t = Math.min(Math.max((edge - r.top) / (r.height + 32), 0), 1);
      if (t === 0) { el.style.opacity = ''; el.style.transform = ''; el.style.filter = ''; return; }
      const p = t * t * (3 - 2 * t);
      el.style.opacity = (1 - p).toFixed(3);
      el.style.transform = `translateY(${(-12 * p).toFixed(1)}px)`;
      el.style.filter = `blur(${(4 * p).toFixed(2)}px)`;
    });
  }

  function onScroll() {
    scrollRaf = 0;
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (Math.abs(y - lastY) >= 6) {
      const hold = pointerNearHeader || performance.now() < pinnedUntil;
      header.classList.toggle('is-tucked', !hold && y > lastY && y > innerHeight * 0.6);
      lastY = y;
    }
    if (fadeLines.length && !reduced()) fadeIntroLines();
  }
  addEventListener('scroll', () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(onScroll); }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-tucked'));
  onScroll();

  // ---------------------------------------------------------------------------
  // Home page: featured work and case-study dialog
  // ---------------------------------------------------------------------------
  const cards = $('[data-cards]');
  if (cards) {
    PROJECTS.forEach((p, i) => {
      cards.insertAdjacentHTML('beforeend', `
        <li>
          <button class="card" type="button" data-open="${i}">
            <span class="card__media">${media(p, { decorative: true })}</span>
            <span class="card__title">${p.cardTitle || p.title}</span>
            <span class="card__roles">${p.roles.join(', ')}</span>
            <span class="btn card__cta" aria-hidden="true">View ${ARROW}</span>
          </button>
        </li>`);
    });

    // Stills wipe open once as each card is reached
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        cardObserver.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    $$('.card', cards).forEach((c) => cardObserver.observe(c));

    // Mark the section in view in the nav
    const navLinks = $$('.nav a');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${e.target.id}`)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'work'].forEach((id) => sectionObserver.observe(document.getElementById(id)));

    const dialog = $('[data-case]');
    const body = $('[data-case-body]');
    const menu = $('[data-case-menu]');
    const menuBtn = $('.case-menu__btn', menu);
    const menuPanel = $('.case-menu__panel', menu);
    menuPanel.innerHTML = `<ul class="case-menu__list">${PROJECTS.map((p, i) => `
      <li><button class="case-menu__item" type="button" data-go="${i}">
        <span class="case-menu__thumb">${p.image ? `<img src="${p.image}" alt="" width="1600" height="900" loading="lazy" decoding="async">` : ''}</span>
        <span class="case-menu__text"><small>${p.kind}</small><strong>${p.title}</strong></span>
      </button></li>`).join('')}</ul>`;
    const menuItems = $$('.case-menu__item', menuPanel);
    let caseIndex = 0;
    let caseTrigger = null;

    // Layout switch for case studies that have a second layout; the choice is remembered
    const versionBox = $('[data-case-version]');
    const versionBtns = $$('[data-version]', versionBox);
    let storyVersion = 'a';
    try { if (localStorage.getItem('caseLayout') === 'b') storyVersion = 'b'; } catch (e) { /* ignore */ }

    const renderCase = (i) => {
      const p = PROJECTS[i];
      const next = PROJECTS[(i + 1) % PROJECTS.length];
      caseIndex = i;
      menuItems.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
      const hasAlt = Boolean(p.story && p.story.alt);
      const alt = (hasAlt && storyVersion === 'b') || !p.story;
      versionBox.hidden = !hasAlt;
      versionBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.version === storyVersion)));
      dialog.classList.toggle('case--story', Boolean(p.story) && !alt);
      dialog.classList.toggle('case--alt', alt);
      body.innerHTML = !p.story ? showHTML(p, next) : alt ? altStoryHTML(p, next) : storyHTML(p, next);
      revealIn(body);
      setupCarousel(body);
      setupGlow(body);
      setupSprintLine(body);
      setupSprintNav(body);
      setupFigures(body);
      setupZoom(body);
      // Next project: fade this one out, jump to the top unseen, then replay the first-entry animation
      $('[data-next-case]', body).addEventListener('click', () => {
        const go = () => {
          renderCase((caseIndex + 1) % PROJECTS.length);
          dialog.scrollTop = 0;
          caseBar.classList.remove('is-scrolled');
          body.classList.remove('is-leaving', 'is-swapping', 'is-entering');
          void body.offsetWidth;
          if (!reduced()) body.classList.add('is-entering');
          $('.case__close', dialog).focus({ preventScroll: true });
        };
        if (reduced()) return go();
        body.classList.add('is-leaving');
        setTimeout(go, 260);
      });
    };

    versionBtns.forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.version === storyVersion) return;
      storyVersion = b.dataset.version;
      try { localStorage.setItem('caseLayout', storyVersion); } catch (e) { /* ignore */ }
      renderCase(caseIndex);
      dialog.scrollTop = 0;
      caseBar.classList.remove('is-scrolled');
      body.classList.remove('is-swapping');
      void body.offsetWidth;
      body.classList.add('is-swapping');
    }));

    // Sections fade and rise in as they scroll into view inside the overlay
    let revealObserver = null;
    function revealIn(scope) {
      const els = $$('.reveal', scope);
      els.forEach((el) => {
        const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.setProperty('--i', String(Math.min(sibs.indexOf(el), 4)));
      });
      if (revealObserver) revealObserver.disconnect();
      if (reduced()) { els.forEach((el) => el.classList.add('is-in')); return; }
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          revealObserver.unobserve(e.target);
        });
      }, { root: dialog, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      els.forEach((el) => revealObserver.observe(el));
    }

    // Key figures: count up from 1 with an ease-out; each digit column slides to its digit
    // Click an image to see it larger: it grows from where it sits to fill the screen, then
    // shrinks back on click, Esc or scroll. (Esc is handled by the overlay's cancel handler.)
    let zoomClose = null;
    function setupZoom(scope) {
      $$('.alt-shot img', scope).forEach((img) => {
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `View larger: ${img.alt}`);
        const open = () => {
          if (zoomClose) return;
          const from = img.getBoundingClientRect();
          const pad = Math.min(48, innerWidth * 0.04);
          const ratio = img.naturalWidth / img.naturalHeight || from.width / from.height;
          let w = innerWidth - 2 * pad, h = w / ratio;
          if (h > innerHeight - 2 * pad) { h = innerHeight - 2 * pad; w = h * ratio; }
          const to = { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h };
          // Its own modal dialog, so it sits in the top layer above the case study
          const layer = document.createElement('dialog');
          layer.className = 'zoom';
          layer.innerHTML = `<img src="${img.currentSrc || img.src}" alt="${img.alt}">`;
          const big = layer.firstElementChild;
          Object.assign(big.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
          document.body.appendChild(layer);
          layer.showModal();
          img.style.visibility = 'hidden';
          const delta = (r) => `translate(${r.left - to.left}px, ${r.top - to.top}px) scale(${r.width / to.width})`;
          const opts = { duration: reduced() ? 0 : 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' };
          big.animate([{ transform: delta(from) }, { transform: 'none' }], opts);
          layer.animate([{ opacity: 0 }, { opacity: 1 }], { ...opts, duration: reduced() ? 0 : 320 });
          const close = () => {
            if (zoomClose !== close) return;
            zoomClose = null;
            const back = img.getBoundingClientRect();
            const shrink = { ...opts, duration: reduced() ? 0 : 420, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' };
            layer.animate([{ opacity: 1 }, { opacity: 0 }], shrink);
            big.animate([{ transform: 'none' }, { transform: delta(back) }], shrink).finished.then(() => {
              img.style.visibility = '';
              layer.close();
              layer.remove();
              img.focus({ preventScroll: true });
            });
          };
          zoomClose = close;
          layer.addEventListener('click', close);
          layer.addEventListener('wheel', close, { passive: true });
          layer.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
        };
        img.addEventListener('click', open);
        img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
    }

    function setupFigures(scope) {
      const band = $('[data-figs]', scope);
      if (!band) return;
      const nums = $$('.figs__num', band);
      // Each digit's own width (in em), so narrow digits like 1 sit tight as the numbers roll
      // (measured once the overlay is open; while it's closed everything measures 0)
      let widths = null;
      const measure = () => {
        const probe = document.createElement('span');
        probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
        nums[0].appendChild(probe);
        const fs = parseFloat(getComputedStyle(nums[0]).fontSize);
        const w = range(10).map((d) => { probe.textContent = String(d); return probe.getBoundingClientRect().width / fs; });
        probe.remove();
        return w[1] > 0 ? w : null;
      };
      const show = (el, v) => {
        if (!widths) widths = measure();
        const digits = $$('.figs__digit', el);
        const str = String(v).padStart(digits.length, ' ');
        digits.forEach((d, k) => {
          const ch = str[k];
          const pos = ch === ' ' ? 0 : Number(ch) + 1;
          d.classList.toggle('is-blank', ch === ' ');
          d.style.width = ch === ' ' ? '0' : widths ? `${widths[Number(ch)].toFixed(3)}em` : '';
          $('.figs__col', d).style.transform = `translateY(${-pos}em)`;
        });
      };
      let raf = 0;
      const roll = () => {
        cancelAnimationFrame(raf);
        if (reduced()) { nums.forEach((el) => show(el, Number(el.dataset.to))); return; }
        const t0 = performance.now(), dur = 1400;
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          const e = 1 - Math.pow(1 - t, 4);
          nums.forEach((el) => { const to = Number(el.dataset.to); show(el, Math.max(1, Math.round(1 + (to - 1) * e))); });
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      };
      nums.forEach((el) => show(el, reduced() ? Number(el.dataset.to) : 1));
      const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { roll(); io.disconnect(); } }, { root: dialog, threshold: 0.5 });
      io.observe(band);
    }

    // Timeline arrows (phones): scroll one day at a time; each arrow turns off at its end
    function setupSprintNav(scope) {
      const wrap = $('[data-sprint]', scope);
      if (!wrap) return;
      const row = $('.sprint', wrap);
      const [prev, next] = $$('[data-sprint-dir]', wrap);
      const sync = () => {
        prev.disabled = row.scrollLeft <= 2;
        next.disabled = row.scrollLeft >= row.scrollWidth - row.clientWidth - 2;
      };
      // Stops: each day's start, with the last one clamped to the end of the row, so every
      // click moves exactly one day and the last day arrives with the previous one peeking in
      const stops = () => {
        const max = row.scrollWidth - row.clientWidth;
        const pad = parseFloat(getComputedStyle(row).paddingLeft) || 0;
        return $$('.sprint-day', row).map((d) => Math.min(max, d.offsetLeft - row.offsetLeft - pad));
      };
      // A short, gentle ease in and out (snapping is paused while it runs)
      let anim = 0;
      const glide = (to) => {
        cancelAnimationFrame(anim);
        if (reduced()) { row.scrollLeft = to; return; }
        const from = row.scrollLeft, t0 = performance.now(), dur = 520;
        const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        row.style.scrollSnapType = 'none';
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          row.scrollLeft = from + (to - from) * ease(t);
          if (t < 1) anim = requestAnimationFrame(tick);
          else row.style.scrollSnapType = '';
        };
        anim = requestAnimationFrame(tick);
      };
      $$('[data-sprint-dir]', wrap).forEach((b) => b.addEventListener('click', () => {
        const st = stops();
        const here = st.reduce((best, x, k) => (Math.abs(x - row.scrollLeft) < Math.abs(st[best] - row.scrollLeft) ? k : best), 0);
        const k = Math.max(0, Math.min(st.length - 1, here + Number(b.dataset.sprintDir)));
        glide(st[k]);
      }));
      // Hold the row at its tallest height with a day's description open, so hovering never moves
      // the content below (measured with every description open, transitions off)
      const hold = () => {
        row.style.removeProperty('--sprint-h'); row.style.removeProperty('--sprint-over');
        if (matchMedia('(max-width: 820px), (hover: none)').matches) return;
        // Transitions off while measuring both states, so a fold still easing shut can't skew them
        row.classList.add('is-still');
        const rest = row.getBoundingClientRect().height;
        row.classList.add('is-measuring');
        const h = row.getBoundingClientRect().height;
        row.classList.remove('is-measuring');
        row.getBoundingClientRect();
        requestAnimationFrame(() => row.classList.remove('is-still'));
        // The extra room hangs into the space below (negative margin), so spacing is measured
        // from the bullets at rest, as in Figma
        if (h > 0) { row.style.setProperty('--sprint-h', `${Math.ceil(h)}px`); row.style.setProperty('--sprint-over', `${Math.ceil(h - rest)}px`); }
      };
      // (measuring while the overlay is still closed gives 0, so check again on the way in)
      row.addEventListener('pointerenter', () => { if (!row.style.getPropertyValue('--sprint-h')) hold(); });
      requestAnimationFrame(hold);
      addEventListener('resize', hold, { passive: true });
      if (document.fonts) document.fonts.ready.then(hold);
      row.addEventListener('scroll', sync, { passive: true });
      addEventListener('resize', sync, { passive: true });
      requestAnimationFrame(sync);
    }

    // Timeline line: colour follows the pointer along the full-width grey rule
    let sprintLineOff = null;
    function setupSprintLine(scope) {
      if (sprintLineOff) { sprintLineOff(); sprintLineOff = null; }
      const sprint = $('.sprint', scope);
      if (!sprint || !finePointer) return;
      const zone = sprint.closest('section') || sprint;
      const days = $$('.sprint-day', sprint);
      let raf = 0;
      let lastX = 0;
      // Where the line sits, and a gradient whose colours line up with each box beneath it
      const measure = () => {
        const sr = sprint.getBoundingClientRect();
        const lineLeft = sr.left + sr.width / 2 - innerWidth / 2;
        const pill = $('.sprint-day__pill', days[0]);
        const pr = pill.getBoundingClientRect();
        sprint.style.setProperty('--line-y', `${(pr.top - sr.top + pr.height / 2).toFixed(1)}px`);
        const stops = days.map((d) => {
          const r = $('.sprint-day__pill', d).getBoundingClientRect();
          const c1 = d.style.getPropertyValue('--c1').trim();
          const c2 = d.style.getPropertyValue('--c2').trim();
          return `${c1} ${(r.left - lineLeft).toFixed(0)}px, ${c2} ${(r.right - lineLeft).toFixed(0)}px`;
        });
        const first = days[0].style.getPropertyValue('--c1').trim();
        const last = days[days.length - 1].style.getPropertyValue('--c2').trim();
        sprint.style.setProperty('--line-grad', `linear-gradient(90deg, ${first} 0, ${stops.join(', ')}, ${last} 100%)`);
        return lineLeft;
      };
      // Measure once the overlay is on screen (it may still be closed while this runs)
      let lineLeft = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => { lineLeft = measure(); }));
      const update = () => {
        raf = 0;
        sprint.style.setProperty('--mx', `${(lastX - lineLeft).toFixed(1)}px`);
      };
      const onMove = (e) => {
        const r = sprint.getBoundingClientRect();
        const near = e.clientY > r.top - 48 && e.clientY < r.bottom + 48;
        if (!near) { sprint.classList.remove('is-lit'); return; }
        if (!sprint.classList.contains('is-lit')) { lineLeft = measure(); sprint.classList.add('is-lit'); }
        lastX = e.clientX;
        if (!raf) raf = requestAnimationFrame(update);
      };
      const onLeave = () => sprint.classList.remove('is-lit');
      const onResize = () => { lineLeft = measure(); };
      zone.addEventListener('pointermove', onMove, { passive: true });
      zone.addEventListener('pointerleave', onLeave);
      addEventListener('resize', onResize, { passive: true });
      sprintLineOff = () => {
        zone.removeEventListener('pointermove', onMove);
        zone.removeEventListener('pointerleave', onLeave);
        removeEventListener('resize', onResize);
      };
    }

    // Result carousel: swipe or scroll natively; buttons step one slide at a time
    // Result carousel: slides run edge to edge; the one in the middle is highlighted.
    // Opens on the middle slide; a side slide comes to the centre when clicked.
    function centreCarousel(track) {
      const slides = $$('.story-slide', track);
      const centre = (el, smooth) => track.scrollTo({
        left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2,
        behavior: smooth && !reduced() ? 'smooth' : 'auto',
      });
      const mark = () => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = slides[0];
        slides.forEach((sl) => {
          if (Math.abs(sl.offsetLeft + sl.offsetWidth / 2 - mid) < Math.abs(best.offsetLeft + best.offsetWidth / 2 - mid)) best = sl;
        });
        slides.forEach((sl) => sl.classList.toggle('is-active', sl === best));
      };
      let raf = 0;
      track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; mark(); }); }, { passive: true });
      slides.forEach((sl) => sl.addEventListener('click', () => centre(sl, true)));
      // Wait for the overlay to be laid out, then start on the middle slide
      requestAnimationFrame(() => requestAnimationFrame(() => {
        centre(slides[Math.floor(slides.length / 2)], false);
        mark();
      }));
    }

    function setupGlow(scope) {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      scope.querySelectorAll('[data-glow]').forEach((group) => {
        group.addEventListener('pointermove', (e) => {
          for (const el of group.children) {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--gx', `${e.clientX - r.left}px`);
            el.style.setProperty('--gy', `${e.clientY - r.top}px`);
          }
        });
      });
    }

    function setupCarousel(scope) {
      const car = $('[data-carousel]', scope);
      if (!car) return;
      const track = $('.story-carousel__track', car);
      if (car.classList.contains('alt-carousel')) centreCarousel(track);
      $$('[data-dir]', car).forEach((b) => b.addEventListener('click', () => {
        const slide = $('.story-slide', track);
        const step = slide.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
        track.scrollBy({ left: Number(b.dataset.dir) * step, behavior: reduced() ? 'auto' : 'smooth' });
      }));
    }

    // The bar is clear over the colour intro and frosts once the overlay scrolls
    const caseBar = $('.case__bar', dialog);
    dialog.addEventListener('scroll', () => caseBar.classList.toggle('is-scrolled', dialog.scrollTop > 40), { passive: true });

    // Case-study menu: open, pick, close; arrow keys move between case studies
    const setMenu = (open, { focusFirst = false } = {}) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      menuPanel.hidden = !open;
      if (open && focusFirst) (menuItems.find((b) => b.getAttribute('aria-current') === 'true') || menuItems[0]).focus();
    };
    const menuOpen = () => menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.addEventListener('click', () => setMenu(!menuOpen(), { focusFirst: true }));
    menuPanel.addEventListener('click', (e) => {
      const item = e.target.closest('[data-go]');
      if (!item) return;
      renderCase(Number(item.dataset.go));
      dialog.scrollTop = 0;
      caseBar.classList.remove('is-scrolled');
      setMenu(false);
      menuBtn.focus({ preventScroll: true });
    });
    menuPanel.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const k = menuItems.indexOf(document.activeElement);
      const n = menuItems.length;
      menuItems[(k + (e.key === 'ArrowDown' ? 1 : -1) + n) % n].focus();
    });
    dialog.addEventListener('pointerdown', (e) => { if (menuOpen() && !menu.contains(e.target)) setMenu(false); });
    menu.addEventListener('focusout', (e) => { if (menuOpen() && !menu.contains(e.relatedTarget)) setMenu(false); });

    const closeCase = () => {
      if (!dialog.open || dialog.classList.contains('is-closing')) return;
      const done = () => {
        dialog.classList.remove('is-closing');
        dialog.close();
      };
      if (reduced()) return done();
      dialog.classList.add('is-closing');
      dialog.addEventListener('animationend', done, { once: true });
    };

    cards.addEventListener('click', (e) => {
      const card = e.target.closest('[data-open]');
      if (!card) return;
      caseTrigger = card;
      setMenu(false);
      renderCase(Number(card.dataset.open));
      body.classList.remove('is-swapping');
      dialog.classList.remove('is-closing');
      // Scrollbar width, so the overlay can cover the page's reserved scrollbar space
      root.style.setProperty('--sbw', `${innerWidth - root.clientWidth}px`);
      dialog.showModal();
      dialog.scrollTop = 0;
      caseBar.classList.remove('is-scrolled');
      root.classList.add('is-locked');
    });
    dialog.addEventListener('close', () => {
      root.classList.remove('is-locked');
      if (caseTrigger) caseTrigger.focus({ preventScroll: true });
    });
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      if (menuOpen()) { setMenu(false); menuBtn.focus({ preventScroll: true }); return; }
      closeCase();
    });
    $('[data-close]').addEventListener('click', closeCase);
  }


  // ---------------------------------------------------------------------------
  // About page: photos crossfade slowly and loop, headshot first.
  // Off for reduced motion; paused while the tab is hidden.
  // ---------------------------------------------------------------------------
  const photos = $('[data-photos]');
  if (photos) {
    const imgs = $$('.photos__img', photos);
    const INTERVAL = 4500;
    let index = 0;
    let timer = 0;

    const show = (i) => {
      imgs[index].classList.remove('is-active');
      imgs[index].setAttribute('aria-hidden', 'true');
      index = i;
      imgs[index].classList.add('is-active');
      imgs[index].removeAttribute('aria-hidden');
    };
    // Only move on once the next photo has loaded, so a fade never lands on a blank frame
    const next = () => {
      const n = (index + 1) % imgs.length;
      const img = imgs[n];
      if (img.complete && img.naturalWidth) show(n);
      else img.decode().then(() => show(n), () => {});
    };
    const stop = () => { clearInterval(timer); timer = 0; };
    const start = () => {
      stop();
      if (!reduced() && !document.hidden) timer = setInterval(next, INTERVAL);
    };
    // Reduced motion: stay on the headshot
    const applyMotionPref = () => {
      if (reduced() && index !== 0) show(0);
      start();
    };

    document.addEventListener('visibilitychange', start);
    reduceMQ.addEventListener('change', applyMotionPref);
    applyMotionPref();
  }


  // ---------------------------------------------------------------------------
  // Contact page: form with inline validation
  // ---------------------------------------------------------------------------
  const form = $('[data-form]');
  if (form) {
    const status = $('[data-status]');
    const submit = $('[data-submit]');
    const fields = $$('input[required], textarea[required]', form);

    const setStatus = (msg, kind = '') => {
      status.textContent = msg;
      status.className = `form__status${kind ? ` is-${kind}` : ''}`;
    };
    const validate = (el) => {
      const ok = el.checkValidity();
      const err = $(`#${el.id}-error`);
      el.setAttribute('aria-invalid', String(!ok));
      if (ok) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', err.id);
      err.hidden = ok;
      return ok;
    };
    fields.forEach((el) => {
      el.addEventListener('blur', () => { if (el.value) validate(el); });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(el); });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const invalid = fields.filter((el) => !validate(el));
      if (invalid.length) {
        invalid[0].focus();
        setStatus('Check the highlighted fields.', 'error');
        return;
      }
      const data = new FormData(form);

      // No Formspree ID yet: hand the message to the visitor's email app instead
      if (form.action.includes('your-form-id')) {
        const text = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
        location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Hello from ${data.get('name')}`)}&body=${encodeURIComponent(text)}`;
        setStatus('Opening your email app to send this message.', 'ok');
        return;
      }

      submit.disabled = true;
      setStatus('Sending…');
      try {
        const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus('Message sent. I’ll reply within a couple of days.', 'ok');
      } catch {
        setStatus(`Message not sent. Check your connection and try again, or email ${CONTACT_EMAIL}.`, 'error');
      } finally {
        submit.disabled = false;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Footer clock
  // ---------------------------------------------------------------------------
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' });
  const clocks = $$('[data-clock]');
  const tickClock = () => { const t = fmt.format(new Date()); clocks.forEach((c) => { c.textContent = t; }); };
  tickClock();
  setInterval(tickClock, 15000);
  $$('[data-year-now]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // ---------------------------------------------------------------------------
  // Start: wait briefly for fonts so the reveal never animates fallback type
  // ---------------------------------------------------------------------------
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(() => {
    root.classList.add('is-ready', 'is-intro');
    if (!reduced()) {
      $$('[data-split] .w > span').forEach((w, i) => {
        w.animate([{ opacity: 0, transform: 'translateY(60%)' }, { opacity: 1, transform: 'none' }], {
          duration: 1100, delay: 120 + i * 45, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards',
        });
      });
    }
    setTimeout(() => root.classList.remove('is-intro'), reduced() ? 0 : 2600);
  });
})();
