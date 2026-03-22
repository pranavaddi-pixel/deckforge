// schema.js — Layout Schema
// Single source of truth. Imported by templates.js for rendering.
// Exported as JSON string for agent prompts (so agent and renderer always agree).

const SCHEMA = {
  // ── 1. FOUR PILLARS ──────────────────────────────────────────────────────
  four_pillars: {
    name: "Four Pillars",
    description: "4 vertical colored columns. Best for strategic frameworks, principles, or themes that are parallel and equal in weight.",
    when_to_use: "Strategic frameworks, 4 equal themes, principles, or capabilities",
    fields: {
      title:    { maxChars: 55, required: true, example: "Strategic Priorities for 2025" },
      subtitle: { maxChars: 90, required: false, example: "Four capabilities that define competitive advantage" },
      pillars: {
        count: 4, required: true,
        each: {
          heading: { maxChars: 22, required: true, example: "Customer Intelligence" },
          body:    { maxChars: 160, required: true, sentences: 2, example: "AI-driven analytics identify customer needs before they arrive. Predictive models increase cross-sell rate by 45%." },
          metric:  { maxChars: 18, required: false, example: "45% uplift" }
        }
      }
    }
  },

  // ── 2. PROCESS FLOW ───────────────────────────────────────────────────────
  process_flow: {
    name: "Process Flow",
    description: "4 horizontal steps with numbered circles and connecting arrows. Best for sequential processes, implementation phases, or how-it-works explanations.",
    when_to_use: "Sequential steps, implementation phases, workflows, how-it-works",
    fields: {
      title:    { maxChars: 55, required: true },
      subtitle: { maxChars: 90, required: false },
      steps: {
        count: 4, required: true,
        each: {
          title: { maxChars: 18, required: true, example: "Diagnose" },
          body:  { maxChars: 150, required: true, sentences: 2, example: "Assess current branch performance against digital benchmarks. Identify top 3 value-creation opportunities." }
        }
      }
    }
  },

  // ── 3. ICON GRID ─────────────────────────────────────────────────────────
  process_flow: {
    name: "Process Flow",
    description: "4 horizontal steps with numbered circles and connecting arrows.",
    when_to_use: "Sequential steps, implementation phases, workflows",
    fields: {
      title: { maxChars: 55, required: true },
      subtitle: { maxChars: 90, required: false },
      steps: { count: 4, required: true, each: {
        title: { maxChars: 18, required: true },
        body:  { maxChars: 150, required: true, sentences: 2 }
      }}
    }
  },

  icon_grid: {
    name: "Icon Grid",
    description: "2×2 grid of cards, each with a numbered icon circle, bold heading, and descriptive body. Best for 4 parallel capabilities, features, or benefits.",
    when_to_use: "4 capabilities, features, benefits, or enablers that are parallel",
    fields: {
      title: { maxChars: 55, required: true },
      items: { count: 4, required: true, each: {
        heading: { maxChars: 32, required: true, example: "Predictive Analytics" },
        body:    { maxChars: 160, required: true, sentences: "2-3", example: "Machine learning models identify customer churn 90 days in advance. Intervention programs recover 62% of at-risk customers." }
      }}
    }
  },

  // ── 4. TWO COLUMN CONTRAST ────────────────────────────────────────────────
  two_column: {
    name: "Two Column Contrast",
    description: "Two equal side-by-side panels with colored headers and bullet points. Best for contrasting two themes, dimensions, or perspectives.",
    when_to_use: "Two contrasting dimensions, perspectives, categories, or workstreams",
    fields: {
      title: { maxChars: 55, required: true },
      left: { required: true, fields: {
        header: { maxChars: 28, required: true, example: "Customer Experience" },
        points: { count: "4-5", required: true, each: { maxChars: 55, example: "AI concierge routes customers to right specialist instantly" }}
      }},
      right: { required: true, fields: {
        header: { maxChars: 28, required: true, example: "Operational Excellence" },
        points: { count: "4-5", required: true, each: { maxChars: 55, example: "Predictive maintenance cuts ATM downtime by 60%" }}
      }}
    }
  },

  // ── 5. CAPABILITY GRID ────────────────────────────────────────────────────
  capability_grid: {
    name: "Capability Grid",
    description: "3×2 grid of 6 cards with colored header bars. Best for presenting a comprehensive set of capabilities, modules, or features.",
    when_to_use: "6 capabilities, modules, product features, or workstreams",
    fields: {
      title: { maxChars: 55, required: true },
      items: { count: 6, required: true, each: {
        heading: { maxChars: 26, required: true, example: "Smart Teller Assistant" },
        body:    { maxChars: 110, required: true, sentences: "1-2", example: "AI guides tellers through complex transactions in real time, reducing errors by 67% and training time by 40%." }
      }}
    }
  },

  // ── 6. CURRENT TO FUTURE ──────────────────────────────────────────────────
  current_to_future: {
    name: "Current to Future State",
    description: "Two full-height panels side by side — dark (current/problem) and accent (future/solution) with bullet rows and left accent bars. Best for transformation narratives.",
    when_to_use: "Before/after, current vs future, problem vs solution comparisons",
    fields: {
      title:        { maxChars: 55, required: true },
      before_label: { maxChars: 22, required: false, default: "CURRENT STATE" },
      after_label:  { maxChars: 22, required: false, default: "FUTURE STATE" },
      before: { count: "4-5", required: true, each: { maxChars: 48, example: "Manual risk assessment takes 2-3 hours per case" }},
      after:  { count: "4-5", required: true, each: { maxChars: 48, example: "AI scoring delivers instant decisions in 8 seconds" }}
    }
  },

  // ── 7. NUMBERED DELIVERABLES ──────────────────────────────────────────────
  numbered_deliverables: {
    name: "Numbered Deliverables",
    description: "5 horizontal rows, each with a numbered badge, heading, and description. Best for deliverables, recommendations, workstreams, or action items.",
    when_to_use: "5 deliverables, recommendations, workstreams, or action items with detail",
    fields: {
      title: { maxChars: 55, required: true },
      items: { count: 5, required: true, each: {
        heading: { maxChars: 38, required: true, example: "Deploy AI-Powered Teller Assistant" },
        body:    { maxChars: 110, required: true, example: "Implement real-time transaction guidance across all 240 branches. Target: 67% error reduction within 90 days." },
        tag:     { maxChars: 11, required: false, example: "Q1 2025" }
      }}
    }
  },

  // ── 8. TIMELINE ───────────────────────────────────────────────────────────
  timeline: {
    name: "Timeline",
    description: "Horizontal timeline with 4 milestone dots, phase labels above, and detail boxes below the line. Best for roadmaps and phased implementation.",
    when_to_use: "Roadmaps, phased plans, quarterly milestones, implementation timelines",
    fields: {
      title: { maxChars: 55, required: true },
      milestones: { count: 4, required: true, each: {
        period: { maxChars: 10, required: true, example: "Q1 2025" },
        phase:  { maxChars: 18, required: true, example: "Foundation" },
        detail: { maxChars: 150, required: true, sentences: 2, example: "Deploy Smart Teller in 60 pilot branches. Train 480 staff on AI-assisted workflows. Target: 30% error reduction." }
      }}
    }
  },

  // ── 9. RISKS & MITIGATIONS ────────────────────────────────────────────────
  risks_mitigations: {
    name: "Risks & Mitigations",
    description: "3-column table: Risk | Impact | Mitigation. Alternating row shading. Best for risk registers, issue logs, or dependency tracking.",
    when_to_use: "Risk registers, issue tracking, dependencies, assumptions",
    fields: {
      title: { maxChars: 55, required: true },
      risks: { count: 4, required: true, each: {
        risk:       { maxChars: 42, required: true, example: "Staff resistance to AI-assisted workflows" },
        impact:     { maxChars: 32, required: true, example: "30% adoption delay, $4M cost overrun" },
        mitigation: { maxChars: 52, required: true, example: "Change management program with incentive structure" }
      }}
    }
  },

  // ── 10. COMPARISON TABLE ─────────────────────────────────────────────────
  comparison_table: {
    name: "Comparison Table",
    description: "Structured table with colored header row and alternating row shading. 3 columns. Best for comparing options, vendors, or approaches.",
    when_to_use: "Vendor comparison, option analysis, scoring criteria, feature matrix",
    fields: {
      title:   { maxChars: 55, required: true },
      columns: { count: 3, required: true, each: { maxChars: 18, example: ["Criteria","Option A","Option B"] }},
      rows: { count: "4-6", required: true, each: {
        cells: { count: 3, each: { maxChars: 32, example: ["Implementation Time","3 months","8 months"] }}
      }}
    }
  },

  // ── 11. 2×2 MATRIX ────────────────────────────────────────────────────────
  matrix_2x2: {
    name: "2×2 Matrix",
    description: "Four colored quadrant cards with axis labels. Best for prioritization frameworks, portfolio views, or strategic positioning.",
    when_to_use: "Prioritization, portfolio analysis, strategic positioning, effort vs impact",
    fields: {
      title:   { maxChars: 55, required: true },
      x_label: { maxChars: 28, required: false, example: "Low Complexity → High Complexity" },
      y_label: { maxChars: 28, required: false, example: "Low Value → High Value" },
      items: { count: 4, required: true, note: "Order: top-left, top-right, bottom-left, bottom-right", each: {
        quadrant: { maxChars: 18, required: true, example: "QUICK WINS" },
        heading:  { maxChars: 24, required: true, example: "Digital Onboarding" },
        body:     { maxChars: 100, required: true, example: "High customer impact, low technical complexity. Deploy within 60 days across all branches." }
      }}
    }
  },

  // ── 12. CHART + INSIGHT ───────────────────────────────────────────────────
  chart_insight: {
    name: "Chart + Insight",
    description: "Bar chart on the left (up to 6 bars rendered as shapes) with a dark insight panel on the right. Best for data that supports a single key finding.",
    when_to_use: "Data that proves a point, trend analysis, performance comparison with commentary",
    fields: {
      title:   { maxChars: 55, required: true },
      unit:    { maxChars: 4,  required: false, example: "%", note: "Appended to bar values" },
      bars: { count: "4-6", required: true, each: {
        label: { maxChars: 10, required: true, example: "2021" },
        value: { type: "number", required: true, example: 42, note: "Numeric only, no units" }
      }},
      insight: { maxChars: 130, required: true, sentences: 2, example: "AI-enabled branches outperform traditional by 2.3x on revenue per customer. Gap widens every quarter." },
      source:  { maxChars: 48, required: false, example: "McKinsey Banking Survey 2024, n=240 branches" }
    }
  },

  // ── 13. DASHBOARD SCORECARD ───────────────────────────────────────────────
  dashboard_scorecard: {
    name: "Dashboard Scorecard",
    description: "6-cell metric grid with status colour indicators (green/amber/red/blue) and trend arrows. Best for operational reviews and KPI dashboards.",
    when_to_use: "KPI reviews, operational scorecards, performance dashboards, health checks",
    fields: {
      title: { maxChars: 55, required: true },
      metrics: { count: 6, required: true, each: {
        label:  { maxChars: 20, required: true, example: "Branch NPS" },
        value:  { maxChars: 8,  required: true, example: "67" },
        trend:  { maxChars: 18, required: true, example: "↑ +12pts YoY" },
        target: { maxChars: 12, required: false, example: "Target: 70" },
        status: { required: true, enum: ["green","amber","red","blue"], example: "green" }
      }}
    }
  },

  // ── 14. ADVANTAGES LIST ───────────────────────────────────────────────────
  advantages_list: {
    name: "Advantages List",
    description: "Large stat panel on the left with a stack of 5 advantage rows on the right. Best when one headline metric anchors a list of supporting benefits.",
    when_to_use: "When one big number anchors the argument, benefits lists with evidence",
    fields: {
      title:      { maxChars: 55, required: true },
      stat:       { maxChars: 7,  required: true, example: "$3.5M", note: "The big number — short form" },
      stat_label: { maxChars: 22, required: true, example: "Annual Value Per Branch" },
      stat_desc:  { maxChars: 80, required: true, example: "Net benefit from AI implementation across cost reduction, revenue uplift, and risk avoidance combined." },
      advantages: { count: 5, required: true, each: {
        heading: { maxChars: 32, required: true, example: "47% reduction in transaction errors" },
        body:    { maxChars: 75, required: true, example: "AI teller guidance eliminates manual lookup steps and flags anomalies in real time." }
      }}
    }
  },

  // ── 15. ICON ROWS TRANSFORMATION ─────────────────────────────────────────
  icon_rows: {
    name: "Icon Rows Transformation",
    description: "4 horizontal rows, each showing a FROM state and a TO state with a coloured icon circle and arrow. Best for transformation narratives, before/after per dimension.",
    when_to_use: "Transformation per dimension, from/to per workstream, shift narratives",
    fields: {
      title: { maxChars: 55, required: true },
      rows: { count: 4, required: true, each: {
        icon: { maxChars: 2,  required: true, example: "01", note: "2-char label inside the circle, e.g. 01 02 or an emoji" },
        from: { maxChars: 48, required: true, example: "Reactive service — customers wait in queue" },
        to:   { maxChars: 52, required: true, example: "Proactive outreach — AI contacts customer before they arrive" }
      }}
    }
  }
};

// ─── Export schema as compact JSON string for agent prompts ────────────────────
// Strips rendering internals, keeps only what the agent needs to know
function buildAgentSchema() {
  const out = {};
  for (const [id, layout] of Object.entries(SCHEMA)) {
    out[id] = {
      name: layout.name,
      description: layout.description,
      when_to_use: layout.when_to_use,
      fields: layout.fields
    };
  }
  return JSON.stringify(out, null, 2);
}

module.exports = { SCHEMA, buildAgentSchema };
