# Results

PlanDL 0.9.5, prompt 82b1b41e. Made by `npm run report` from [runs.jsonl](runs.jsonl), which has every answer. [METHOD.md](../METHOD.md) says what the columns mean.

## house

| # | Model | Maker | Score | Without the cap | Rooms found | Room overlap | Doors | Windows | Furniture | Misplaced | Errors by round | Time | Output tokens | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Claude Fable 5.2 | Anthropic | **96.5** | 96.5 | 14 of 14 | 94% | 100% | 100% | 98% | 0 | 4, 0 | 259 s | 26.6k | $1.492 |
| 2 | GPT-6.2 Sol | OpenAI | **96.5** | 96.5 | 14 of 14 | 99% | 100% | 100% | 88% | 0 | 4, 0 | 121 s | 8.5k | $0.158 |
| 3 | GPT-6.3 Astra | OpenAI | **95.9** | 95.9 | 14 of 14 | 99% | 100% | 100% | 86% | 0 | 5, 0 | 97 s | 5.5k | $0.515 |
| 4 | Gemini 4 Neon | Google | **95.9** | 95.9 | 14 of 14 | 94% | 100% | 100% | 92% | 0 | 1, 0 | 658 s | 66.2k | $1.086 |
| 5 | Qwen4 Max | Qwen | **92.5** | 92.5 | 14 of 14 | 88% | 97% | 100% | 85% | 0 | 0, 0 | 1047 s | 107.3k | $0.504 |
| 6 | Claude Opus 5.5 | Anthropic | **91.6** | 91.6 | 14 of 14 | 93% | 97% | 96% | 87% | 0 | 0, 0 | 243 s | 23.0k | $0.676 |
| 7 | Kimi K3.1 Pro | MoonshotAI | **91.0** | 91.0 | 14 of 14 | 92% | 93% | 100% | 85% | 0 | 3, 0 | 510 s | 57.5k | $0.639 |
| 8 | Gemini 4 Carbon | Google | **80.0** | 94.5 | 14 of 14 | 88% | 100% | 96% | 95% | 1 | 1, 29, 2 | 1272 s | 97.1k | $2.180 |
| 9 | GPT-6.1 Terra | OpenAI | **80.0** | 93.9 | 14 of 14 | 97% | 100% | 100% | 85% | 2 | 4, 0, 0 | 331 s | 12.2k | $0.101 |
| 10 | Gemini 4 Hydrogen | Google | **80.0** | 85.6 | 14 of 14 | 83% | 83% | 96% | 81% | 1 | 0, 0 | 250 s | 44.9k | $0.418 |
| 11 | GLM 5.3 Flash | Z.ai | **80.0** | 80.8 | 14 of 14 | 79% | 93% | 77% | 66% | 1 | 0, 0 | 451 s | 114.2k | $0.072 |
| 12 | Muse Ember 1.1 | Meta | **76.6** | 76.6 | 14 of 14 | 85% | 90% | 64% | 56% | 1 | 6, 0 | 52 s | 17.3k | $0.008 |
| 13 | GLM 5.4 | Z.ai | **75.3** | 75.3 | 14 of 14 | 75% | 80% | 96% | 68% | 1 | 1, 1, 0 | 235 s | 71.5k | $0.372 |
| 14 | Muse Wonder | Meta | **74.9** | 74.9 | 14 of 14 | 81% | 93% | 64% | 64% | 3 | 3, 0 | 93 s | 16.7k | $0.457 |
| 15 | Gemini 4 Argon | Google | **72.9** | 72.9 | 14 of 14 | 65% | 93% | 92% | 64% | 4 | 23, 3, 0 | 114 s | 7.8k | $0.315 |
| 16 | DeepSeek V4.1 Flash 1214 | DeepSeek | **72.2** | 72.2 | 14 of 14 | 79% | 87% | 67% | 46% | 4 | 1, 1, 0 | 881 s | 146.2k | $0.057 |
| 17 | Claude Sonnet 5.5 | Anthropic | **69.0** | 69.0 | 14 of 14 | 90% | 100% | 92% | 16% | 0 | 0 | 81 s | 9.7k | $0.192 |
| 18 | MiMo-V2.6-Pro | Xiaomi | **65.2** | 65.2 | 14 of 14 | 70% | 73% | 50% | 50% | 2 | 1, 0 | 1425 s | 258.1k | $0.814 |
| 19 | Claude Haiku 5.5 | Anthropic | **64.9** | 64.9 | 14 of 14 | 72% | 71% | 70% | 46% | 0 | 0 | 239 s | 54.7k | $0.032 |
| 20 | Qwen4 35B A3B | Qwen | **55.0** | 55.0 | 13 of 14 | 66% | 48% | 70% | 39% | 0 | 1, 1, 0 | 135 s | 38.6k | $0.018 |
| 21 | Muse Spark 1.3 | Meta | **46.2** | 46.2 | 12 of 14 | 49% | 26% | 69% | 38% | 7 | 2, 0 | 420 s | 37.5k | $0.228 |
| 22 | Glimpse | Elorian | **45.1** | 45.1 | 11 of 14 | 52% | 40% | 54% | 33% | 6 | 33, 7, 0 | 171 s | 37.9k | $0.138 |
| 23 | GPT-6 Luna | OpenAI | **37.7** | 37.7 | 11 of 14 | 39% | 39% | 61% | 23% | 4 | 7, 2, 2 | 138 s | 17.2k | $0.013 |
| 24 | Qwen3.8 Flash | Qwen | **36.7** | 36.7 | 10 of 14 | 31% | 32% | 52% | 31% | 2 | 16, 6, 0 | 1091 s | 55.3k | $0.040 |
| 25 | Mistral Large 4 | Mistral | **33.3** | 33.3 | 10 of 14 | 40% | 13% | 36% | 24% | 8 | 1, 3, 69 | 1798 s | 181.2k | $0.421 |
| 26 | Gemma 4 31B | Google | **31.3** | 31.3 | 12 of 14 | 49% | 18% | 12% | 19% | 3 | 13, 18, 1 | 56 s | 17.9k | $0.014 |
| 27 | Inkling 2 Small | Thinking Machines | **29.6** | 29.6 | 9 of 14 | 34% | 13% | 61% | 21% | 7 | 7, 0 | 296 s | 54.8k | $0.065 |
| 28 | Nemotron 3.5 Super VL | NVIDIA | **17.5** | 17.5 | 7 of 14 | 25% | 0% | 17% | 15% | 7 | 18, 1, 30 | 186 s | 129.8k | $0.067 |
| 29 | Grok 4.7 | SpaceXSI | **0.0** | no valid plan |  |  |  |  |  |  | 3, 1, 2 | 1163 s | 120.6k | $0.848 |
| 30 | Step 5 | StepFun | **0.0** | no valid plan |  |  |  |  |  |  | 31, 38, 17 | 79 s | 19.9k | $0.096 |
| 31 | Nova 2 Lite | Amazon | **0.0** | no valid plan |  |  |  |  |  |  | 10, 60, 11 | 89 s | 16.7k | $0.070 |
| 32 | Command A+ | Cohere | **0.0** | no valid plan |  |  |  |  |  |  | not-a-plan | 117 s | 18.4k | $0.035 |
| 33 | Ling 3.2 Air | inclusionAI | **0.0** | no valid plan |  |  |  |  |  |  | 1 | 259 s | 39.1k | $0.067 |

No result, because the calls failed:

- MiniMax M4: TimeoutError: The operation was aborted due to timeout
- Hy4: TimeoutError: The operation was aborted due to timeout
- Seed 2.1 Turbo: TimeoutError: The operation was aborted due to timeout

33 finished runs, $13.57 in all with the failed ones.
