# Claude Desktop Skills: Visual Guide

**The 80% Token Reduction Framework**

---

## What Are Skills?

**Skills = Pre-loaded instructions that Claude follows automatically**

### The Difference

> **❌ Without Skills**
> 800 tokens | Asks questions | Slow

→

> **✅ With Skills**
> 150 tokens | Just executes | Fast

**Result:** 80% fewer tokens, zero questions asked

---

## How Skills Work

📁 **SKILL.md** → ⚙️ **Install** → 🎯 **Auto-Activate** → ⚡ **Execute**

**Key Point:** Once installed, skills persist forever. No re-explaining needed.

---

## Skills vs Sub-Agents vs MCPs

🎭 **Skills** → 🤖 **Sub-Agents** → ⚙️ **MCPs**

| Type | Purpose | Activation | Example |
|------|---------|------------|---------|
| **Skills** | Behavior modification | Auto | Concise responses |
| **Sub-Agents** | Complex workflows | Manual | Master Log Updater |
| **MCPs** | External services | On-demand | Notion API |

---

## The Token Problem (Without Skills)

📝 **Task 1** (800 tokens) → 📝 **Task 2** (800 tokens) → 📝 **Task 3** (800 tokens) → ⚠️ **Context Full** (Must restart)

**Traditional:** 25-30 tasks before context window fills

---

## The Solution (With Skills)

⚡ **Task 1** (150 tokens) → ⚡ **Task 2** (150 tokens) → ⚡ **Task 3** (150 tokens) → 🚀 **Keep Going** (200 tasks possible)

**With Skills:** 150-200 tasks in single conversation

---

## Real Example: Dashboard Generation

### Traditional Way

**Step-by-step process:**

1. 📤 **Upload CSV** (50 tokens)
2. ❓ **Claude asks:** "What charts?" (200 tokens)
3. 💬 **You answer:** "Sales trends" (30 tokens)
4. ❓ **Claude asks:** "What colors?" (150 tokens)
5. 💬 **You answer:** "Brand colors" (20 tokens)
6. ❓ **Claude asks:** "Which brand?" (100 tokens)
7. 💬 **You answer:** "CURV" (10 tokens)
8. ✅ **Generates dashboard** (700 tokens)

**Total:** 1,260 tokens | 7 messages | 5 minutes

---

### With Skills

**Streamlined process:**

1. 📤 **Upload CSV** (50 tokens)
2. ⚡ **Skills activate** - Auto-detect PPC (0 tokens)
3. 🎨 **Apply CURV** - Auto-brand (0 tokens)
4. ✅ **Done** - Dashboard ready (150 tokens)

**Total:** 200 tokens | 1 message | 30 seconds

**Efficiency:** 84% fewer tokens, 90% faster

---

## Skills + MCPs = Maximum Power

### The Flow

🔌 **MCP Fetch** (Notion data: 15,000 tokens)
↓
🎯 **Skill filters** (Smart preview: reduces to 500 tokens)
↓
✅ **Output** (Usable format, ready to work)

**Without skills:** MCP returns massive data dumps (15,000 tokens)

**With skills:** Filtered to essentials (500 tokens) = 96.7% reduction

---

## The Complete Stack

📊 **Data** (MCP fetches CSV/API/DB)
↓
🎯 **Skills** (Auto-detect, apply rules)
↓
🤖 **Sub-Agent** (Complex logic if needed)
↓
✨ **Output** (On-brand, production ready)

**Example Pipeline:** Notion → Skill → Sub-Agent → WordPress

**Token cost:** 450 (vs 2,500+ without skills)

---

## Building Apps: Traditional vs Skills

### Traditional Approach

💭 **Concept** (500 tokens)
↓
❓ **Questions** (800 tokens)
↓
🎨 **Design** (1,200 tokens)
↓
💻 **Code** (2,000 tokens)
↓
🐛 **Debug** (Context lost)

**Timeline:** 2-3 hours | 4,500+ tokens

---

### With Skills

💭 **Concept** (100 tokens)
↓
⚡ **Auto-detect** (Skills apply)
↓
✨ **Generate** (300 tokens)
↓
🚀 **Done** (Production ready)

**Timeline:** 15-30 minutes | 450 tokens

---

## Production Skills (4 Active)

### 1. Concise Execution Mode

📝 **Request** (Create file) → ⚡ **Execute** (Silently) → ✅ **Done** (Link only)

**Saves:** 81% tokens (800 → 150)

---

### 2. Dashboard Auto-Generation

📤 **Upload CSV** (Any data) → 🔍 **Detect** (PPC/Sales/Analytics) → 📊 **Generate** (4-tab dashboard) → ✅ **Done** (45 seconds)

**Saves:** 84% tokens (1,200 → 200)

---

### 3. CURV Design System

🎨 **Any output** (HTML/Dashboard) → 🎯 **Auto-apply** (CURV brand) → ✅ **Done** (100% consistent)

**Saves:** 90% tokens (no design discussions)

---

### 4. Formula Botanica Slides

📝 **Create slides** (Any topic) → 🎨 **Apply FB** (Green botanical) → ✅ **Done** (Full deck)

**Saves:** 85% tokens (1,500 → 225)

---

## Context Window: The Game Changer

### Without Skills

📊 **200K tokens** (Context limit)
↓
**25-30 tasks** (Before full)
↓
⚠️ **Start new conversation**
↓
😞 **Lost context** (Re-explain project)

---

### With Skills

📊 **200K tokens** (Context limit)
↓
**150-200 tasks** (Before full)
↓
🚀 **Single conversation** (All day)
↓
😊 **Context preserved** (Keep working)

**Result:** 6x more work per session

---

## Performance Comparison

| Metric | Without Skills | With Skills | Improvement |
|--------|---------------|-------------|-------------|
| **Tokens per task** | 800 | 150 | 81% reduction |
| **Tasks per session** | 25-30 | 150-200 | 6x more |
| **Dashboard time** | 45 minutes | 45 seconds | 60x faster |
| **Design consistency** | 60% | 100% | Perfect |
| **Questions asked** | 15-20 | 0 | None |

---

## How Skills Solve "The Slow Down"

❌ **Problem** (Context fills, projects stall)
↓
✅ **Solution** (Skills reduce 80% tokens)
↓
🚀 **Result** (Keep building all day)

**The biggest win:** No more stopping to start fresh conversations

---

## Installation (3 Steps)

📁 **Download** (Skill folder)
↓
⚙️ **Install** (Claude Desktop Settings)
↓
✅ **Active** (Works forever)

**That's it.** One-time setup, lifetime benefit.

---

## Real-World Example: PPC Dashboard

📤 **Upload** (3,917 rows Amazon PPC)
↓
🔍 **Detect** (Impressions, Clicks → Sales)
↓
📊 **Generate** (4 tabs, Funnel viz)
↓
✅ **Done** (45 seconds, Production ready)

**Generated automatically:**
- Overview (6 key metrics)
- Explorer (searchable table)
- Funnel (conversion visualization)
- Opportunities (actionable insights)

---

## The Bottom Line

🎯 **Skills** (80% less tokens)
↓
⚙️ **MCPs** (Real-time data)
↓
🤖 **Sub-Agents** (Complex logic)
↓
💪 **Result** (60x faster, Production ready)

**Skills transform Claude Desktop from helpful assistant → production automation platform**

---

## Key Numbers

### 80%
**Token Reduction**

Tasks go from 800 → 150 tokens

---

### 60x
**Faster Execution**

Dashboards: 45 min → 45 sec

---

### 6x
**More Work**

25 tasks → 150 tasks per session

---

*Produced By Danny McMillan | CURV Tools | A Seller Sessions Production 2025*
