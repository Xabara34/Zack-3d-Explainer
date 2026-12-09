# Storyboard template

Use one entry per meaningful visual beat. Keep the storyboard concise but actionable.

| Field | Required content |
|---|---|
| Scene ID | Stable sequential ID |
| Time | Start and end timestamp |
| Voiceover | Exact spoken phrase for this beat |
| Visual idea | One-sentence explanation of what the viewer sees |
| Composition | Main subject, placement, scale, negative space |
| Components | Reusable people, icons, bars, counters, diagrams, labels |
| Animation | Ordered actions with approximate durations |
| On-screen text | Exact text, or “none” |
| Transition | How this scene enters and exits |
| Validation | Numeric, spelling, clipping, continuity checks |

## Example (illustrative only)
- Scene: S004
- Time: 00:18.0–00:23.5
- Voiceover: “The first year changes everything.”
- Visual idea: A small person icon appears beside a segmented year bar as the first group of cells fills.
- Composition: Person on left; long bar across centre; headline above.
- Components: PersonStanding, SegmentedBar, Label.
- Animation: Person pops in (0.3s); bar draws on (0.5s); first cells fill (0.8s); label appears (0.25s).
- On-screen text: “YEAR ONE”
- Transition: Bar extends and becomes the next scene's timeline.
- Validation: Confirm number of filled cells matches the narration; no label clipping.
