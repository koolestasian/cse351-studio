# UW CSE 351 Final Exam Studio (`26au`)

**Live Site:** <https://khanhpham.dev/cse351-studio/>

A zero-clutter, cold-start adaptive study studio built for **UW CSE 351: The Hardware/Software Interface** (Autumn 2026, Prof. Elba Garza). Designed to take you from 0% to 100% across all final exam topics with paper-exam fidelity.

## What's Inside

* **Cold-Start Learn First Cards:** Concise 60-second concept cards before your first problem on each module, aligned with the 26au Final Reference Sheet (`ref-final.pdf`).

* **57-Angle Procedural Question Engine:** Generates unique, programmatically verified CSE 351 problems across all 9 exam modules—Pointers & Endianness, Structs & Alignment (with interactive byte-layout grids, nested structs, AoS vs. SoA, and Part B/C follow-ups), Caching (TIO, AMAT, set ranges, strided prefetchers, LRU traces), Virtual Memory (TLB + page-table walks, multi-level page tables), Heap & Dynamic Memory (explicit free lists, coalescing, segment ranking), Processes (`fork`/`wait`/`exit` DAG tracing, short-circuiting, orphan reaping), x86-64 Assembly & Buffer Overflow, Number Representation (IEEE 754, two's complement, bitwise extraction), and C vs. Java.

* **Universal Past-Exam Follow-Ups (+2 pts):** Every problem pairs its core calculation or diagram with a graded Part B/C conceptual twist drawn from recent UW CSE 351 finals (`26su`, `26sp`, `26wi`, `25au`, `25su`).

* **Adaptive Scheduler (BKT + FSRS-5 + Elo):** Tracks mastery per module, escalates difficulty from Tier 1 → Tier 3, enforces skill/angle cooldowns, and deduplicates up to 160 recent stems.

* **Built-in Reference & Cheat Sheet Overlays:** Quick-toggle `Cheat Sheet (C)` blueprint (zero overlap with `ref-final.pdf`), `Ref Sheet`, and timed **Mock Exam** mode.

## Optional Live AI Layer (BYOK)

Click **AI Layer** in the top bar to enable real-time AI question synthesis targeted at your weakest module and recent misses. Your API key is stored **only in your browser's `localStorage`** and never touches this repository.

* **OpenRouter (recommended):**

  * Provider: `OpenAI / Ollama / LM Studio`

  * Endpoint URL: `https://openrouter.ai/api/v1/chat/completions`

  * Model: `deepseek/deepseek-v4.1-flash-1214` (fast & low-cost), `google/gemini-2.5-flash`, or `openrouter/free`

* **Google Gemini API:**

  * Provider: `Google Gemini API`

  * Model: `gemini-2.5-flash`

* **Local LLM (Ollama / LM Studio):**

  * Start Ollama with `OLLAMA_ORIGINS="*" ollama serve` and point Endpoint URL to `http://localhost:11434/v1/chat/completions` (leave API key blank).

If an API call fails or is offline, the Studio automatically falls back to the 57-angle procedural engine.

## Run Locally

```
python3 -m http.server 8000

```

Then open [http://localhost:8000](https://www.google.com/search?q=http%3A%2F%2Flocalhost%3A8000).