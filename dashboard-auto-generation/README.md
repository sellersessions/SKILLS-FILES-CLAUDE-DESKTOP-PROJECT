# Dashboard Auto-Generation Skill

## What This Does

Upload any data file → Get a complete professional dashboard instantly.

**Zero questions asked. Zero manual work.**

## Perfect For

- **PPC Reports** - Amazon, Google Ads, Facebook Ads placement data
- **Sales Data** - E-commerce transactions, revenue reports
- **Analytics Exports** - Google Analytics, traffic reports
- **Business Metrics** - Any CSV/Excel with numbers

## How It Works

1. You upload a file (CSV, Excel, JSON)
2. Claude automatically:
   - Detects what type of data it is
   - Identifies key metrics
   - Generates insights
   - Creates recommendations
   - Builds a beautiful dashboard

**No configuration. No questions. Just results.**

## Example

**You upload:** `placementreport30days.xlsx` (3,917 rows of PPC data)

**You get (in <30 seconds):**
- ✅ Hero header with date range
- ✅ 6 key metric cards (Spend, Sales, ROAS, ACOS, Orders, Clicks)
- ✅ Top 10 placements table (sorted by spend)
- ✅ Top 10 campaigns table (sorted by ROAS)
- ✅ 3-5 specific insights ("Product Pages deliver 5.84x ROAS...")
- ✅ 2-4 actionable recommendations ("Reallocate budget to...")
- ✅ CURV-branded design (if curv-design-system skill active)
- ✅ Complete HTML file you can save/share

## What It Auto-Detects

### PPC / Advertising Data
Looks for: Placement, Campaign, Spend, Sales, ROAS, ACOS, Clicks, Impressions

Generates:
- Spend vs Sales analysis
- Best/worst performing placements
- Budget reallocation suggestions
- Campaign performance rankings

### Sales / E-commerce Data
Looks for: Product, SKU, Revenue, Units, Orders, Price

Generates:
- Revenue breakdown
- Top products
- Category analysis
- Profit margins (if data available)

### Analytics / Traffic Data
Looks for: Sessions, Users, Source, Medium, Conversion Rate

Generates:
- Traffic overview
- Source performance
- Conversion funnel
- Quality metrics

### Time-Series Data
Looks for: Dates, timestamps, weekly/monthly data

Generates:
- Trend charts
- Period-over-period comparisons
- Growth rate calculations
- Forecasting suggestions

## What Makes It Smart

**Auto-Insights:**
- Finds outliers (best and worst performers)
- Detects 80/20 patterns
- Identifies trends
- Spots anomalies

**Auto-Recommendations:**
- Budget reallocation suggestions
- Performance improvement tactics
- Data-backed action items
- Expected impact estimates

**Auto-Formatting:**
- Top 10 tables (not data dumps)
- Proper currency symbols (£ vs $)
- Percentages formatted correctly
- Numbers with commas (1,234 not 1234)

## Installation

Same as other skills:
1. Upload ZIP to Claude Desktop
2. Settings → Capabilities → Skills
3. Upload `dashboard-auto-generation.zip`

## Testing

Once installed, try:

**Test 1: PPC Data**
```
[Upload your PPC placement report]
"Analyze this data and create a dashboard"
```

**Expected:** Complete dashboard with metrics, insights, recommendations

**Test 2: Sales Data**
```
[Upload sales/revenue CSV]
"Show me a dashboard of this data"
```

**Expected:** Revenue metrics, top products, performance analysis

**Test 3: Any CSV**
```
[Upload any data file]
"Create a dashboard from this"
```

**Expected:** Claude figures it out and builds appropriate visualizations

## Works With Other Skills

**With curv-design-system:**
- Dashboards use CURV purple accents
- `rgb(3, 12, 27)` background
- Glassmorphic panels
- Hero headers
- Professional footer

**With concise-execution-mode:**
- Fast generation
- Minimal explanations
- Just delivers the dashboard

**Standalone:**
- Still works great
- Clean, professional styling
- Light mode design

## What You'll Love

**Speed:** 5-30 seconds for complete dashboard

**Zero Config:** No questions, no setup

**Smart:** Detects patterns you might miss

**Actionable:** Not just charts - actual business recommendations

**Beautiful:** Professional design (especially with CURV skill)

**Flexible:** Works with any tabular data format

## Limitations

**Doesn't work well with:**
- Unstructured text (use for tabular data)
- Images or PDFs (extract to CSV first)
- Extremely complex hierarchies (keeps it top-level)

**Dataset size:**
- Small (<100 rows): Shows all data
- Medium (100-1000 rows): Top 10 analysis
- Large (>1000 rows): Aggregated insights
- Very large (>10,000 rows): May sample or summarize

## Pro Tips

**For best results:**
- Clean column headers (remove special characters)
- Include date ranges in data
- Ensure currency symbols are consistent
- Remove completely empty columns

**But even with messy data:**
- Skill tries to make sense of it
- Shows what's analyzable
- Notes any issues found

## Success Example

**Before this skill:**
1. Upload CSV
2. Ask "what's in this?"
3. Claude shows sample
4. You say "show metrics"
5. Claude calculates
6. You say "make it a dashboard"
7. 10+ back-and-forth messages
8. 10-15 minutes total

**With this skill:**
1. Upload CSV
2. Say "create dashboard"
3. **Done.** (<30 seconds)

**90% time savings. Zero mental effort.**
