---
title: "The Factory Throws a Party"
date: 2026-12-24 00:00:00
subtitle: ''
description: "A follow-up to The Accidental Software Factory: from a Werewolf game that took four weeks to hand-hold, to a factory that turns a 60 second prompt into a party game, and 23 of them on Party Night"
featured_image: '/images/hero-images/the-factory-throws-a-party.jpg'
---

<style>.single-post ul{list-style-position:outside;padding-left:1.4em}.single-post li{margin-top:.7em}.single-post li::marker{color:#999}.single-post .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:24px 0 8px}.single-post .stats div{background:#f4f5f7;border-radius:8px;padding:16px 18px}.single-post .stats b{display:block;font-size:30px;line-height:1.1;color:#2d2f36}.single-post .stats span{display:block;font-size:15px;margin-top:4px}.single-post h3{margin-top:1.6em}.single-post figure{margin:28px 0}.single-post figure img{display:block;margin:0 auto}.single-post figcaption{font-size:15px;line-height:1.5;color:#8a8f98;text-align:center;margin-top:10px}.single-post .excerpt table{width:100%;border-collapse:collapse;font-size:16px}.single-post .excerpt th{text-align:left;font-weight:600;color:#fff;padding:10px}.single-post .excerpt td{border-bottom:1px solid #e3e5e8;padding:10px;vertical-align:top}.single-post .excerpt td:last-child{white-space:nowrap;color:#2d2f36}.single-post .stats.four{grid-template-columns:repeat(4,minmax(0,1fr))}.single-post .cards ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.single-post .cards li{background:#f4f5f7;border-radius:8px;padding:16px 18px;margin:0;font-size:17px;line-height:1.55}.single-post .cards li strong{display:block;color:#2d2f36;margin-bottom:4px}.single-post .steps{display:flex;gap:30px;margin:24px 0}.single-post .steps div{flex:1;background:#f4f5f7;border-radius:8px;padding:14px 16px;font-size:16px;line-height:1.4;color:#2d2f36;position:relative;display:flex;align-items:center;gap:12px}.single-post .steps i{flex:none;width:26px;height:26px;border-radius:50%;background:#2d2f36;color:#fff;font-style:normal;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}.single-post .steps div:not(:last-child)::after{content:"\2192";position:absolute;right:-22px;top:50%;transform:translateY(-50%);color:#8a8f98;font-size:16px}.single-post .log{background:#272822;border-radius:4px;padding:20px 24px;margin:24px 0;display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 28px;align-items:baseline}.single-post .log code{font-family:Menlo,Consolas,monospace;font-size:14px;color:#f8f8f2;background:none;padding:0;white-space:nowrap}.single-post .log span{font-size:15px;line-height:1.45;color:#a9ab9f}@media(max-width:900px){.single-post .stats.four{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.single-post .steps{flex-direction:column;gap:24px}.single-post .steps div:not(:last-child)::after{content:"\2193";right:auto;left:50%;top:auto;bottom:-22px;transform:translateX(-50%)}.single-post h3{font-size:19px;line-height:1.3}.single-post .log{grid-template-columns:minmax(0,1fr);gap:0;padding:16px 18px}.single-post .log code{white-space:normal;overflow-wrap:anywhere;margin-top:10px}.single-post .log code:first-child{margin-top:0}.single-post .excerpt thead{display:none}.single-post .excerpt tr{display:block;padding:10px 0;border-bottom:1px solid #e3e5e8}.single-post .excerpt td{display:block;border:0;padding:2px 10px}.single-post .excerpt td:last-child{font-weight:600}.single-post .stats.four{grid-template-columns:repeat(2,minmax(0,1fr))}.single-post .cards ul{grid-template-columns:1fr}.single-post .excerpt td:last-child{white-space:normal}.single-post .excerpt table{font-size:14px}.single-post .stats{grid-template-columns:repeat(2,minmax(0,1fr))}.single-post .stats b{font-size:24px}}.single-post .video{position:relative;padding-top:56.25%;border-radius:8px;overflow:hidden;background:#000}.single-post .video .soon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#a9ab9f;font-size:18px;background:#272822}.single-post .video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}</style>

This is a follow-up to [The Accidental Software Factory]({{site.url}}/2026/11/29/The-Accidental-Software-Factory/) and what I've been putting through it.

## Never trust a child not to peep

Anyone who knows me knows I love tabletop games, and given a large enough group I will always break out the party games. My family loves social deduction games, and as the kids got old enough to play we hit a gap. Any game where everyone closes their eyes while people with secret identities act in private was never going to work. Never trust a child not to peep.

Last year I fixed that by building a digital spin on one of our favourites, Werewolf. The game plays out on the TV, and players join from their phones, where they get their identity in private and take their night actions without anyone needing to close their eyes.

It was a massive success last Christmas. On the models of the time it also took me about 4 weeks, and I was very hands on, prompting at a very detailed level.

<!-- TODO: photo of the TV + phones setup, or a screenshot of the Werewolf game -->

## One year later

I wanted to revisit it this year to see how far the models had come.

My son wanted something in the same style, the TV runs the game and everyone plays on phones and tablets, but built around drawing. We sat down together over a couple of days and had a much better looking game up and running in about 10% of the time the first one took. It was night and day.

<div class="stats"><div><b>~4 weeks</b><span>last year's Werewolf, hands on</span></div><div><b>~2 days</b><span>this year's drawing game, with my son</span></div><div><b>~10%</b><span>of the time, and it looked better</span></div></div>

## Teaching it to make games

I wanted to see how much further I could push it, so I spent a few nights writing skills and Claude files describing how to build each of the systems these games share, from narration and artwork to leaderboards.

After a couple of evenings I had around 10 small skills and one larger top level one. That one takes a description of a game and builds it start to end in sub agents, with all the guidance on art style and UX living in the smaller skills it calls on.

<div class="log"><code>/new-party-game</code><span>a description in, a finished TV and phones game out</span><code>/learn-to-play-intro</code><span>a narrated first game that explains each step as it happens</span><code>/check-party-game</code><span>audits a game against everything the others have</span><code>/register-party-game</code><span>puts it live: repo, DNS, deploy, catalog and card art</span></div>

<!-- TODO: check this list against the skills you want to show; /create-game in your notes is /new-party-game in ~/.claude/skills -->

The first run built an end to end game from a prompt that took me 60 seconds to write, in about 2 hours.

<div class="stats"><div><b>60 sec</b><span>to write the prompt</span></div><div><b>~2 hours</b><span>to a playable game</span></div><div><b>0</b><span>lines of code from me</span></div></div>

## Every game needs a party

At this point I had 3 games on 3 different URLs, and players had to leave one and join the next every time we switched. It needed a parent level party system that players join once, where they can vote on the next game, keep their scores, and move from game to game through the whole session.

That was a fair bit more complex. After a couple of hours back and forth with Fable we had a plan, I left it running overnight, and came back the next day to a working party system. That became [Party Night](https://partynight.uk).

<div class="steps"><div><i>1</i>Join once from your phone</div><div><i>2</i>Vote on the next game</div><div><i>3</i>Play, scores carry over</div></div>

<!-- TODO: screenshot of the Party Night lobby / game vote on the TV -->

## This is where things escalated....

I hooked up the factory from my previous post and started raising tickets for everything I wanted. New game types, scoring systems, a shop for kitting your player out with accessories, characters to choose from, and finally video trailers for what I'd built.

Some of the best tickets came from playing. Whilst playing games with my family I'd be frantically raising tickets between turns for anything that didn't feel right or that I wanted to add, and we'd see them come online while we were still playing.

<figure><a href="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-board.png"><img src="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-board.png" alt="The Party Night board in Upswell: tickets in progress on the left, each with its agent pipeline, and the Agents page on the right with a change waiting for my review and questions waiting for an answer" style="max-width:960px;width:100%;border-radius:8px"></a><figcaption>The Party Night board in Upswell, in progress on the left and the agents on the right. The tickets are sample data based on what went through the factory this fortnight; the screens are the real thing.</figcaption></figure>

A few of the games that came out the other end:

<div class="cards" markdown="1">

- **Copycat Café** Everyone knows the word. Except one.
- **Gran's Gone Viral** She's got a phone. You finish her posts.
- **Alien Tour Guide** Show Earth to your crew through a translator that keeps breaking.
- **Complaints Department** Terrible complaints come in. Worse replies go out.
- **Dodgy Chilli** One more pepper? Your pot might not survive it.
- **Seagull Brain** Think like the flock. Mind the crab.

</div>

<!-- TODO: pick your favourites; these are taglines straight from the GameSelect catalog -->

## Things I'd never done before

The part I didn't see coming is how much it let me wander into areas I've never touched. Things that I never knew enough to attempt were suddenly doable.

<div class="cards" markdown="1">

- **Video editing.** I'm not even close to having this skill, but suddenly I was a director, describing scenes, music and transitions, and amazing trailers were coming back.
- **Audio narration.** Every game has a narrator, each with their own voice, reading the learn-to-play intro and calling the action.
- **3D models.** Characters and props customised for each game, rendered out of Blender by agents.
- **Payment gateways.** The shop takes real payments, something I'd never wired up before.

</div>

None of these are things I'd have taken on for a hobby project a year ago. Each would have been a weekend of tutorials before I made anything I liked. Now the first attempt is minutes away, and I get to spend my time on whether it's any good.

<!-- TODO: swap the placeholder div for <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Party Night trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe> -->
<figure><div class="video"><div class="soon">Trailer coming soon</div></div><figcaption>The Party Night trailer. I described the scenes, the factory made it.</figcaption></figure>

## My job changed

My role in this loop has completely shifted from writing detailed low level prompts and application code to writing the systems the factory needs to do it without me.

<div class="steps"><div><i>1</i>Prompting every detail of one game</div><div><i>2</i>Writing skills that build a game</div><div><i>3</i>Raising tickets for the factory</div></div>

At times the factory was building 3 separate games from scratch in parallel.

<figure><a href="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-agents.png"><img src="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-agents.png" alt="The Agents page: two tickets waiting on me, four in flight with Discovery, Coder, QA, Chaos QA, Reviewer and Land steps, and the day's time, tokens and runs per role" style="max-width:820px;width:100%;border-radius:8px"></a><figcaption>A busy evening on the Agents page: what is waiting on me, what each agent is doing, and what it all cost. Sample data again.</figcaption></figure>

<figure><a href="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-ticket.png"><img src="{{site.url}}/images/posts/the-factory-throws-a-party/upswell-ticket.png" alt="One ticket's run history: QA sent the first attempt back with two fixes, and the Coder is on its second attempt" style="max-width:820px;width:100%;border-radius:8px"></a><figcaption>One ticket up close: QA sent the first attempt back, and the Coder is on round two.</figcaption></figure>

At the current count there are 23 games wired up to the party system, all with narration in different voices and 3D models customised for each game, and adding a new one takes a couple of hours.

<div class="stats four"><div><b>23</b><span>games on Party Night</span></div><div><b>~10</b><span>skills behind each one</span></div><div><b>~2 hours</b><span>to add a new game</span></div><div><b>1</b><span>very busy machine</span></div></div>

The limiting factor now is my machine. It's often flat out running test packs, 3D renders and audio narration all at once.

## Tests are what let it go fast

None of this speed is any use if every new game quietly breaks the last one. When it was just one game last year, I spent a lot of time after each release playtesting it myself, opening multiple browsers and running a game end to end. That absolutely did not scale to the pace of change coming out of the factory, with 23 games plugged into one party system and several of them changing at once.

The automated tests are what let me carry on moving at pace. They need to give me enough confidence that if they pass, the build can ship. If a green run still means I have to go and check things by hand, the factory is back to waiting on me.

<div class="cards" markdown="1">

- **Green means shippable.** If the tests pass, it goes out. No "let me just check it first".
- **Bugs become tests.** When something does slip through, the fix comes with a test, so it can't come back.

</div>

## Closing thoughts

<!-- DRAFT: closing thoughts, rewrite in your own words -->

A year ago the question was whether the model could write the game. Now the code is the easy part, and the interesting work is everything around it: deciding what makes these games feel like a set, writing that down once as skills, and building a party they can all plug into.

The bit I enjoyed the most was picking up areas I have no experience in, or even an idea where to start. I can't direct a trailer, voice a narrator, model a character in 3D or set up a payment gateway from memory, but I can describe what I want clearly enough for the factory to do it, and that turns out to be most of the job.

Is all of this AI slop? I'm honestly still not sure. But if it's delivering value and some fun, does it matter?

And the best test pack of all is still the same as last year: a living room full of family on Christmas Day, nobody closing their eyes.

## Give it a go

We've been enjoying it in our house, and it'll be coming out again over Christmas. If you fancy trying it with your own family or friends, open [partynight.uk](https://partynight.uk) on the TV and everyone joins on their phone.

Merry Christmas!
