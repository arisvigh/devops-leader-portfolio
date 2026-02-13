---
title: "How to Calculate SLOs Without Accidentally Making Them Meaningless"
date: "2025-12-05"
tags: ["SLOs", "Reliability", "Metrics", "Operations"]
summary: "SLOs are powerful—when you design them correctly. Here's how to avoid the common pitfalls that make SLOs useless."
---

## The SLO Problem

Most teams either:
1. Pick arbitrary numbers (99.9% uptime sounds good)
2. Make them so loose they're meaningless (99.99% but you're already hitting that)
3. Set them adversarially (engineering vs. product fighting about the number)

None of these create a useful SLO.

### What an SLO Actually Does

An SLO is a contract between engineering and the business:
- **Business says**: "We need 99.99% availability"
- **Engineering says**: "We'll deliver that, and here's how we'll measure it"
- **Both agree**: "When we miss this, we stabilize instead of adding features"

The *impact* of an SLO is not the uptime number. It's the resource allocation: "Error budget spent on features vs. stability work."

### The Right Way to Design SLOs

**Step 1: Define what "working" means**

Not "the server is up." What does the user experience when it's working?
- All API calls return in < 100ms
- 99.9% of requests succeed (some fail and that's expected)
- Primary features available (non-critical features can degrade)

**Step 2: Measure from user perspective**

Measure what users actually experience, not what's convenient to measure.

Bad: Uptime of the primary database server (100% uptime; still user-impacting)
Better: Successful user requests (99.95% succeed; matches user experience)

**Step 3: Set the SLO based on business impact**

Ask: "What's the cost of downtime? How much can we afford to lose?"
- Consumer service (millions of users): 99.9% (9 hours downtime per year)
- Business SaaS (thousands of users): 99.95% (4 hours downtime per year)
- Internal tool (dozens of users): 99% (3.6 days downtime per year)

**Step 4: Calculate error budget**

Error budget = (1 - SLO) × time period

Example: 99.95% uptime on a monthly SLO
- Error budget = 0.05% × 730 hours
- Error budget = 0.365 hours = 21.9 minutes per month

That's it. You have 21.9 minutes of downtime budget. Spend it wisely.

### The Critical Rule: Use Error Budget for Prioritization

Once you have an SLO with an error budget, here's the magic:

**If error budget > 30 minutes for the month**: You can deploy new features.
**If error budget < 30 minutes**: You stabilize, refactor, and reduce toil instead.

This is the *only* decision-making rule you need. It forces alignment:
- Product wants features → "How much error budget do we have?"
- Engineering wants stability work → "Let's look at error budget"
- Both sides look at the same number

### Common SLO Mistakes (and How to Avoid Them)

**Mistake 1: SLO too loose**
"We're always hitting 99.99%, so let's set that as the SLO."
→ That's not a goal, that's a floor. Set it 0.01-0.05% below current performance.

**Mistake 2: SLO too strict**
"Our business-critical service should never fail, 99.999%!"
→ That requires 2.6 seconds downtime per year. Impractical and expensive.

**Mistake 3: SLO based on uptime, not user experience**
"Server uptime 99.95%" (but slow responses make users think it's down)
→ SLO should be: "99.95% of requests complete in < 100ms" (user-facing metric)

**Mistake 4: SLO without error budget tracking**
Set an SLO, then never look at the budget.
→ Track error budget weekly. When budget is low, say "no" to new features.

**Mistake 5: SLO for every metric**
"Uptime SLO, latency SLO, error rate SLO, cost SLO..."
→ Pick 1-3 user-facing metrics. Usually: availability (uptime) + latency + error rate.

### The SLO Template I've Used Successfully

```
Service: {service_name}
Owners: {team_name}
Time period: Monthly

SLI 1: Availability (Success Rate)
Query: (requests with status code 200-299) / total requests
SLO: ≥ 99.95%
Error budget: 21.9 minutes per month

SLI 2: Latency (95th percentile)
Query: 95th percentile of request response time
Target: ≤ 200ms
Note: We track this but don't have an SLO penalty

SLI 3: Error Rate (5xx and 4xx exceptions)
Query: errors / total requests
SLO: ≤ 0.05%
Error budget: shared with availability SLO

Calculation: Cumulative uptime if ANY SLI misses
Example: If both availability and error rate miss > 0.05%, we're in downtime

Error budget allocation:
- Planned maintenance: 10 minutes per month
- Deployment incidents: 5 minutes per month
- Free for unplanned incidents: 6.9 minutes per month
```

### What Happens When You Hit Error Budget

You've used up your monthly downtime. What do you do?

**Option 1: Code freeze** (stop deploying new features)
- Focus on stability, reliability improvements, refactoring
- Resume feature work next month

**Option 2: Incident response mode** (if outage ongoing)
- All hands on deck
- Every change is urgent hotfix

**Option 3: Post-incident review** (if error budget burned)
- What caused the incidents?
- How do we prevent this next month?
- Are the SLOs realistic given our architecture?

The point is: error budget forces a conversation. "How do we want to spend our downtime risk?"

### SLOs for Infrastructure vs. Applications

**Application SLO** (user-facing):
- Availability: 99.95% (requests succeed)
- Latency: p95 < 200ms
- What users actually experience

**Infrastructure SLO** (enabling applications):
- Database availability: 99.99%
- Network latency: < 5ms
- You make these stricter than app SLOs to give buffer

Example: If database is 99.99% and app adds 99.99%, combined is → 99.98%

### The One Thing Most Teams Get Wrong

They negotiate the SLO number but forget to agree on the *consequences*.

"We set 99.95% uptime SLO."
Then 3 months later...
"We hit 99.94%, that's so close, we don't need to talk about it."

Wrong. If you want an SLO to matter, you need error budget enforcement. When budget is spent, priorities shift.

### Getting Started

1. Define user-facing metrics (availability, latency, error rate)
2. Measure current performance for 2 weeks
3. Set SLO at 0.05% below current performance
4. Calculate error budget for your time period
5. Review error budget weekly
6. When budget is spent, stabilize instead of adding features

SLOs aren't about setting high targets. They're about aligning engineering effort with business needs. When you do it right, they're the most useful metric you'll ever track.
