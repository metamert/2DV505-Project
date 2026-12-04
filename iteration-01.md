# Research diary — iteration 01

**Course:** 2DV505, Linnaeus University  
**Period:** 21 November–4 December 2026

## Topic and research question

As a front-end developer, I sometimes see AI-generated websites that look similar to each other. I wanted to see how much I could change a design through feedback.

My question is: **How does an AI coding agent change a landing page when I give it a general design goal? What changes if I also ask for a specific layout?**

## Method

I used a landing page for a film festival in Växjö. The original page showed three films in separate cards.

I started two sessions with the same page. In [the first](pilot/prompts/a.md), I asked the AI to make the page feel more like a local film festival programme. In [the second](pilot/prompts/b.md), I gave it the same goal and asked for a timetable with the time, film title and hall. I ran each prompt once and compared the two pages side by side.

## Result

[Version A](pilot/evidence/revision-a-1280x900.png) put the films in rows, even though I left the layout open. [Version B](pilot/evidence/revision-b-1280x900.png) used the timetable I asked for. Both kept the film times and ticket information.

To me, B still looked more AI-generated than A. I expected something like this because asking for a timetable only decided where the film details would go. The AI still chose the fonts, colours and spacing. I’m curious which of those details gave me that impression.

## Sources

**[Anthropic — Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills).** The article shows two versions of the same page. In one version, Anthropic gives Claude extra instructions about fonts. This relates to my test because I gave instructions about the layout and left the fonts open.

**[Cian Mag — How to Make AI Websites That Don’t Look Like SLOP](https://www.youtube.com/watch?v=zEg-qlZ0ayw&t=89s).** The video starts with a website made from a short prompt. The designer then shows how he uses examples from other websites to explain the look he wants. It’s one designer’s way of giving feedback.

**[DirectGPT — ACM SIGCHI](https://www.youtube.com/watch?v=H8gr2BZapcE).** The demo shows how someone can point to one part of a design and ask the AI to change it. This reminded me of the difference between asking for a new look for the whole festival page and asking for a change to the film list.

The two research papers for the project are in my [reading list](reading-list.md).

## Work log

- Time spent and tasks: [add actual dates and hours]
- Meetings: [add date and notes, if any]
- Reading and viewing: [add what I read or watched this week]

## Next step

I’ll try the same two prompts again. This time, when one version looks more AI-generated to me, I’ll write down the first detail that makes me think that.

**Evidence:** [original page](pilot/baseline.html) · [full comparison](pilot/comparison.md).
