# Claude Desktop Skills: Visual Guide

**The 80% Token Reduction Framework**

---

## What Are Skills?

**Skills = Pre-loaded instructions that Claude follows automatically**

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["❌ No Skills<br/>800 tokens<br/>Asks questions"] --> B["✅ With Skills<br/>150 tokens<br/>Just executes"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B default
```

**Result:** 80% fewer tokens, zero questions asked

---

## How Skills Work

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📁 SKILL.md<br/>Instructions<br/>YAML file"] --> B["⚙️ Install<br/>Claude Desktop<br/>Settings"]
    B --> C["🎯 Auto-Activate<br/>Detects patterns<br/>Background"]
    C --> D["⚡ Execute<br/>Fast & consistent<br/>On-brand"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Key Point:** Once installed, skills persist forever. No re-explaining needed.

---

## Skills vs Sub-Agents vs MCPs

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["🎭 Skills<br/>Auto behavior<br/>Always active"] --> B["🤖 Sub-Agents<br/>Complex tasks<br/>Manual invoke"]
    B --> C["⚙️ MCPs<br/>External APIs<br/>Real-time data"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

| Type | Purpose | Activation | Example |
|------|---------|------------|---------|
| **Skills** | Behavior modification | Auto | Concise responses |
| **Sub-Agents** | Complex workflows | Manual | Master Log Updater |
| **MCPs** | External services | On-demand | Notion API |

---

## The Token Problem (Without Skills)

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📝 Task 1<br/>800 tokens"] --> B["📝 Task 2<br/>800 tokens"]
    B --> C["📝 Task 3<br/>800 tokens"]
    C --> D["⚠️ Context Full<br/>Must restart"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Traditional:** 25-30 tasks before context window fills

---

## The Solution (With Skills)

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["⚡ Task 1<br/>150 tokens"] --> B["⚡ Task 2<br/>150 tokens"]
    B --> C["⚡ Task 3<br/>150 tokens"]
    C --> D["🚀 Keep Going<br/>200 tasks possible"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**With Skills:** 150-200 tasks in single conversation

---

## Real Example: Dashboard Generation

### Traditional Way

**Row 1:**

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '16px'
}}}%%

flowchart LR
    A["📤 Upload CSV<br/>50 tokens"] --> B["❓ Claude asks<br/>What charts?<br/>200 tokens"]
    B --> C["💬 You answer<br/>Sales trends<br/>30 tokens"]
    C --> D["❓ Claude asks<br/>What colors?<br/>150 tokens"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:20px

    class A,B,C,D default
```

**Row 2:**

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '16px'
}}}%%

flowchart LR
    E["💬 You answer<br/>Brand colors<br/>20 tokens"] --> F["❓ Claude asks<br/>Which brand?<br/>100 tokens"]
    F --> G["💬 You answer<br/>CURV<br/>10 tokens"]
    G --> H["✅ Generates<br/>Dashboard<br/>700 tokens"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:20px

    class E,F,G,H default
```

**Total:** 1,260 tokens | 7 messages | 5 minutes

---

### With Skills

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📤 Upload CSV<br/>50 tokens"] --> B["⚡ Skills activate<br/>Auto-detect PPC<br/>0 tokens"]
    B --> C["🎨 Apply CURV<br/>Auto-brand<br/>0 tokens"]
    C --> D["✅ Done<br/>Dashboard ready<br/>150 tokens"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Total:** 200 tokens | 1 message | 30 seconds

**Efficiency:** 84% fewer tokens, 90% faster

---

## Skills + MCPs = Maximum Power

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["🔌 MCP Fetch<br/>Notion data<br/>15,000 tokens"] --> B["🎯 Skill filters<br/>Smart preview<br/>Reduces to 500"]
    B --> C["✅ Output<br/>Usable format<br/>Ready to work"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

**Without skills:** MCP returns massive data dumps (15,000 tokens)

**With skills:** Filtered to essentials (500 tokens) = 96.7% reduction

---

## The Complete Stack

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📊 Data<br/>MCP fetches<br/>CSV/API/DB"] --> B["🎯 Skills<br/>Auto-detect<br/>Apply rules"]
    B --> C["🤖 Sub-Agent<br/>Complex logic<br/>If needed"]
    C --> D["✨ Output<br/>On-brand<br/>Production ready"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Example Pipeline:** Notion → Skill → Sub-Agent → WordPress

**Token cost:** 450 (vs 2,500+ without skills)

---

## Building Apps: Traditional vs Skills

### Traditional Approach

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["💭 Concept<br/>500 tokens"] --> B["❓ Questions<br/>800 tokens"]
    B --> C["🎨 Design<br/>1200 tokens"]
    C --> D["💻 Code<br/>2000 tokens"]
    D --> E["🐛 Debug<br/>Context lost"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D,E default
```

**Timeline:** 2-3 hours | 4,500+ tokens

---

### With Skills

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["💭 Concept<br/>100 tokens"] --> B["⚡ Auto-detect<br/>Skills apply"]
    B --> C["✨ Generate<br/>300 tokens"]
    C --> D["🚀 Done<br/>Production ready"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Timeline:** 15-30 minutes | 450 tokens

---

## Production Skills (4 Active)

### 1. Concise Execution Mode

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📝 Request<br/>Create file"] --> B["⚡ Execute<br/>Silently"]
    B --> C["✅ Done<br/>Link only"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

**Saves:** 81% tokens (800 → 150)

---

### 2. Dashboard Auto-Generation

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📤 Upload CSV<br/>Any data"] --> B["🔍 Detect<br/>PPC/Sales/Analytics"]
    B --> C["📊 Generate<br/>4-tab dashboard"]
    C --> D["✅ Done<br/>45 seconds"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Saves:** 84% tokens (1,200 → 200)

---

### 3. CURV Design System

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["🎨 Any output<br/>HTML/Dashboard"] --> B["🎯 Auto-apply<br/>CURV brand"]
    B --> C["✅ Done<br/>100% consistent"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Saves:** 90% tokens (no design discussions)

---

### 4. Formula Botanica Slides

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📝 Create slides<br/>Any topic"] --> B["🎨 Apply FB<br/>Green botanical"]
    B --> C["✅ Done<br/>Full deck"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

**Saves:** 85% tokens (1,500 → 225)

---

## Context Window: The Game Changer

### Without Skills

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart TD
    A["📊 200K tokens<br/>Context limit"] --> B["25-30 tasks<br/>Before full"]
    B --> C["⚠️ Start new<br/>conversation"]
    C --> D["😞 Lost context<br/>Re-explain project"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

---

### With Skills

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart TD
    A["📊 200K tokens<br/>Context limit"] --> B["150-200 tasks<br/>Before full"]
    B --> C["🚀 Single conversation<br/>All day"]
    C --> D["😊 Context preserved<br/>Keep working"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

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

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["❌ Problem<br/>Context fills<br/>Projects stall"] --> B["✅ Solution<br/>Skills reduce<br/>80% tokens"]
    B --> C["🚀 Result<br/>Keep building<br/>All day"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

**The biggest win:** No more stopping to start fresh conversations

---

## Installation (3 Steps)

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📁 Download<br/>Skill folder"] --> B["⚙️ Install<br/>Claude Desktop<br/>Settings"]
    B --> C["✅ Active<br/>Works forever"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C default
```

**That's it.** One-time setup, lifetime benefit.

---

## Real-World Example: PPC Dashboard

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["📤 Upload<br/>3,917 rows<br/>Amazon PPC"] --> B["🔍 Detect<br/>Impressions<br/>Clicks → Sales"]
    B --> C["📊 Generate<br/>4 tabs<br/>Funnel viz"]
    C --> D["✅ Done<br/>45 seconds<br/>Production ready"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Generated automatically:**
- Overview (6 key metrics)
- Explorer (searchable table)
- Funnel (conversion visualization)
- Opportunities (actionable insights)

---

## The Bottom Line

```mermaid
%%{init: {'theme':'dark', 'themeVariables': {
  'primaryColor': 'transparent',
  'primaryTextColor': '#ffffff',
  'primaryBorderColor': '#ffffff',
  'lineColor': '#ffffff',
  'secondaryColor': 'transparent',
  'tertiaryColor': 'transparent',
  'background': '#000000',
  'mainBkg': 'transparent',
  'secondBkg': 'transparent',
  'tertiaryBkg': 'transparent',
  'fontSize': '14px'
}}}%%

flowchart LR
    A["🎯 Skills<br/>80% less tokens"] --> B["⚙️ MCPs<br/>Real-time data"]
    B --> C["🤖 Sub-Agents<br/>Complex logic"]
    C --> D["💪 Result<br/>60x faster<br/>Production ready"]

    classDef default fill:transparent,stroke:#ffffff,stroke-width:2px,color:#ffffff,padding:15px

    class A,B,C,D default
```

**Skills transform Claude Desktop from helpful assistant → production automation platform**

---

## Key Numbers

<table width="100%">
<tr>
<td width="33%" valign="top" align="center">

### 80%
**Token Reduction**

Tasks go from 800 → 150 tokens

</td>
<td width="33%" valign="top" align="center">

### 60x
**Faster Execution**

Dashboards: 45 min → 45 sec

</td>
<td width="33%" valign="top" align="center">

### 6x
**More Work**

25 tasks → 150 tasks per session

</td>
</tr>
</table>

---

*Produced By Danny McMillan | CURV Tools | A Seller Sessions Production 2025*
