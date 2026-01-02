# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This repository is a **Claude Desktop Skills Library** - a collection of behavioral modification files that extend Claude Desktop's capabilities through the Skills system. Each skill is a standalone YAML+Markdown file that instructs Claude to follow specific patterns, design systems, or execution modes.

**Purpose:** Build, test, and distribute production-ready skills for Claude Desktop that modify response behavior, apply design systems, and automate common workflows.

## Skill File Structure

All skills follow this exact structure:

```
skill-name/
├── SKILL.md          ← Required: YAML frontmatter + instructions
└── README.md         ← Optional: Installation/usage notes
```

### SKILL.md Format (Critical)

```yaml
---
name: skill-name
description: Brief description (one sentence, under 200 chars)
---

# Skill Title

## Core Principle
[Main behavioral rule in bold]

## When to Use/Activate
[Trigger conditions - when this skill should activate]

[Rest of instructions...]
```

**Rules:**
- YAML frontmatter MUST be valid (no tabs, proper spacing)
- `name:` field MUST match folder name (lowercase, hyphens)
- File MUST be named `SKILL.md` (exact case)
- Content after `---` is markdown instructions for Claude

## Active Skills in Repository

### Production Skills (5)

1. **concise-execution-mode** - Execute tasks with minimal explanations, ADHD-friendly responses
2. **dashboard-auto-generation** - Auto-convert data files to interactive dashboards (CURV design)
3. **curv-design-system** - Apply CURV Tools brand (dark blue bg, purple accents, glassmorphic effects)
4. **formula-botanica-slides** - Generate slide decks with Formula Botanica branding (green botanical theme)
5. **test-skill** - Basic test skill for validation (same as concise-execution-mode)

### Example Collections

- **SKILLS-EXAMPLES-002/** - Reference implementations (reference-file-system-SKILL.md)
- **SKILLS-EXAMPLES-ONLY-WRONG-NAMING-STRUCTURE/** - Invalid examples (wrong folder naming - uses `:` instead of `/`)

## Design System Standards

### CURV Tools Design System

Used by: `curv-design-system`, `dashboard-auto-generation`

**Core Colors:**
```css
--bg-primary: rgb(3, 12, 27);        /* Deep space blue background */
--accent: rgb(157, 78, 221);         /* Purple accent */
--text-primary: #ffffff;             /* White text */
```

**Typography:**
- System font stack (production standard)
- 72px hero titles with letter-spacing: -2px
- Text glow effect: `text-shadow: 0 0 25px rgba(255, 255, 255, 0.6)...`

**Mandatory Components:**
- Rotating background animation in header (`@keyframes headerRotate`)
- Glassmorphic panels with `backdrop-filter: blur(10px)`
- Footer: "Produced By Danny McMillan | CURV Tools | A Seller Sessions Production 2025"

### Formula Botanica Design System

Used by: `formula-botanica-slides`

**Core Colors:**
```css
--green-primary: #009247;            /* Main brand green */
--green-accent: #8cc644;             /* Lime green */
--grey-dark: #515052;                /* Body text (NOT green) */
--red-cta: #C40000;                  /* CTA buttons */
```

**Typography:**
- Roboto Light/Thin for body
- ALL-CAPS for headings (Lovelo-style bold)
- Never use green for body text (readability)

## Development Workflow

### Creating a New Skill

1. **Create folder structure:**
   ```bash
   mkdir skill-name
   cd skill-name
   ```

2. **Create SKILL.md with frontmatter:**
   ```bash
   cat > SKILL.md << 'EOF'
   ---
   name: skill-name
   description: Brief description
   ---

   # Skill Title

   [Instructions...]
   EOF
   ```

3. **Test in Claude Desktop:**
   - Settings → Capabilities → Skills → Add Skill
   - Select the folder (NOT the zip, NOT individual files)
   - Verify skill shows as "Active"

4. **Validate behavior:**
   - Trigger the skill with relevant prompts
   - Check token usage reduction (if applicable)
   - Verify style/branding applied correctly

### Common Skill Patterns

**Execution Mode Skills** (concise-execution-mode):
- Modify response length/format
- Optimize token usage
- Change communication style

**Design System Skills** (curv-design-system, formula-botanica-slides):
- Apply brand guidelines automatically
- Enforce color/typography standards
- Include mandatory components (headers, footers, logos)

**Auto-Generation Skills** (dashboard-auto-generation):
- Detect data patterns automatically
- Generate complete artifacts without questions
- Apply multiple systems (CURV design + dashboard logic)

### Quality Gates for Design System Skills

**CURV Design System Checklist:**
- ✅ Background: `rgb(3, 12, 27)`
- ✅ Purple accent: `rgb(157, 78, 221)`
- ✅ Header with rotating gradient animation
- ✅ Hero title with white glow effect
- ✅ Footer with credits line
- ✅ Glassmorphic panels
- ✅ Standalone HTML (no build tools required)

**Formula Botanica Checklist:**
- ✅ Green primary: `#009247`
- ✅ ALL-CAPS headings
- ✅ Dark grey body text (NOT green)
- ✅ Roboto font family
- ✅ Logo in footer of every slide
- ✅ Red CTA buttons: `#C40000`
- ✅ Botanical accent elements

## File References and Navigation (OpCode Workflow)

**CRITICAL: When creating or modifying files, ALWAYS reveal them in VS Code's Explorer.**

### The Problem
OpCode extension has a bug where clicking file links in the chat removes the conversation. To work around this:

### The Solution
After creating/editing any file, run this command to open it in VS Code:

```bash
/Applications/Visual\ Studio\ Code.app/Contents/Resources/app/bin/code -r "path/to/file"
```

**Example workflow:**
```
✅ Created: dashboard-2025-10-21.html

📂 Opening in VS Code...
[runs: /Applications/Visual Studio Code.app/Contents/Resources/app/bin/code -r "dashboard-2025-10-21.html"]

The file is now open in VS Code and highlighted in the Explorer panel.
You can switch to VS Code to view it.
```

### When to Reveal Files
- ✅ After creating new files (Write tool)
- ✅ After editing existing files (Edit tool)
- ✅ When generating outputs (dashboards, slides, reports)
- ✅ When user asks "where is the file?"

### File Organization Tips
Given the large project directory:
1. **Use relative paths** from project root in messages
2. **Group outputs** in predictable locations when possible
3. **Always reveal** new files immediately after creation
4. **Provide search hints** if file might be hard to find (e.g., "in the dashboard-auto-generation folder")

## File Naming Conventions

**Skills:**
```
skill-name/SKILL.md
```

**Outputs (from dashboard-auto-generation):**
```
[dashboard-name]-[date].html

Examples:
- ppc-placement-dashboard-2025-10-19.html
- sales-performance-dashboard-2025-10-19.html
```

**Outputs (from formula-botanica-slides):**
```
[topic]-slides-[date].html

Examples:
- finance-sop-slides-2025-10-19.html
- team-quarterly-review-slides-2025-10-19.html
```

## Installation Instructions Reference

From [INSTALL-INSTRUCTIONS.md](INSTALL-INSTRUCTIONS.md):

1. Unzip skill folder
2. Claude Desktop → Settings → Capabilities → Skills
3. Click "Add Skill"
4. Select the skill **folder** (NOT zip, NOT individual files)
5. Verify "Active" status

**Troubleshooting:**
- Folder must contain `SKILL.md` file
- YAML frontmatter must be valid
- Folder name must match `name:` field in frontmatter
- Restart Claude Desktop if skill doesn't appear

## Success Criteria

A skill is production-ready when:

**Technical:**
- ✅ Valid YAML frontmatter
- ✅ Folder structure correct (`skill-name/SKILL.md`)
- ✅ Loads in Claude Desktop without errors
- ✅ Shows "Active" status

**Functional:**
- ✅ Activates on correct trigger conditions
- ✅ Produces expected output format
- ✅ Applies branding/styles consistently
- ✅ Token usage optimized (if applicable)

**Quality:**
- ✅ No questions asked before execution (for auto-generation skills)
- ✅ Output matches production examples
- ✅ All mandatory components included
- ✅ Standalone artifacts (no external dependencies except CDN fonts/libraries)

## Notes

- Skills are **not** the same as slash commands (those are in `.claude/commands/`)
- Skills modify Claude's **behavior**, slash commands provide **prompts**
- Multiple skills can be active simultaneously
- Skills in `SKILLS-EXAMPLES-ONLY-WRONG-NAMING-STRUCTURE/` have invalid folder naming (uses `:` separator instead of `/` - reference only)
- The `test-skill` and `test-skill 2` folders are duplicates of `concise-execution-mode` for validation purposes
