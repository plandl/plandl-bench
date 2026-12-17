# Method and scoring

The benchmark asks one thing: given a picture of a floor plan, how close does a vision model's
[PlanDL](https://plandl.org/) plan come to the building in the picture? This page says what each model is shown and
told, how its answer is checked, and how the result becomes a number. The results are in the [README](README.md).

## The picture

The published table uses one picture, the hardest of the thirteen the suite has: `house`, a one-storey house.

| | |
|---|---|
| Rooms | 14, and a terrace and a porch |
| Doors and openings | 15 |
| Windows | 13 |
| Furniture | 47 pieces |
| Picture | 1600 pixels wide, PlanDL's own drawing |
| Written on it | The overall width and depth, and each room's area in square metres |

It is hard because little is written down. No room has a name, so its use has to be read from its furniture. Only two
lengths are given, so every wall has to be measured against them. Several rooms are L-shaped, and some are under 3 m².

The right answer is the plan the picture is drawn from: [plans/house.plandl](plans/house.plandl). So the benchmark knows
exactly where every wall, door, window and piece of furniture is. [PlanDL's drawing of it](results/drawings/right-plan.svg)
shows what the models are asked to find. `drawHouse` in [src/draw.ts](src/draw.ts) adds the two lengths and the areas.

Twelve more pictures are drawn from smaller homes: PlanDL's own style, an
estate agent's, a blueprint's and a sketch's; in metres, in feet and inches, and with no sizes; clean, scanned askew,
photographed at an angle, and small and blurred. They are easier, and they are not in the published table.

## What a model is told

Every model gets the same text and the same picture (`npm run bench -- --prompt` prints the text):

1. **The task** ([src/loop.ts](src/loop.ts)): reproduce the building as drawn, how to find the walls, the scale, the
   rooms, doors and furniture, and the answer's format.
2. **PlanDL's main specification**, whole: what `npx plandl spec --main` prints, some 77 KB. It has the language and the
   checker's rules, for everything an ordinary home needs. No model is assumed to know PlanDL.
3. **The picture**, with "Convert this floor plan to PlanDL."

No model gets examples of a picture with its plan, any tools, or any other help with the picture, such as measured
walls.

## The loop

A model has up to three rounds, since PlanDL has a checker and a real import would use it:

1. The model answers with a plan.
2. PlanDL's checker reads the plan. Its errors go back to the model, each with its line. So does furniture that can't
   stand where it was put: on another piece, in a door's swing, or across a doorway. That is asked about once.
3. An answer that was cut off, that has lost most of the plan before it, or that covers under 40% of its own grid is
   asked for again.

The import ends with the first plan that has no errors, once any misplaced furniture has been asked about. If errors are
left after the third round, the lines of doors, windows and furniture that cause them are taken out. If the plan is
still not valid, there is no plan, and the run scores 0.

The model never sees the right answer or its score, only what the checker says about its own plan. This is the loop
behind Import on [plandl.com](https://plandl.com/). Import gives its model a shorter core of the specification.

## Settings

- **Every call goes through [OpenRouter](https://openrouter.ai/)**, to whichever host it picks among those that accept
  all the settings. The records name the host of each call.
- **Reasoning at medium effort.** Where a model has no medium, it gets the next level up, high. Where it has no levels,
  reasoning is switched on. [src/models.ts](src/models.ts) has each model's setting.
- **Answers of up to 100,000 tokens**, reasoning included, or the model's own limit if that is lower.
- **Temperature and the rest** are left as the host sets them.
- **30 minutes** for an import. A run that goes over, or whose call fails, says nothing about the model's reading. It
  has no score, and is listed apart.

## Which models

From each maker, the newest model of each size that OpenRouter listed on 17 December 2026 as reading pictures and
writing text. Left out:

- **older versions** of a listed model;
- **the same model sold another way:** batch, free, confidential and "pro" variants, `latest` aliases, and Claude
  Mythos 5.2, which OpenRouter describes as the same model as Fable 5.2;
- **models made from a listed maker's model by someone else;**
- **routers** that pass a request to other makers' models;
- **models for something else:** making images, web pages, web search, medicine, law, security or robots.

## The score

The score goes from 0 to 100. [src/score.ts](src/score.ts) works it out, with no model or person judging.

First the two plans are laid over each other, each fitted to the box round its rooms, and every true room is matched
with the room that overlaps it most. A match needs an overlap (the shared area over the area of both together) of at
least 30%. **Rooms are matched by place, never by name**, so "Bath" for "Bathroom" costs nothing and a room in the wrong
place does.

| Part | Points | What it measures |
|---|---|---|
| Furniture | 25 | Pieces of the right kind, in the right room, in the right place |
| Room overlap | 20 | The mean overlap of the rooms with their matches; a missing or an extra room counts as 0 |
| Doors and openings | 20 | Each one joins the right two rooms, or a room and the outside |
| Windows | 10 | Each one is in the right room, on the right side |
| Room types | 10 | The share of true rooms whose match has the right type |
| Sizes | 10 | Half for room areas (none at a mean error of 25%), half for the outline (none at 15%) |
| Adjacency | 5 | The right pairs of rooms share a wall |

Furniture, doors, windows and adjacency are F1 scores: what is missing and what is made up both cost.

**Furniture.** Within each pair of matched rooms, pieces of one kind are paired nearest first. A pair gets half its
credit for being there, and half for where it stands: all of that within 30 cm of the true place, falling to none at
1 m.

**The cap.** A plan scores **80 at most** if any piece of furniture overlaps another, stands in a door's swing or blocks
a doorway, because someone has to put that right before the plan can be used. Such a piece also gets nothing for its
place. The right plan has none. The table shows each score without the cap too.

**More than one right answer.** Where the drawing doesn't say what a room is for, more than one type is right, and where
two spaces stand wide open to each other, reading them as one room is as right as two. [src/cases.ts](src/cases.ts)
lists these for each picture.

## The columns

| Column | What it is |
|---|---|
| Score, Without the cap | As above |
| Rooms found | True rooms with a match |
| Room overlap, Doors, Windows, Furniture | Those parts of the score, as percentages |
| Misplaced | Pieces that overlap another, stand in a door's swing or block a doorway |
| Errors by round | What the checker found in each answer: "5, 0" is five errors, then none |
| Time | All the model's calls together, without waiting for a busy host |
| Output tokens | Over all rounds, reasoning included |
| Cost | What OpenRouter billed for the import, with any discount for cached input |

## Red in the drawings

[results/plans.md](results/plans.md) shows every model's plan as PlanDL draws it. Red is what PlanDL's checker finds
wrong in the plan itself, numbered as in the list below each drawing, and every piece the cap counts as misplaced. It
finds nothing wrong in the right plan. Three kinds of warning are left out: a grid line that nothing uses and an overall
size that differs from the grid's, which have no spot in a drawing, and a wardrobe that stops a few centimetres short of
a wall.

Red is not the score. The checker never sees the picture, so a missing window or a room in the wrong place is not
marked. [src/gallery.ts](src/gallery.ts) makes the drawings.

## How far to trust it

- **It is one picture.** It shows who can read this drawing, not every drawing. Another style may suit another model.
- **It is one run of each model**, unless the table has a Runs column. The same model on the same picture can give quite
  different plans: in an earlier round of this benchmark, GPT-6.2 Sol's nine runs on three houses mostly scored 80 to 97,
  and one scored 10. Take neighbours in the table as equal.
- **The cap makes steps.** Of two plans that are equally good, one sofa 5 cm into a door's swing puts one at 80. The
  column without the cap shows how close they are.
- **The picture is clean and in PlanDL's own style.** A scan, a photo or a sheet with more on it may be harder to read.
- **The prompt was written with GPT and Claude models**, and improved after seeing how they read three houses, one of them
  with almost the same layout as this one. That may favour them.
- **Hosts differ.** The same open model can be served in different ways, and OpenRouter chooses.

## Changing it

The prompt has a number, a hash of everything the model is told. A table only has runs with the number in use, so a
change to the task or to PlanDL's specification starts a new one. A change to the score applies to all kept runs:
`npm run report` scores them again, without calling a model.
