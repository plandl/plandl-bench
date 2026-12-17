# PlanDL benchmark

How well do vision models read a floor plan? Each model here is shown a picture of a house plan and writes it in
[PlanDL](https://plandl.org/), a small language for floor plans. The result is compared with the right plan: rooms,
walls, doors, windows and every piece of furniture.

## Results

17 December 2026, PlanDL 0.9.5. One picture, the hardest of the suite: a plan of a house with 14 rooms, 15 doors and
openings, 13 windows and 47 pieces of furniture. No room has a name on it. One run of each model, so take scores a few
points apart as equal.

| The right plan | Claude Fable 5.2, 96.5 |
|---|---|
| ![The right plan: an office, three bedrooms, three bathrooms and a row of small rooms round a living room, with a terrace at the top](results/drawings/right-plan.svg) | ![Claude Fable 5.2's plan, almost the same, with two shallow wardrobes marked](results/drawings/claude-fable-5.2.svg) |
| **Gemini 4 Carbon, 80.0 (94.5 without the cap)** | **Gemma 4 31B, 31.3** |
| ![Gemini 4 Carbon's plan: the same rooms, with a chair of the terrace table in a door's swing marked](results/drawings/gemini-4-carbon.svg) | ![Gemma 4 31B's plan: rooms of the wrong size in the wrong places, most of them marked](results/drawings/gemma-4-31b-it.svg) |

Red is what PlanDL's checker finds wrong in the plan itself. **[Every model's plan, with its issues](results/plans.md)**

<!-- results -->
| # | Model | Maker | Score | Without the cap | Doors | Windows | Furniture | Time | Cost |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Claude Fable 5.2 | Anthropic | **96.5** | 96.5 | 100% | 100% | 98% | 259 s | $1.49 |
| 2 | GPT-6.2 Sol | OpenAI | **96.5** | 96.5 | 100% | 100% | 88% | 121 s | $0.16 |
| 3 | GPT-6.3 Astra | OpenAI | **95.9** | 95.9 | 100% | 100% | 86% | 97 s | $0.52 |
| 4 | Gemini 4 Neon | Google | **95.9** | 95.9 | 100% | 100% | 92% | 658 s | $1.09 |
| 5 | Qwen4 Max | Qwen | **92.5** | 92.5 | 97% | 100% | 85% | 1047 s | $0.50 |
| 6 | Claude Opus 5.5 | Anthropic | **91.6** | 91.6 | 97% | 96% | 87% | 243 s | $0.68 |
| 7 | Kimi K3.1 Pro | MoonshotAI | **91.0** | 91.0 | 93% | 100% | 85% | 510 s | $0.64 |
| 8 | Gemini 4 Carbon | Google | **80.0** | 94.5 | 100% | 96% | 95% | 1272 s | $2.18 |
| 9 | GPT-6.1 Terra | OpenAI | **80.0** | 93.9 | 100% | 100% | 85% | 331 s | $0.10 |
| 10 | Gemini 4 Hydrogen | Google | **80.0** | 85.6 | 83% | 96% | 81% | 250 s | $0.42 |
| 11 | GLM 5.3 Flash | Z.ai | **80.0** | 80.8 | 93% | 77% | 66% | 451 s | $0.07 |
| 12 | Muse Ember 1.1 | Meta | **76.6** | 76.6 | 90% | 64% | 56% | 52 s | $0.01 |
| 13 | GLM 5.4 | Z.ai | **75.3** | 75.3 | 80% | 96% | 68% | 235 s | $0.37 |
| 14 | Muse Wonder | Meta | **74.9** | 74.9 | 93% | 64% | 64% | 93 s | $0.46 |
| 15 | Gemini 4 Argon | Google | **72.9** | 72.9 | 93% | 92% | 64% | 114 s | $0.31 |
| 16 | DeepSeek V4.1 Flash 1214 | DeepSeek | **72.2** | 72.2 | 87% | 67% | 46% | 881 s | $0.06 |
| 17 | Claude Sonnet 5.5 | Anthropic | **69.0** | 69.0 | 100% | 92% | 16% | 81 s | $0.19 |
| 18 | MiMo-V2.6-Pro | Xiaomi | **65.2** | 65.2 | 73% | 50% | 50% | 1425 s | $0.81 |
| 19 | Claude Haiku 5.5 | Anthropic | **64.9** | 64.9 | 71% | 70% | 46% | 239 s | $0.03 |
| 20 | Qwen4 35B A3B | Qwen | **55.0** | 55.0 | 48% | 70% | 39% | 135 s | $0.02 |
| 21 | Muse Spark 1.3 | Meta | **46.2** | 46.2 | 26% | 69% | 38% | 420 s | $0.23 |
| 22 | Glimpse | Elorian | **45.1** | 45.1 | 40% | 54% | 33% | 171 s | $0.14 |
| 23 | GPT-6 Luna | OpenAI | **37.7** | 37.7 | 39% | 61% | 23% | 138 s | $0.01 |
| 24 | Qwen3.8 Flash | Qwen | **36.7** | 36.7 | 32% | 52% | 31% | 1091 s | $0.04 |
| 25 | Mistral Large 4 | Mistral | **33.3** | 33.3 | 13% | 36% | 24% | 1798 s | $0.42 |
| 26 | Gemma 4 31B | Google | **31.3** | 31.3 | 18% | 12% | 19% | 56 s | $0.01 |
| 27 | Inkling 2 Small | Thinking Machines | **29.6** | 29.6 | 13% | 61% | 21% | 296 s | $0.06 |
| 28 | Nemotron 3.5 Super VL | NVIDIA | **17.5** | 17.5 | 0% | 17% | 15% | 186 s | $0.07 |
| 29 | Grok 4.7 | SpaceXSI | **0.0** | no valid plan |  |  |  | 1163 s | $0.85 |
| 30 | Step 5 | StepFun | **0.0** | no valid plan |  |  |  | 79 s | $0.10 |
| 31 | Nova 2 Lite | Amazon | **0.0** | no valid plan |  |  |  | 89 s | $0.07 |
| 32 | Command A+ | Cohere | **0.0** | no valid plan |  |  |  | 117 s | $0.04 |
| 33 | Ling 3.2 Air | inclusionAI | **0.0** | no valid plan |  |  |  | 259 s | $0.07 |
<!-- end of results -->

**The cap:** a plan with furniture on other furniture, in a door's swing or across a doorway scores 80 at most.

**The zeros** have different reasons:

- Grok 4.7, Step 5 and Nova 2 Lite wrote plans that PlanDL's checker still refused after three rounds.
- Command A+ said that the picture was too complex to turn into a plan.
- Ling 3.2 Air spent its first answer on reasoning, and then said that it couldn't do it reliably.

MiniMax M4, Hy4 and Seed 2.1 Turbo are not in the table: none of them finished within the 30 minutes an import may take,
in two tries each.

The [full table](results/README.md) has more columns, and [runs.jsonl](results/runs.jsonl) has every answer.


How the benchmark works, what each part of the score is worth and how far to trust it: **[METHOD.md](METHOD.md)**.

## Running it

You need Node.js 24 or later and an [OpenRouter](https://openrouter.ai/) key. **Every run costs money.**

```sh
npm install
export OPENROUTER_API_KEY=...
npm run bench -- --models gpt-6-luna --budget 1
```

The pictures are drawn from the plans in [plans/](plans/) the first time they are needed. Four of them are made to look
photographed, scanned or small, which takes [ImageMagick](https://imagemagick.org/) (`magick`).

| Option | What it does |
|---|---|
| `--models <ids>` | Only these models, by OpenRouter id, with or without the maker. All of them if not given |
| `--cases <ids>` | These pictures, or `all`. `house`, the one in the table, if not given |
| `--times <n>` | Runs each model until it has n finished runs of each picture |
| `--budget <dollars>` | Starts no new import once this much is spent, 5 if not given. Those already going finish |
| `--parallel <n>` | Imports at a time, 6 if not given |
| `--list` | Prints the models and their prices, free |
| `--prompt` | Prints what every model is told, free |

Every run is added to [results/runs.jsonl](results/runs.jsonl) with the model's answers, its tokens and its bill.
Finished runs are not paid for again. `npm run report` makes the tables and drawings from that file, free.

To add a model, add a line to [src/models.ts](src/models.ts).

## What is where

- [METHOD.md](METHOD.md): the method and the scoring.
- [results/](results/): the [full table](results/README.md), [every model's plan](results/plans.md) with its issues in red, and
  [every run](results/runs.jsonl) with the model's answers.
- [plans/](plans/): the right answers.
- [src/loop.ts](src/loop.ts): the prompt, and the rounds with PlanDL's checker. [src/misplaced.ts](src/misplaced.ts):
  furniture that can't stand where it was put. [src/score.ts](src/score.ts): the score.
- [src/cases.ts](src/cases.ts), [src/draw.ts](src/draw.ts): the pictures. [src/openrouter.ts](src/openrouter.ts): the
  model calls. [src/run.ts](src/run.ts), [src/report.ts](src/report.ts),
  [src/gallery.ts](src/gallery.ts): the runner, the tables and the drawings.

`npm test` checks all of it without calling a model.

## License

[MIT](LICENSE)
