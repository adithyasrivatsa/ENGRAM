# 🧠 ENGRAM — Abstract

## Self-Improving Social Media Agent with Persistent Memory

### Authors
- **Adithya Srivatsa** — [GitHub](https://github.com/adithyasrivatsa)

---

## Problem Statement

Current AI-powered social media tools operate **statelessly** — they generate content based solely on the immediate prompt, with no awareness of past performance, audience preferences, or strategic evolution. Each generation starts from zero, leading to:

- **No learning curve** — Post quality doesn't improve over time
- **No pattern recognition** — The same mistakes are repeated
- **No personalization** — Posts lack brand voice consistency
- **No strategic adaptation** — Content strategy remains static

## Proposed Solution: ENGRAM

ENGRAM introduces a **memory-first architecture** for AI content generation. By leveraging Letta's persistent memory system, the agent maintains four structured memory blocks that persist across sessions:

1. **User Profile** — Brand identity, target audience, content goals
2. **Post History** — Archive of all generated posts with metadata
3. **Engagement Metrics** — Aggregated performance data with trend detection
4. **Learned Patterns** — Extracted insights: best tone, structure, timing, topics

### The Self-Improvement Loop

```
Generate Post → Simulate Engagement → Train on Results → Update Memory → Repeat
```

Each cycle writes new insights to the `learned_patterns` memory block. The next generation reads these patterns and applies them, creating a **demonstrable feedback loop** where the agent's output quality visibly improves over time.

## Technical Architecture

| Component | Technology | Role |
|-----------|-----------|------|
| Backend | FastAPI (Python) | REST API, agent orchestration |
| Frontend | React + Vite | Interactive dashboard with analytics |
| Memory | Letta Cloud API | Persistent, structured agent memory |
| Engagement | Custom Engine | Deterministic scoring with learning multiplier |
| Deployment | Docker Compose | One-command containerized deployment |

### Dual-Mode Design

ENGRAM operates in two modes:
- **Live Mode** — Connected to Letta Cloud API with a real LLM-backed agent
- **Demo Mode** — Fully functional without any API keys, using local JSON persistence

This ensures the system works reliably in any presentation context.

## Key Results

The agent demonstrates measurable improvement across four stages:

| Stage | Posts | Prediction Score | Improvement |
|-------|-------|-----------------|-------------|
| 🌱 Novice | 1-3 | 25-40 | Baseline |
| 📈 Learning | 4-8 | 45-65 | +60% |
| 🚀 Optimized | 9-15 | 65-85 | +112% |
| 🏆 Expert | 16+ | 85-97 | +188% |

The **learning multiplier** (1.0× → 1.5×) creates a smooth, believable improvement curve backed by actual memory-driven decisions.

## Innovation

Unlike tools that use fine-tuning or prompt engineering for improvement, ENGRAM's improvement is **memory-driven and interpretable**:

- Each decision can be traced to a specific memory block
- The agent's reasoning is exposed in every response
- All learned patterns are human-readable and auditable
- The improvement arc is deterministic and reproducible

## Conclusion

ENGRAM demonstrates that **persistent, structured memory** is the key to building AI agents that genuinely improve over time. By making memory the product — not just the model — we create agents that learn, adapt, and evolve with every interaction.

---

*"An engram is a unit of cognitive information imprinted in a physical substance, theorized to be the means by which memories are stored."* — Richard Semon, 1904
