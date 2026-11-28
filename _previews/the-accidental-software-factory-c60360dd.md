---
title: "The Accidental Software Factory"
subtitle: ''
description: "How a side project's AI loop grew, one removed barrier at a time, into a team of agents working a board I ran from my phone"
featured_image: '/images/hero-images/accidental-software-factory.png'
---

<style>.single-post ul{list-style-position:outside;padding-left:1.4em}.single-post li{margin-top:.7em}.single-post li::marker{color:#999}.single-post .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:24px 0 8px}.single-post .stats div{background:#f4f5f7;border-radius:8px;padding:16px 18px}.single-post .stats b{display:block;font-size:30px;line-height:1.1;color:#2d2f36}.single-post .stats span{display:block;font-size:15px;margin-top:4px}.single-post h3{margin-top:1.6em}.single-post figure{margin:28px 0}.single-post figure img{display:block;margin:0 auto}.single-post figcaption{font-size:15px;line-height:1.5;color:#8a8f98;text-align:center;margin-top:10px}.single-post .excerpt table{width:100%;border-collapse:collapse;font-size:16px}.single-post .excerpt th{text-align:left;font-weight:600;color:#fff;padding:10px}.single-post .excerpt td{border-bottom:1px solid #e3e5e8;padding:10px;vertical-align:top}.single-post .excerpt td:last-child{white-space:nowrap;color:#2d2f36}.single-post .stats.four{grid-template-columns:repeat(4,minmax(0,1fr))}.single-post .cards ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.single-post .cards li{background:#f4f5f7;border-radius:8px;padding:16px 18px;margin:0;font-size:17px;line-height:1.55}.single-post .cards li strong{display:block;color:#2d2f36;margin-bottom:4px}.single-post .steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:24px 0}.single-post .steps div{background:#f4f5f7;border-radius:8px;padding:16px 18px;font-size:17px;line-height:1.4;color:#2d2f36;position:relative}.single-post .steps i{display:block;font-style:normal;font-size:13px;font-weight:700;color:#8a8f98;margin-bottom:6px}.single-post .steps div:last-child{background:#2d2f36;color:#fff}.single-post .steps div:last-child i{color:#c9ccd2}.single-post .log{background:#272822;border-radius:4px;padding:20px 24px;margin:24px 0;display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 28px;align-items:baseline}.single-post .log code{font-family:Menlo,Consolas,monospace;font-size:14px;color:#f8f8f2;background:none;padding:0;white-space:nowrap}.single-post .log span{font-size:15px;line-height:1.45;color:#a9ab9f}@media(max-width:900px){.single-post .stats.four{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.single-post h3{font-size:19px;line-height:1.3}.single-post .log{grid-template-columns:minmax(0,1fr);gap:0;padding:16px 18px}.single-post .log code{white-space:normal;overflow-wrap:anywhere;margin-top:10px}.single-post .log code:first-child{margin-top:0}.single-post .excerpt thead{display:none}.single-post .excerpt tr{display:block;padding:10px 0;border-bottom:1px solid #e3e5e8}.single-post .excerpt td{display:block;border:0;padding:2px 10px}.single-post .excerpt td:last-child{font-weight:600}.single-post .stats.four{grid-template-columns:repeat(2,minmax(0,1fr))}.single-post .cards ul,.single-post .steps{grid-template-columns:1fr}.single-post .excerpt td:last-child{white-space:normal}.single-post .excerpt table{font-size:14px}.single-post .stats{grid-template-columns:repeat(2,minmax(0,1fr))}.single-post .stats b{font-size:24px}}</style>

Over the last 12-18 months, LLMs have enabled me to ship more side projects than in the previous 10 years combined. The models have got to the point where writing the code is no longer the hard part. For most of what I build, it's a solved problem. The bottleneck moved to the feedback cycle: how quickly I could see what had been built, decide what should change and get that back to the agents. Removing the friction there was the next logical step.

I've spent a lot of that time working through different harnesses, skills and agent setups, and for the last six weeks I've been running the most complete version of it yet. The project was Ink & Bone, a cozy pixel art game about running a tattoo shop, but the game isn't really the point. The point is the process it ended up running on, and why each piece of it is there.

I never set out to build a software factory. I didn't design this process up front, and if you'd shown me the end state at the start I'd have said it was overkill for a side project. It evolved one step at a time. Each time something slowed me down I removed that barrier, and each fix exposed the next one. A few weeks in, that's what I had.

One caveat up front: it's a hobby project with no real users, which is exactly why I could push this further than I would on a production system.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/ink-and-bone.png"><img src="{{site.url}}/images/posts/accidental-software-factory/ink-and-bone.png" alt="Ink &amp; Bone. I defined the game I wanted and the process and tooling to build it, and the agents wrote the code"></a><figcaption>Ink &amp; Bone. I defined the game I wanted and the process and tooling to build it, and the agents wrote the code</figcaption></figure>

## Where I started

My usual process with AI is to iterate on a plan with an agent until I'm happy with it, ending up with a detailed, phased markdown file. I then hand each phase to a sub agent, which works in its own worktree and reviews and tests its changes before merging back to main.

For this project I deliberately went a level higher. I wrote a detailed PRD (product requirements document) describing what I wanted to build, and left out the tech stack and implementation details entirely. The PRD described the outcomes, the agents owned the how. I then started a loop with a prompt along these lines:

<div class="language-plaintext highlighter-rouge"><div class="highlight"><pre class="highlight" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>Start a loop. Each iteration, review the PRD and build the next phase of what we don't have yet. If the PRD is complete, review what we have, research online and append improvements you think we should make to the PRD.

Each night publish a build to my server. Save any questions you have for me until after this release, then message me asking for feedback and send the list of questions for me to answer.</code></pre></div></div>

The prompts in this post are cut down to give a feel for them. The real ones were much longer and more detailed.

That sat alongside a CLAUDE.md setting the engineering standards: work TDD, validate tests pass before and after merging, use a vertical slice architecture so each feature lives together in one place, and keep the code clean, along with all the other guidance I've built up over the last year for getting the best out of coding agents.

## The nightly release

I ran the loop 24/7 for the first week. The important part of that prompt is the second paragraph. Rather than stopping to ask me things all day, the agent saved its questions and sent them with the nightly build, along with screenshots and a summary of its day. One message a night, then I'd playtest the build and reply. I was genuinely excited to get that message every night.

The weak spot was feedback. To change direction I had to jump on, stop the loop, make the change and start it again. That's friction, and removing it was the next step.

## Giving the loop a feedback board

I asked a separate Claude session to build a web app along the lines of UserVoice, which I called Upswell. It lets me submit ideas, add comments and screenshots, and move items through statuses from Idea to Planned, In Progress, Committed and Released. I gave the loop an API key and added something like this to its prompt:

<div class="language-plaintext highlighter-rouge"><div class="highlight"><pre class="highlight" style="white-space:pre-wrap;overflow-wrap:anywhere"><code>Check for any updated items in our feedback API, comment on them with any questions and action the ones you can, moving them through to In Progress, Merged, and when you release, move them to Released.</code></pre></div></div>

Claude absolutely nailed it. It was straight into discussions with me in the comments, and within 5 minutes it had dropped a set of mockup screenshots into one of the items and asked me to pick one. Feedback went from "sit at my desk and stop the loop" to "type it on my phone wherever I am", and the loop picked it up automatically. By this point it was running 10 agents in parallel, and my machine was the limiting factor.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/upswell.png"><img src="{{site.url}}/images/posts/accidental-software-factory/upswell.png" alt="An item in Upswell: I raise it, Claude suggests options, I pick one, and Claude moves it along and gets on with it" style="display:block;max-width:720px;width:100%;margin:0 auto"></a><figcaption>An item in Upswell: I raise it, Claude suggests options, I pick one, and Claude moves it along and gets on with it</figcaption></figure>

## Agents all the way down

After a couple of weeks I split the single loop up. Instead of one agent doing everything, each status on the board got its own agent, and the board became the hand-off between them. Move a card to Committed and the QA agent picks it up, move it to Merged and the release agent does. It works like a team picking up work items, with me moving cards around on my phone.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/loop-to-team.png"><picture><source media="(max-width: 1024px)" srcset="{{site.url}}/images/posts/accidental-software-factory/loop-to-team-mobile.png"><img src="{{site.url}}/images/posts/accidental-software-factory/loop-to-team.png" alt="Agents all the way down: each column on the board has its own agent"></picture></a><figcaption>Agents all the way down: each column on the board has its own agent</figcaption></figure>

The Idea column has no agent, it's my backlog. Moving a card to Planned is the one manual step, and it's the decision that matters most: this is worth building. From there:

- **Planning agent:** asks questions in the comments, often posts mockups for me to choose from, and we go back and forth until I pick one. If there's a clear path from the outset it moves the card straight to In Progress.
- **Research agent:** runs alongside planning when asked, going off to find out how other people have solved a problem and coming back with ranked, cited findings.
- **Build agents:** a loop running up to 10 sub agents in parallel, each in its own worktree, working TDD.
- **QA agent:** checks the output against what I asked for, makes sure the tests cover it and pass, and runs the full test suite for regressions.
- **Release agent:** publishes the nightly build and messages me.

Each agent moves the card on when it's done. The release agent runs nightly and everything else runs on a 10 minute cron, with each loop skipping its turn if the previous run is still going. All of it runs on a machine in my office, and I start the loops myself.

On top of the nightly build, a Telegram bot sent me an update twice a day with what was new and playable, what was in progress, anything that had gone wrong, and screenshots. They were genuinely fun to open while I was doing something else, and each one ended with the most useful thing to playtest if I had ten minutes spare.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/telegram-update.png"><img src="{{site.url}}/images/posts/accidental-software-factory/telegram-update.png" style="max-width:380px;width:100%;border-radius:12px" alt="A twice-daily update from the Telegram bot: what&#x27;s new, what&#x27;s in progress, what&#x27;s broken, and what to playtest next"></a><figcaption>A twice-daily update from the Telegram bot: what's new, what's in progress, what's broken, and what to playtest next</figcaption></figure>

## Why so many agents?

I could have kept one big agent doing everything. Splitting it up meant each agent could be small and repeatable, focussed and tuned for one job.

The research agent is the best example. It had a well defined flow of its own: it kept its citations, a record of the research it had already read and the searches it had already run, a list of places not to go, and instructions for ranking what it found. Dangerous Dave on Reddit with one post to his name is not the same as an in-depth article from a respected industry site, and the agent needed to know that. None of that belongs in the build agent's head, and stuffing it all into one prompt would have made every job worse.

You could see it in the output. When I asked why players drift away from cozy games after the first few weeks, it came back with a report built on Steam achievement stats, review samples and academic papers. Every claim had a citation, there was a table ranking each recommendation by how strong the evidence was, and it was upfront about its limits: Reddit couldn't be accessed, some samples were tiny, and in its own words the findings were "strong direction, not proof".

<figure class="excerpt"><table><thead><tr><th>Recommendation</th><th>Strength of evidence</th></tr></thead><tbody><tr><td>Read the play data and run outside playtests before building more</td><td>Strong need</td></tr><tr><td>A long tattoo across several visits for regulars you already know</td><td>Medium, untested in games</td></tr><tr><td>Let late-game money visibly improve the street</td><td>Weak, inferred</td></tr></tbody></table><figcaption>An excerpt from the research agent's report, which ranked every recommendation by how strong the evidence behind it was</figcaption></figure>

It also made each agent easy to improve. When research came back thin, I tuned the research agent. When QA let something through, I tuned QA, without worrying about what else the change might break.

## A lot of it emerged

Plenty of the process came from the agents rather than me. They started interacting with me in ways I never planned for, and almost all of it was positive.

The mockups were never in a prompt. When I kicked off an early version of the planning agent, I didn't expect it to start posting mockups to Upswell for me to choose from and tagging me for review. Once it did, I explicitly added it to the guidelines: this is how I want you to work.

Another time, one of the agents asked if it could make changes to Upswell itself to add a Pending release status, for work that was merged but not yet live, because it had found a gap in its workflow. It was right, so I said yes.

The process also learned from its own mistakes. Every few cycles a review agent wrote a retro, and anything that went wrong became a rule. Early on, the orchestrator force-removed some agents' worktrees without checking them and lost work. The retro turned that into a rule (back up any dirty worktree before removing it) and a git hook that logs every checkout so it couldn't quietly happen again. By the end the repo's tools folder held over a hundred scripts like that, and the agents wrote every one of them.

So I started watching for useful behaviour as well as mistakes, and adding it to the guidelines when I saw it.

## What came out the other end

<div class="stats"><div><b>600k</b><span>lines of code</span></div><div><b>6,600+</b><span>tests</span></div><div><b>9,700</b><span>sprites</span></div><div><b>333k</b><span>words of dialogue</span></div><div><b>832</b><span>recorded decisions</span></div><div><b>~5,000</b><span>commits</span></div></div>

Code was only part of it. By the end the repo held:

- **Game code:** 470,000 lines of GDScript, 169,000 of them tests, with over 6,600 test cases.
- **An art pipeline:** no image generation models. The agents built a scripted pipeline that models things in Blender and renders them down to pixel sprites on a fixed 71 colour palette, with Aseprite files as the editable source. That's 223 Python scripts (95,000 lines), 236 Blender files and 2,190 Aseprite files, producing around 9,700 sprites, 68 characters and 215 tattoo flash designs. The whole art set rebuilds from source in a few minutes.
- **Audio:** music and sound effects generated in code, no samples. 20 scripts produce all 264 sound files.
- **Writing:** 333,000 words of dialogue across 240 files, which is several novels' worth.
- **Tooling:** around 40,000 more lines of Python and shell for builds, releases, the board, tracking flaky tests and pushing builds to my Steam Deck.
- **Decisions:** 832 numbered, dated decisions, each with its reasoning, from D-001 on day one ("Runs of 12 in-game weeks are the structure") to D-832 the day before I wrote this. Alongside those sat 101 design docs and 163 review write-ups.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/character-lineup.png"><img src="{{site.url}}/images/posts/accidental-software-factory/character-lineup.png" alt="Straight out of the art pipeline: every character in four facings, rendered from Blender down to pixel art"></a><figcaption>Straight out of the art pipeline: every character in four facings, rendered from Blender down to pixel art</figcaption></figure>

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/shop-stages.png"><img src="{{site.url}}/images/posts/accidental-software-factory/shop-stages.png" alt="The starting shop as the pipeline draws it: derelict, cleared out, then open for business"></a><figcaption>The starting shop as the pipeline draws it: derelict, cleared out, then open for business</figcaption></figure>

All of it came through nearly 5,000 commits, peaking at 390 in a single day.

## Where it fell down

The writing was the weak spot. Scenes were often incoherent with each other, and some of it simply made no sense. The tests could check that every line was wired up and every trigger fired, but not whether the story held together. Because it was written so fast, catching that meant a fairly large manual review to correct it.

## What did it cost?

All of this ran on a personal Claude Ultra plan, with no API billing on top. Most weeks the agents were running close to 24/7, and I only hit the weekly usage limit a couple of times, usually within 24 hours of it resetting anyway.

For a sense of scale, here are Claude Code's own usage stats for the period. A couple of small side projects ran alongside, but almost all of it was this:

<div class="stats four"><div><b>60.7B</b><span>tokens processed</span></div><div><b>232M</b><span>output tokens</span></div><div><b>394</b><span>sessions</span></div><div><b>46 / 49</b><span>days active</span></div></div>

97% of those tokens were read from the prompt cache. Almost all of that was agents re-reading project context they'd already loaded, which the cache makes cheap. Opus 5.5 did most of the work, and the longest session ran for nearly three days straight.

Some of those sessions ran for days, but they didn't drag days of history around with them. The orchestrating session was told to stay lean and hand the real work to sub agents. Each one started with a clean context, did one job and reported back a short summary. That kept every context small and focused, which kept the agents sharp and the costs down.

## What made it work

The agents were very good at building what I asked for, but knowing what to ask for came from years of building software, and that's most of the reason the project still held together at the end. None of the tooling and architecture below came out of an LLM by chance. I deliberately shaped what we were building around the architecture and tools I wanted the game to sit on top of, and asked for them early.

### Write outcomes, not implementation

The PRD said what to build and nothing about how. That kept my attention on the thing I'm best placed to judge, whether the game is right, and left the agents to own the code.

### Batch your touchpoints

Saving questions for the nightly release meant the agents weren't sat waiting on me, and I got one considered conversation a day instead of constant interruptions.

### Make the board the contract

Each status means one thing and has one owner. An agent doesn't need to know what the others are doing, just which column is theirs and where the card goes next.

### Give agents tools they can drive

Whatever the agents work with needs a good CLI or API. That's why I built Upswell rather than reaching for an existing tool: I needed something lightweight that my agents had real control over. They drove it through a small command line client:

<div class="log"><code>upswell queue</code><span>planned and in-progress items</span><code>upswell show 42</code><span>an item, its comments, attachments</span><code>upswell comment 42 "..." -f a.png</code><span>reply with mockups attached</span><code>upswell start 42 "the plan"</code><span>move it to In Progress</span><code>upswell landed 42 &lt;commit&gt; "..."</code><span>code complete, awaiting release</span><code>upswell ship 1.4.0</code><span>mark the release shipped</span></div>

### Build for extension from day one

The second commit in the repo was a rule about architecture: small focused pieces, composition over inheritance, and new content added through data and registries rather than by editing core code. An architecture doc with worked examples for common changes (a new furniture item, a new customer type, a new save field with its migration) had to be kept up to date by every agent that touched it. By the end, 148 data files drove the game, and all the dialogue lived in its own story format with its own checker, so most new content was a data change rather than a code change.

### Build tools for the people who aren't engineers

I asked for a local web editor so a writer could change conversations, cutscenes, the triggers that start them, events and item descriptions without touching code. It edits only the lines you change, runs the game's own checks on save, and has a preview button that launches the game straight into that scene.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/content-editor.png"><img src="{{site.url}}/images/posts/accidental-software-factory/content-editor.png" alt="The content editor: when a conversation plays, what has to be true first, and the lines themselves, all editable without touching code"></a><figcaption>The content editor: when a conversation plays, what has to be true first, and the lines themselves, all editable without touching code</figcaption></figure>

It also draws every part of the story as a graph, so a writer can see how scenes connect: what plays first, where each choice leads, and what nudges the player along if they stall.

<figure><a href="{{site.url}}/images/posts/accidental-software-factory/story-graph.png"><img src="{{site.url}}/images/posts/accidental-software-factory/story-graph.png" alt="A story graph in the editor: the first morning&#x27;s steps in order, with the replies, nudges and branches hanging off each one"></a><figcaption>A story graph in the editor: the first morning's steps in order, with the replies, nudges and branches hanging off each one</figcaption></figure>

Artists got the same treatment. Generated art lands as Aseprite files, an artist can claim any piece and redraw it by hand, and their version always wins over the generator. None of this ships in the game, and it's built to be removed in a single commit before release.

### Turn repeatable work into skills

Anything done more than a couple of times got written down once as a skill or a script, instead of being worked out from scratch each time. Want a new sprite? There's a skill covering where the files live, which pipeline to run, the palette and design rules, the guardrails, and a checklist to review the result against. Releasing, pushing a build to the Steam Deck and working the board are skills too, and committing, testing and taking screenshots are single commands. That saves tokens, because the agent isn't rediscovering the process, and it keeps each new sprite consistent with the last.

### Test the game, not just the code

Unit tests weren't enough on their own, so I asked for:

- **Screenshot tests:** Steam Deck screenshots rendered from the real game, with automated checks such as a character's name tag never being hidden behind the HUD.
- **Playthroughs:** the game played with a simulated controller as part of the full test run.
- **Soak tests:** a bot plays the real game for hours, logging memory, frame times and errors.
- **Simulations:** a fast-forward of the economy with bot players, to spot pacing problems weeks into a run.
- **A flaky test register:** a test can only be marked flaky with evidence of it failing twice, so a red run never gets waved through.

### Write decisions down

Building up context in the repo, and recording decisions as we went rather than leaving them in my head or buried in old sessions, is why the process worked as well at the end as it did at the start. A few entries from the decision log:

<div class="log"><code>D-001&nbsp;&nbsp;2026-10-18</code><span>Runs of 12 in-game weeks are the structure</span><code>D-061&nbsp;&nbsp;2026-10-20</code><span>Balance moves to the end of the roadmap</span><code>D-137&nbsp;&nbsp;2026-10-24</code><span>Artists work in Aseprite; a hand-drawn file always wins</span><code>D-269&nbsp;&nbsp;2026-11-02</code><span>Only the first place can take a new lease for now</span><code>D-830&nbsp;&nbsp;2026-11-27</code><span>Floor scrub close-up redrawn at pixel scale</span></div>

It also paid off in a way I didn't expect. Several times I asked for something that went against a decision we'd made weeks earlier, and instead of just doing it, the agent called me out. It quoted the decision, when we'd made it and why, then asked whether I wanted to reverse it or rethink the idea.

### Feedback becomes the bottleneck

With the code no longer the constraint, the limit was how fast and how well I could give feedback. The board made feedback easy, which was the whole point, but it also made it too easy. I'd sometimes fire off 20+ ideas in a 10 minute window, and things moved so fast that I stopped thinking them through. I had to course correct a few times, and every time it came down to me asking for conflicting things or not thinking an idea through.

## From hobby project to reality

This is the extreme end, and it was incredibly fun throwing something in one end of the pipe and seeing what came out the other. I wouldn't run a real product this way as it stands.

I know the shape of the codebase, the architecture, where things live and why, from the docs and the decision log. I don't know the detail, and I couldn't tell you what most of the code says. On a hobby project that's fine. On a production system I'd want a better answer, and these would help:

<div class="cards" markdown="1">

- **Gates where they're needed.** The board makes it easy to put a human checkpoint on any move that warrants one, like signing off a plan, reviewing code before it merges or approving a release.
- **Treat the board as untrusted input.** With real users posting feedback, anything on the board or anything the research agent reads online could try to steer an agent. That's a prompt injection risk.
- **Tests for the agents.** If I change a prompt I want to know the agent still behaves.
- **Someone accountable.** A named human owns every change that goes out.

</div>

None of that changes the basic setup though: a backlog that agents pick up, an agent for each stage, and a human steering from the board.

## So where does that leave me?

Over those six weeks my role shifted from writing plans for agents, to writing a PRD and letting them plan, to effectively being a product owner with a board on my phone. I'd move a card, answer a question, playtest a build in the evening, and the team did the rest.

<div class="steps"><div><i>1</i>Writing plans for agents</div><div><i>2</i>Writing a PRD and letting them plan</div><div><i>3</i>Product owner with a board on my phone</div></div>

That doesn't mean I was hands off. I was in it every day, it just made me much more focussed on the outcomes than the how.

There are two weak links left. The first is the machine in my office: if it reboots, or I don't restart a loop, the whole team stops, so it needs hosting somewhere it runs on its own. The second is the cron loops themselves. Waking every agent every 10 minutes to check whether anything has changed is clunky. The next version should be event driven, with an Upswell update triggering the right agent the moment a card moves, rather than agents polling for work.

I set out to take the friction out of the feedback cycle, and I never planned a factory. I just kept removing whatever was in the way. My engineering experience mattered a lot, because it decided what got asked for and whether the result held together. But it also forced me to level up on the product side. The biggest part was defining the north star early and holding myself to it, rather than iterating in small steps that drifted away from where I wanted to end up. After that it was deciding what was worth building, thinking ideas through before firing them off, and giving feedback clear enough to act on.

*If you're curious about the game itself, here's the [Ink & Bone dev trailer](https://www.youtube.com/watch?v=oxN0Gj8KD1s). The agents made that too.*
