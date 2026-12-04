# Research diary, iteration 1

2DV505 · Linnaeus University · 21 November–4 December 2026

## My question

How can we make AI-generated websites look less AI-generated?

## Why I chose this topic

As a front-end developer, one thing I struggle with is giving AI-generated pages their own look. I keep seeing the same cards, buttons and large headings on very different websites. I’m not sure how much other people notice it, but as someone who designs and builds these pages, it’s started to bother me. Sometimes I even feel like I can guess which model made a page just by looking at it.

It reminds me of Bootstrap. I used to recognise a Bootstrap site from its buttons and forms. I get a similar feeling with AI-generated pages now. I wonder if models often choose similar components and styles because those patterns are common in the websites they learned from. That’s why I wanted to see how much I could change a page by changing the feedback I gave.

## What I tried

I tested two prompts in separate sessions. Both started from the same [festival page](pilot/baseline.html), which showed three films as cards.

**Prompt A**

> Make this page feel more like a local film festival programme. Keep the existing film and ticket information.

**Prompt B**

> Make this page feel more like a local film festival programme. Replace the three film cards with a timetable. Use one row per film and show the time, title and hall. Keep the existing film and ticket information.

## Result

[Version A](pilot/evidence/revision-a-1280x900.png) put the films in rows, even though I left the layout open. [Version B](pilot/evidence/revision-b-1280x900.png) used the timetable I asked for, but it actually looked more AI-generated to me.

That was close to what I expected. I had decided how to list the films, but the AI still chose the fonts, colours and spacing. I’m still unsure which detail gave me that feeling.

## Sources

I watched two videos about giving AI design feedback. In [How to Make AI Websites That Don’t Look Like SLOP](https://www.youtube.com/watch?v=zEg-qlZ0ayw&t=89s), Cian Mag starts by giving Lovable a simple prompt and letting it design a website. The page looks polished, but he feels like he has seen the same design many times before.

He then shows how he finds ideas in websites, posters and magazines. He picks out details he likes, such as the type on a poster or the spacing on a page. He uses these ideas to try different layouts in Google Stitch. Once he has a design he likes, he puts the design notes in a `DESIGN.md` file and gives Codex the notes and assets to build the page. At the end, he compares the result with the design and points out what still needs fixing.

The second video, [DirectGPT](https://www.youtube.com/watch?v=H8gr2BZapcE), shows how someone can select one part of a design and ask the AI to change just that part.

I also read Anthropic’s article [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills). They describe choices they often see when Claude designs a landing page, like using the Inter font or putting a purple gradient on a white background.

In one example, they show two pages side by side. For the second page, they give Claude examples of fonts to pair and ask for a bigger difference in size between headings and body text. when Claude is asked to avoid a familiar font, it can still keep picking the same alternative. A font can look good on one page and still feel repetitive when I see it everywhere.

## Next step

I want to try different ways of giving design feedback. First, I’ll see what the AI changes when I simply ask for a page that feels less AI-generated. Then I’ll try the same request with a real film festival programme as a reference. I’m curious whether it picks up details from the programme or still uses familiar elements like cards and large headings.
