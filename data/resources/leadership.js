/* Resource: Leadership essentials — first-principles starter. */
registerResource("leadership", {
  id: "leadership-essentials",
  title: "Leadership — Essentials",
  author: "First-principles starter set",
  kind: "book",
  sourceMeta: "First-principles starter — replace or extend with your own course material.",
  blurb: "Creating the conditions for a group to achieve more together than apart: clarity, trust and accountability.",
  sections: [
    {
      id: "trust", name: "Trust & Safety",
      summary: "Why psychological safety is the substrate of team performance.",
      cards: [
        { q: "Why is psychological safety described as the substrate of performance?", a: "People only share their best thinking and surface problems early when being wrong is cheap; without that safety, errors hide and learning stops." }
      ],
      digests: [
        {
          tier: 1, title: "The Gist", minutes: 2, buildsOn: null, recap: null,
          teaser: "The one big idea, in two minutes.",
          blocks: [
            { type: "lead", text: "People only contribute their best thinking when the cost of being wrong is low — leaders manufacture that safety on purpose." },
            { type: "points", title: "Take away", items: [
              "Without safety, people hide errors and withhold ideas, so problems surface late and learning stops.",
              "Performance follows trust, not the other way around.",
              "Safety is built by behaviour — how you react to bad news — not by slogans."
            ] }
          ], sources: []
        },
        {
          tier: 2, title: "Core Mechanics", minutes: 6, buildsOn: "The Gist",
          recap: "You know safety precedes performance. Here's how it's actually built.",
          teaser: "Safety is built by behaviour, not slogans.",
          blocks: [
            { type: "p", text: "Psychological safety comes from how a leader reacts to bad news, dissent and mistakes — repeatedly and visibly." },
            { type: "points", title: "The behaviours that build it", items: [
              "Reward the messenger who surfaces a problem early.",
              "Separate the error from the person.",
              "Model fallibility — admit your own mistakes first."
            ] },
            { type: "callout", label: "Key insight", text: "One public over-reaction to bad news can undo months of stated 'open door' policy." }
          ], sources: []
        }
      ]
    }
  ]
});
