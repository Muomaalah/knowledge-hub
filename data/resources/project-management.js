/* Resource: Project Management essentials — first-principles starter. */
registerResource("pm", {
  id: "pm-essentials",
  title: "Project Management — Essentials",
  author: "First-principles starter set",
  kind: "book",
  sourceMeta: "First-principles starter — replace or extend with your own course material.",
  blurb: "Delivering a defined outcome within constraints: balancing scope, time and cost while managing risk and people.",
  sections: [
    {
      id: "triangle", name: "The Iron Triangle",
      summary: "Scope, time and cost are coupled — you cannot move one freely.",
      cards: [
        { q: "What is the Iron Triangle and why does it matter?", a: "Scope, time and cost are coupled — fix two and the third is set. It matters because ignoring it forces a hidden cut, usually to quality." }
      ],
      digests: [
        {
          tier: 1, title: "The Gist", minutes: 2, buildsOn: null, recap: null,
          teaser: "The one big idea, in two minutes.",
          blocks: [
            { type: "lead", text: "Scope, time and cost are linked; fix any two and the third is determined — with quality as the thing that silently absorbs the strain." },
            { type: "points", title: "Take away", items: [
              "Most project failure is a refusal to accept the triangle — promising more scope, sooner, for less.",
              "Naming the constraint forces an honest trade-off instead of a hidden quality cut.",
              "Quality is the invisible fourth variable that pays when the other three are over-promised."
            ] }
          ], sources: []
        },
        {
          tier: 2, title: "Core Mechanics", minutes: 6, buildsOn: "The Gist",
          recap: "You know the three corners are coupled. Here's how to make the trade-off out loud.",
          teaser: "Make the trade-off explicit.",
          blocks: [
            { type: "diagram", spec: {
              type: "hierarchy", title: "The Iron Triangle",
              root: { label: "Quality (hidden)" },
              children: [ { label: "Scope" }, { label: "Time" }, { label: "Cost" } ]
            } },
            { type: "points", title: "When a stakeholder pushes one corner", items: [
              "More scope → more time or more cost.",
              "Less time → less scope or more cost (or both).",
              "Hold all three fixed and quality pays in secret."
            ] },
            { type: "callout", label: "Why it matters", text: "Decide out loud which corner gives — or quality gives without anyone choosing it." }
          ], sources: []
        }
      ]
    }
  ]
});
