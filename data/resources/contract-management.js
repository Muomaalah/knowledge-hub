/* Resource: Contract Management essentials — first-principles starter.
   L1-L2 digests; Claude deepens to L3-L4 on request or from your own material. */
registerResource("contracts", {
  id: "contract-essentials",
  title: "Contract Management — Essentials",
  author: "First-principles starter set",
  kind: "book",
  sourceMeta: "First-principles starter — replace or extend with your own course material.",
  blurb: "Turning an agreement on paper into delivered value: allocating risk, administering obligations, and resolving change without losing the relationship.",
  sections: [
    {
      id: "lifecycle", name: "The Contract Lifecycle",
      summary: "From need identification to close-out — where value is won or lost.",
      cards: [
        { q: "Why is treating contract signature as the finish line a mistake?", a: "Most cost and risk are realised after signature — through scope changes, claims and disputes — and are governed by how diligently the contract is administered post-award." },
        { q: "What is decided during the pre-award phase?", a: "Scope/specification, risk allocation between parties, selection of the counterparty, and the price/commercial model." }
      ],
      digests: [
        {
          tier: 1, title: "The Gist", minutes: 2, buildsOn: null, recap: null,
          teaser: "The one big idea, in two minutes.",
          blocks: [
            { type: "lead", text: "A contract is managed across its whole life; most value (and most risk) is decided long before signature and realised long after it." },
            { type: "points", title: "Take away", items: [
              "Treating signature as the finish line is the classic failure.",
              "The expensive moments — scope changes, disputes, claims — are governed by terms set during drafting.",
              "And by how diligently obligations are administered after award."
            ] }
          ], sources: []
        },
        {
          tier: 2, title: "Core Mechanics", minutes: 7, buildsOn: "The Gist",
          recap: "You know the whole life matters. Here's the shape of that life.",
          teaser: "Pre-award sets the rules; post-award plays the game.",
          blocks: [
            { type: "diagram", spec: {
              type: "flow", title: "The contract lifecycle",
              steps: [
                { label: "Pre-award", sub: "need, spec, risk, selection" },
                { label: "Award", sub: "obligations, KPIs, governance" },
                { label: "Post-award", sub: "administration, change, payment" },
                { label: "Close-out", sub: "acceptance, final account, lessons" }
              ]
            } },
            { type: "p", text: "Pre-award you shape scope, risk allocation and price. Post-award you administer performance, manage change, and close out cleanly." },
            { type: "callout", label: "Why it matters", text: "Every clause you skip pricing in pre-award becomes a dispute you pay for post-award." }
          ], sources: []
        }
      ]
    },
    {
      id: "risk", name: "Risk Allocation",
      summary: "Putting each risk with the party best able to control it.",
      cards: [
        { q: "What is the core principle of risk allocation in a contract?", a: "Allocate each risk to the party best able to control or absorb it; forcing a risk onto a party that cannot manage it just gets priced back with a premium." }
      ],
      digests: [
        {
          tier: 1, title: "The Gist", minutes: 2, buildsOn: null, recap: null,
          teaser: "The one big idea, in two minutes.",
          blocks: [
            { type: "lead", text: "Risk should sit with whoever can best control or absorb it — misallocated risk is just priced back to you, with a margin." },
            { type: "points", title: "Take away", items: [
              "A party forced to carry a risk it can't control prices in a premium — or fails when the risk lands.",
              "Good allocation lowers total cost and reduces disputes.",
              "Assign to control first; if neither party can control it, to whoever can best absorb the impact."
            ] }
          ], sources: []
        },
        {
          tier: 2, title: "Core Mechanics", minutes: 6, buildsOn: "The Gist",
          recap: "You know risk follows control. Here's how to apply it.",
          teaser: "Control, then capacity.",
          blocks: [
            { type: "steps", title: "Allocate in order", items: [
              "Identify the risk explicitly — don't allocate blindly.",
              "Assign it to the party that can best influence its likelihood.",
              "If neither can, give it to the party that can best absorb the impact.",
              "Shape the residue with indemnities, caps and insurance."
            ] },
            { type: "callout", label: "Key insight", text: "Unmanageable risk dumped on a contractor doesn't disappear — it comes back as a priced-in premium or a failed delivery." }
          ], sources: []
        }
      ]
    }
  ]
});
