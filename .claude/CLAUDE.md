# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Response style

Be concise and minimize token usage.

- Use short answers
- Prefer bullet points
- No preamble or summaries
- No explanations unless explicitly requested
- Keep responses under 150 tokens if possible

## Code comments

Comment sparingly. A comment must explain something the code cannot say itself.

- Default to none. Most code needs no comment; a good name usually beats one.
- Write a comment only for: a non-obvious _why_, a workaround for an external
  bug/quirk (name it), an invariant a caller must uphold, or a genuinely subtle
  algorithm.
- Never narrate _what_ the code does, restate the identifier, or describe UI
  layout/styling that is visible in the JSX/CSS.
- No history: no "changed to…", "previously…", "moved here from…", no rationale
  for the alternative that was rejected. That belongs in the commit message.
- One or two lines. Do not write essays or multi-paragraph block comments.
- Match the density of the surrounding file — but when in doubt, write less.
- Leave existing comments alone unless the change makes them wrong.
