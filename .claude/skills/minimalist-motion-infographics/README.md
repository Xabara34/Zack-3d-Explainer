# Minimalist Motion Infographics — Claude Code Skill

A reusable Claude Code skill for producing narration-led, black-background infographic explainers inspired by the two user-provided reference videos.

## Install

Copy the `minimalist-motion-infographics` folder into one of these locations:

- Personal skill: `~/.claude/skills/minimalist-motion-infographics/`
- Project skill: `<your-project>/.claude/skills/minimalist-motion-infographics/`

Claude Code discovers the skill from its `SKILL.md` file.

## Use

In Claude Code, invoke it with a request such as:

`/minimalist-motion-infographics Create a video from this script and voiceover. Inspect the existing project first, build a storyboard and reusable assets, render a short preview, then stop for my review. Do not start the full render until I approve.`

Or ask Claude Code to use the skill in ordinary language:

`Use the minimalist-motion-infographics skill for this project.`

## Important

- This skill does not require Remotion.
- It tells Claude Code to inspect and reuse the existing project stack first.
- If a new renderer is needed, Claude should choose a lightweight 2D vector-based approach compatible with the installed environment.
- It does not include the source videos or copy their exact scenes.
- The skill describes the shared visual language and gives Claude a repeatable production workflow.
- Optional: `references/openmotion-hybrid.md` adds selective cinematic depth and OpenMotion hero moments; it is not required and does not change the default workflow.
