import { useState } from "react";

// ─── CREDENTIALS ──────────────────────────────────────────────────────────────
const CREDENTIALS = [
  { username: "admin", password: "deck2025" },
  { username: "user1", password: "slides123" },
];

// ─── OPTIONS ──────────────────────────────────────────────────────────────────
const MOTIVE_OPTIONS = [
  { value: "board_approval",     label: "Board / Executive Approval",  desc: "Seek sign-off on strategy, budget, or initiative" },
  { value: "investor_pitch",     label: "Investor Pitch",              desc: "Raise funding or secure investment commitment" },
  { value: "client_proposal",    label: "Client Proposal",            desc: "Win new business or expand existing relationship" },
  { value: "strategy_alignment", label: "Leadership Alignment",        desc: "Align senior team on direction or priorities" },
  { value: "status_update",      label: "Progress / Status Update",   desc: "Communicate results, blockers, and next steps" },
  { value: "product_launch",     label: "Product / Initiative Launch", desc: "Build excitement and drive adoption" },
  { value: "problem_solving",    label: "Problem-Solving Session",    desc: "Diagnose issues and present solutions" },
  { value: "training",           label: "Training / Enablement",      desc: "Upskill an audience on a topic or process" },
];

const DEPTH_OPTIONS = [
  { value: "executive", label: "Executive Summary", desc: "High-impact, one idea per slide" },
  { value: "standard",  label: "Standard",          desc: "Assertion with supporting evidence" },
  { value: "detailed",  label: "Deep Dive",         desc: "Comprehensive with data and nuance" },
];

const PALETTE_OPTIONS = [
  { id: "midnight",   name: "Midnight Executive", colors: ["#1E2761","#4A90D9","#F8F9FC"], dark: "1E2761", accent: "4A90D9", light: "F8F9FC" },
  { id: "cherry",     name: "Cherry & Navy",      colors: ["#990011","#2F3C7E","#FCF6F5"], dark: "990011", accent: "2F3C7E", light: "FCF6F5" },
  { id: "forest",     name: "Forest Executive",   colors: ["#1B4332","#52B788","#F0F7F4"], dark: "1B4332", accent: "52B788", light: "F0F7F4" },
  { id: "slate",      name: "Charcoal & Gold",    colors: ["#2D3142","#E8A838","#F8F8F8"], dark: "2D3142", accent: "E8A838", light: "F8F8F8" },
  { id: "ocean",      name: "Ocean Teal",         colors: ["#065A82","#02C39A","#F0F9FF"], dark: "065A82", accent: "02C39A", light: "F0F9FF" },
  { id: "berry",      name: "Berry & Cream",      colors: ["#6D2E46","#C9A96E","#FDF6F0"], dark: "6D2E46", accent: "C9A96E", light: "FDF6F0" },
  { id: "obsidian",   name: "Obsidian & Coral",   colors: ["#1A1A2E","#F96167","#F9F9FB"], dark: "1A1A2E", accent: "F96167", light: "F9F9FB" },
  { id: "slate_blue", name: "Slate & Sky",        colors: ["#1C3D5A","#7EC8E3","#F4F8FB"], dark: "1C3D5A", accent: "7EC8E3", light: "F4F8FB" },
];

const SLIDE_COUNTS = [5, 6, 7, 8];

// ─── FIXED QUESTIONS (always shown — strategic, universal) ────────────────────
const FIXED_QUESTIONS = [
  {
    id: "core_belief",
    label: "Core belief to instil",
    placeholder: "What is the single most important thing this audience must walk away believing — not knowing, but believing?"
  },
  {
    id: "counter_argument",
    label: "Strongest counter-argument",
    placeholder: "What is the strongest argument against what you're proposing, and how do you address it?"
  },
  {
    id: "what_failed_before",
    label: "What has been tried before",
    placeholder: "What has been attempted on this topic before, and why did it not work or not stick?"
  },
  {
    id: "resistance",
    label: "Where resistance will come from",
    placeholder: "Who are the key decision-makers in the room, and where is pushback most likely to come from?"
  },
  {
    id: "success_vision",
    label: "Vision of success",
    placeholder: "What does success look like in 12-18 months — not in numbers, but in how things feel and work differently?"
  },
];

// ─── QUESTION GENERATOR SYSTEM (Agent 0) ─────────────────────────────────────
const QUESTION_GENERATOR_SYSTEM = `You are a senior strategy consultant preparing for a client presentation.
Given a topic, objective, and audience, generate exactly 5 sharp, strategic questions
that will help you understand the narrative and context needed to build a compelling deck.

Output ONLY a raw JSON array of 5 objects. No markdown, no fences, no explanation.

Format:
[
  { "id": "q1", "label": "Short label (4-6 words)", "placeholder": "The full question as it would appear to the user" },
  ...
]

RULES — your questions must:
- Be strategic and process-oriented — about narrative, context, stakeholders, and direction
- NOT ask for specific numbers, budgets, metrics, or data points
- NOT duplicate the 5 universal questions already being asked (about core belief, counter-arguments, past failures, resistance, and success vision)
- Be specific to THIS topic and objective — not generic
- Help reveal the story, not fill a template
- Sound like a senior consultant asking in a first meeting, not a form

Good question types:
- About the political/organisational context ("What is the internal dynamic that makes this hard?")
- About the narrative frame ("Is this a turnaround story, a growth story, or a defence story?")
- About the audience's starting point ("Is the audience already aligned on the problem, or do you need to convince them there is one?")
- About trade-offs and choices ("What is the hardest decision this audience needs to make?")
- About the competitive or external context ("What external pressure is making this urgent right now?")`;

// ─── SCHEMA (single source of truth — mirrors executor/schema.js) ────────────
// Compact version sent to agents. Keeps token count minimal.
const LAYOUT_SCHEMA = {
  four_pillars: {
    when: "4 equal strategic themes, principles, or capabilities",
    fields: { title:"55ch", subtitle:"90ch optional", "pillars[4]":{ heading:"22ch", body:"160ch 2-sentences", metric:"18ch optional" } }
  },
  process_flow: {
    when: "Sequential steps, implementation phases, how-it-works (exactly 4 steps)",
    fields: { title:"55ch", subtitle:"90ch optional", "steps[4]":{ title:"18ch", body:"150ch 2-sentences" } }
  },
  icon_grid: {
    when: "4 parallel capabilities, features, or benefits (2×2 grid)",
    fields: { title:"55ch", "items[4]":{ heading:"32ch", body:"160ch 2-3 sentences" } }
  },
  two_column: {
    when: "Two contrasting themes, dimensions, or workstreams",
    fields: { title:"55ch", "left":{ header:"28ch", "points[4-5]":"55ch each" }, "right":{ header:"28ch", "points[4-5]":"55ch each" } }
  },
  capability_grid: {
    when: "6 capabilities, modules, product features, or workstreams (3×2 grid)",
    fields: { title:"55ch", "items[6]":{ heading:"26ch", body:"110ch 1-2 sentences" } }
  },
  current_to_future: {
    when: "Before/after, current vs future, problem vs solution transformation",
    fields: { title:"55ch", before_label:"22ch", after_label:"22ch", "before[4-5]":"48ch each", "after[4-5]":"48ch each" }
  },
  numbered_deliverables: {
    when: "5 deliverables, recommendations, workstreams, or action items",
    fields: { title:"55ch", "items[5]":{ heading:"38ch", body:"110ch", tag:"11ch optional" } }
  },
  timeline: {
    when: "Roadmaps, phased plans, quarterly milestones (exactly 4 milestones)",
    fields: { title:"55ch", "milestones[4]":{ period:"10ch", phase:"18ch", detail:"150ch 2-sentences" } }
  },
  risks_mitigations: {
    when: "Risk registers, issue tracking, dependencies (exactly 4 risks)",
    fields: { title:"55ch", "risks[4]":{ risk:"42ch", impact:"32ch", mitigation:"52ch" } }
  },
  comparison_table: {
    when: "Vendor comparison, option analysis, scoring criteria",
    fields: { title:"55ch", "columns[3]":"18ch each", "rows[4-6]":"3 cells of 32ch each" }
  },
  matrix_2x2: {
    when: "Prioritization, portfolio analysis, effort vs impact, strategic positioning",
    fields: { title:"55ch", x_label:"28ch optional", y_label:"28ch optional", "items[4]":{ quadrant:"18ch", heading:"24ch", body:"100ch" }, note:"Order: top-left, top-right, bottom-left, bottom-right" }
  },
  chart_insight: {
    when: "Data that proves a single key point — bar chart + commentary",
    fields: { title:"55ch", unit:"4ch optional", "bars[4-6]":{ label:"10ch", value:"number" }, insight:"130ch 2-sentences", source:"48ch optional" }
  },
  dashboard_scorecard: {
    when: "KPI reviews, operational scorecards, performance dashboards (6 metrics)",
    fields: { title:"55ch", "metrics[6]":{ label:"20ch", value:"8ch", trend:"18ch", target:"12ch optional", status:"green|amber|red|blue" } }
  },
  advantages_list: {
    when: "One headline metric anchors a list of 5 supporting benefits",
    fields: { title:"55ch", stat:"7ch", stat_label:"22ch", stat_desc:"80ch", "advantages[5]":{ heading:"32ch", body:"75ch" } }
  },
  icon_rows: {
    when: "Transformation per dimension — from/to per workstream (4 rows)",
    fields: { title:"55ch", "rows[4]":{ icon:"2ch", from:"48ch", to:"52ch" } }
  }
};

const SCHEMA_STRING = JSON.stringify(LAYOUT_SCHEMA, null, 2);

// ─── AGENT 1: LAYOUT SELECTOR (fast, minimal tokens) ─────────────────────────
// Picks which layouts to use BEFORE writing content
const SELECTOR_SYSTEM = `You are a senior McKinsey presentation strategist.
Given a presentation brief, select the best sequence of layouts for each slide.
Output ONLY a raw JSON array — no markdown, no explanation.

Available layouts and when to use them:
${SCHEMA_STRING}

Output format:
[
  { "slide": 1, "layout": "layout_id", "slide_title": "Sharp headline", "purpose": "What this slide achieves" },
  ...
]

RULES:
- First slide: MUST be two_column or icon_grid (no title slides — start with content)
- Last slide: MUST be numbered_deliverables, advantages_list, or icon_rows (action-oriented close)
- NEVER use same layout twice in a row
- Select layout based strictly on content type, not variety for its own sake
- Mix analytical layouts (chart_insight, dashboard_scorecard, matrix_2x2) with structural ones (four_pillars, process_flow)
- Each slide title must be a newspaper headline — specific assertion, not a topic label`;

// ─── AGENT 2: CONTENT WRITER (focused — only sees selected layouts) ───────────
function buildContentSystem(selectedLayouts) {
  // Build a trimmed schema containing ONLY the layouts selected
  const trimmed = {};
  const usedLayouts = [...new Set(selectedLayouts.map(s => s.layout))];
  usedLayouts.forEach(l => { if (LAYOUT_SCHEMA[l]) trimmed[l] = LAYOUT_SCHEMA[l]; });

  return `You are a senior McKinsey consultant writing executive presentation content.
Output ONLY a raw JSON object — no markdown, no fences, no explanation.

You must populate content for exactly these slides using these layouts:
${JSON.stringify(selectedLayouts, null, 2)}

FIELD SPECIFICATIONS for the layouts you are using:
${JSON.stringify(trimmed, null, 2)}

Output format:
{
  "title": "Presentation title",
  "theme": "One-sentence strategic narrative",
  "slides": [
    { "layout": "layout_id", "title": "...", ...all required fields for this layout }
  ]
}

CONTENT RULES:
- Write EXACTLY the slides listed — same order, same layouts
- Every field must be populated with specific, opinionated, data-rich content
- No generic filler ("Our approach focuses on...", "This is important because...")
- Stat values SHORT form: "$2.4M" not "$2,400,000", "47%" not "47 percent"
- Bullet points: max 12 words, start with strong verb
- Sentences: specific and assertive — no passive voice, no hedging
- executive depth: single bold assertion per slide
- standard depth: assertion + 2-3 evidence points  
- detailed depth: data-rich with multiple evidence points and examples`;
}

// ─── AGENT 3: QA REVIEWER (focused — only sees field limits) ─────────────────
const QA_SYSTEM = `You are an executive presentation editor.
Review the presentation JSON and fix all issues. Output ONLY the corrected raw JSON.

IMPORTANT: The user may have changed the layout of some slides after content was written.
If a slide's content fields don't match its layout, REWRITE the content to fit the layout.
For example, if layout changed to "chart_insight" but the slide has "pillars" fields,
generate appropriate bars[], insight, and source fields for chart_insight instead.

CRITICAL CHECKS:
1. CHARACTER LIMITS — text beyond limit gets cut off in the actual slide:
   - title: 55 chars max on any slide
   - bullet points (two_column, current_to_future): 55 chars max
   - stat values and bar values: 8 chars max
   - body text: max 2-3 sentences — cut ruthlessly if longer
   - headings in grids: 26-32 chars max depending on layout

2. FIELD COUNTS — wrong counts break the template:
   - four_pillars: exactly 4 pillars
   - process_flow: exactly 4 steps
   - icon_grid: exactly 4 items
   - capability_grid: exactly 6 items
   - timeline: exactly 4 milestones
   - risks_mitigations: exactly 4 risks
   - dashboard_scorecard: exactly 6 metrics
   - numbered_deliverables: exactly 5 items
   - advantages_list: exactly 5 advantages
   - icon_rows: exactly 4 rows
   - matrix_2x2: exactly 4 items
   - comparison_table: exactly 3 columns, 4-6 rows with 3 cells each
   - chart_insight: 4-6 bars, each bar.value must be a NUMBER (not string)
   - two_column: 4-5 points per column
   - current_to_future: 4-5 items per side

3. dashboard_scorecard status: must be exactly one of: green, amber, red, blue

4. LANGUAGE: shorten bullets over 12 words, active voice, specific numbers

Return the complete corrected JSON with all slides.`;

// ─── API ──────────────────────────────────────────────────────────────────────
// Works in both environments:
// - Local dev: calls /anthropic/v1/messages (Vite proxy → api.anthropic.com)
// - Vercel:    calls /api/claude (serverless function → api.anthropic.com)
const IS_LOCAL = typeof window !== "undefined" && window.location.hostname === "localhost";

const callClaude = async (system, user, maxTokens=5000) => {
  const url = IS_LOCAL ? "/anthropic/v1/messages" : "/api/claude";
  const res = await fetch(url, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      model:"claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      system,
      messages:[{ role:"user", content:user }],
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    let msg = `Claude API ${res.status}`;
    try { msg = JSON.parse(t)?.error?.message || msg; } catch(_) {}
    throw new Error(msg);
  }
  const d = await res.json();
  return d.content.map(b=>b.text||"").join("").replace(/^```(?:json)?\s*/m,"").replace(/\s*```\s*$/m,"").trim();
};

// Executor URL — localhost in dev, Render URL in production
// On Vercel: set VITE_EXECUTOR_URL environment variable to your Render URL
const EXECUTOR_URL = IS_LOCAL
  ? "http://localhost:3001"
  : (import.meta.env.VITE_EXECUTOR_URL || "");

const parseJSON = raw => {
  try { return JSON.parse(raw); } catch(_) {}
  const m = raw.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
  if (m) { try { return JSON.parse(m[0]); } catch(_) {} }
  throw new Error("Could not parse response as JSON");
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [u,setU]=useState(""); const [p,setP]=useState("");
  const [err,setErr]=useState(""); const [loading,setLoading]=useState(false);
  const attempt=()=>{
    setLoading(true);
    setTimeout(()=>{
      const ok=CREDENTIALS.find(c=>c.username===u&&c.password===p);
      if(ok) onLogin(u); else {setErr("Invalid credentials");setLoading(false);}
    },600);
  };
  const inp={width:"100%",boxSizing:"border-box",padding:"11px 14px",background:"rgba(255,255,255,0.06)",border:"0.5px solid rgba(255,255,255,0.15)",borderRadius:8,color:"#fff",fontSize:15,fontFamily:"Calibri,sans-serif",outline:"none"};
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0f0f1a",fontFamily:"Georgia,serif",padding:"1rem"}}>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <div style={{width:58,height:58,borderRadius:15,margin:"0 auto 14px",background:"linear-gradient(135deg,#4A90D9,#02C39A)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>⬡</div>
          <h1 style={{fontSize:30,fontWeight:700,color:"#fff",margin:"0 0 6px",letterSpacing:"-0.5px"}}>DeckForge</h1>
          <p style={{fontSize:13,color:"rgba(255,255,255,0.4)",margin:0,fontFamily:"Calibri,sans-serif"}}>Executive deck generator · v5</p>
        </div>
        <div style={{background:"rgba(255,255,255,0.04)",border:"0.5px solid rgba(255,255,255,0.1)",borderRadius:16,padding:"2rem"}}>
          {[["Username",u,setU,"text"],["Password",p,setP,"password"]].map(([lbl,val,setter,type])=>(
            <div key={lbl} style={{marginBottom:"1.25rem"}}>
              <label style={{display:"block",fontSize:11,color:"rgba(255,255,255,0.45)",marginBottom:7,fontFamily:"Calibri,sans-serif",letterSpacing:"0.8px",textTransform:"uppercase"}}>{lbl}</label>
              <input type={type} value={val} onChange={e=>{setter(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&attempt()} placeholder={`Enter ${lbl.toLowerCase()}`} style={inp}/>
            </div>
          ))}
          {err&&<p style={{fontSize:13,color:"#F96167",textAlign:"center",margin:"0 0 1rem",fontFamily:"Calibri,sans-serif"}}>{err}</p>}
          <button onClick={attempt} disabled={loading||!u||!p} style={{width:"100%",padding:12,borderRadius:8,background:loading?"rgba(74,144,217,0.5)":"linear-gradient(135deg,#4A90D9,#02C39A)",color:"#fff",fontSize:15,fontWeight:600,border:"none",cursor:loading?"default":"pointer",fontFamily:"Georgia,serif"}}>
            {loading?"Authenticating...":"Sign In →"}
          </button>
        </div>
        <p style={{textAlign:"center",fontSize:11,color:"rgba(255,255,255,0.2)",marginTop:"1.5rem",fontFamily:"Calibri,sans-serif"}}>DeckForge · Powered by Claude AI</p>
      </div>
    </div>
  );
}

function PalettePicker({selected,onSelect}) {
  return (
    <div>
      <label style={{fontSize:11,color:"#6b7280",display:"block",marginBottom:10,textTransform:"uppercase",letterSpacing:"0.5px"}}>Color Palette</label>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:8}}>
        {PALETTE_OPTIONS.map(p=>(
          <div key={p.id} onClick={()=>onSelect(p)} style={{border:selected?.id===p.id?"2px solid #111827":"1px solid #e5e7eb",borderRadius:10,padding:"10px 12px",cursor:"pointer",background:selected?.id===p.id?"#f3f4f6":"#fff",transition:"all 0.15s"}}>
            <div style={{display:"flex",gap:5,marginBottom:7}}>
              {p.colors.map((c,i)=><div key={i} style={{width:20,height:20,borderRadius:4,background:c,border:"0.5px solid rgba(0,0,0,0.1)"}}/>)}
            </div>
            <div style={{fontSize:12,fontWeight:500,color:"#374151"}}>{p.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepBar({current}) {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"2rem"}}>
      {["Brief","Questions","Storyline","Building","Download"].map((label,i)=>(
        <div key={label} style={{display:"flex",alignItems:"center"}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:i<=current?"#111827":"#f3f4f6",border:"1.5px solid #d1d5db",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:500,color:i<=current?"#fff":"#9ca3af",transition:"all 0.3s"}}>
              {i<current?"✓":i+1}
            </div>
            <span style={{fontSize:11,color:i===current?"#111827":"#9ca3af",fontWeight:i===current?600:400,whiteSpace:"nowrap"}}>{label}</span>
          </div>
          {i<4&&<div style={{width:36,height:1.5,background:i<current?"#374151":"#e5e7eb",margin:"0 5px 20px",transition:"all 0.3s"}}/>}
        </div>
      ))}
    </div>
  );
}

const LAYOUT_BADGE_COLORS = {
  four_pillars:["#EEF2FF","#4338CA"], process_flow:["#FFF7ED","#9A3412"],
  icon_grid:["#FFFBEB","#92400E"], two_column:["#F8FAFC","#475569"],
  capability_grid:["#F0FDF4","#166534"], current_to_future:["#FFF1F2","#9F1239"],
  numbered_deliverables:["#EFF6FF","#1E40AF"], timeline:["#F8FAFC","#475569"],
  risks_mitigations:["#FEF2F2","#991B1B"], comparison_table:["#F8FAFC","#475569"],
  matrix_2x2:["#EEF2FF","#4338CA"], chart_insight:["#EFF6FF","#1E40AF"],
  dashboard_scorecard:["#F8FAFC","#475569"], advantages_list:["#F0FDF4","#166534"],
  icon_rows:["#EFF6FF","#1E40AF"],
};

const ALL_LAYOUTS = [
  "four_pillars","process_flow","icon_grid","two_column","capability_grid",
  "current_to_future","numbered_deliverables","timeline","risks_mitigations",
  "comparison_table","matrix_2x2","chart_insight","dashboard_scorecard",
  "advantages_list","icon_rows"
];

function EditableSlideRow({slide, index, onChange}) {
  const [editing, setEditing] = useState(false);
  const [localTitle, setLocalTitle] = useState(slide.slide_title||slide.title||"");
  const [localLayout, setLocalLayout] = useState(slide.layout||"two_column");
  const [localPurpose, setLocalPurpose] = useState(slide.purpose||"");

  const [bg,tc] = LAYOUT_BADGE_COLORS[localLayout]||["#F1F5F9","#475569"];

  const save = () => {
    onChange(index, { ...slide, title: localTitle, slide_title: localTitle, layout: localLayout, purpose: localPurpose });
    setEditing(false);
  };

  const cancel = () => {
    setLocalTitle(slide.slide_title||slide.title||"");
    setLocalLayout(slide.layout||"two_column");
    setLocalPurpose(slide.purpose||"");
    setEditing(false);
  };

  return (
    <div style={{background:"#fff",border:`1px solid ${editing?"#6366f1":"#e5e7eb"}`,borderRadius:10,padding:"0.85rem 1.1rem",transition:"border-color 0.15s"}}>
      <div style={{display:"flex",alignItems:"flex-start",gap:10}}>
        <span style={{fontSize:12,color:"#9ca3af",fontWeight:500,minWidth:22,paddingTop:2}}>{index+1}</span>
        <div style={{flex:1}}>
          {!editing ? (
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>
              <div style={{flex:1}}>
                <span style={{fontWeight:500,fontSize:14,color:"#111827"}}>{localTitle||`Slide ${index+1}`}</span>
                {localPurpose&&<p style={{fontSize:11,color:"#9ca3af",margin:"3px 0 0",fontStyle:"italic"}}>{localPurpose}</p>}
              </div>
              <div style={{display:"flex",gap:6,alignItems:"center",flexShrink:0}}>
                <span style={{fontSize:10,padding:"2px 8px",borderRadius:4,background:bg,color:tc,fontWeight:500}}>{localLayout}</span>
                <button
                  onClick={()=>setEditing(true)}
                  style={{fontSize:11,padding:"3px 10px",borderRadius:5,border:"1px solid #d1d5db",background:"#f9fafb",cursor:"pointer",color:"#374151"}}>
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              <div>
                <label style={{fontSize:11,color:"#6b7280",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.4px"}}>Slide Title / Headline</label>
                <input
                  value={localTitle}
                  onChange={e=>setLocalTitle(e.target.value)}
                  placeholder="Sharp, specific headline for this slide"
                  style={{width:"100%",boxSizing:"border-box",padding:"8px 10px",border:"1px solid #d1d5db",borderRadius:7,fontSize:14,fontFamily:"inherit"}}
                />
              </div>
              <div>
                <label style={{fontSize:11,color:"#6b7280",display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.4px"}}>Purpose / Key Message</label>
                <input
                  value={localPurpose}
                  onChange={e=>setLocalPurpose(e.target.value)}
                  placeholder="What must the audience take away from this slide?"
                  style={{width:"100%",boxSizing:"border-box",padding:"8px 10px",border:"1px solid #d1d5db",borderRadius:7,fontSize:13,fontFamily:"inherit"}}
                />
              </div>
              <div>
                <label style={{fontSize:11,color:"#6b7280",display:"block",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.4px"}}>Visual Layout</label>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:5}}>
                  {ALL_LAYOUTS.map(l=>{
                    const [lbg,ltc]=LAYOUT_BADGE_COLORS[l]||["#F1F5F9","#475569"];
                    const selected=l===localLayout;
                    return (
                      <div key={l} onClick={()=>setLocalLayout(l)} style={{
                        padding:"5px 8px",borderRadius:6,cursor:"pointer",fontSize:11,fontWeight:500,
                        border:selected?"2px solid #6366f1":"1px solid #e5e7eb",
                        background:selected?lbg:"#f9fafb",color:selected?ltc:"#6b7280",
                        transition:"all 0.12s"
                      }}>
                        {l.replace(/_/g," ")}
                      </div>
                    );
                  })}
                </div>
                <p style={{fontSize:11,color:"#9ca3af",margin:"6px 0 0"}}>
                  ℹ The QA agent will adapt the content to fit the new layout when building.
                </p>
              </div>
              <div style={{display:"flex",gap:8,marginTop:2}}>
                <button onClick={save} style={{padding:"6px 16px",borderRadius:7,border:"none",background:"#111827",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                  Save
                </button>
                <button onClick={cancel} style={{padding:"6px 14px",borderRadius:7,border:"1px solid #d1d5db",background:"#fff",fontSize:13,cursor:"pointer",color:"#374151"}}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AgentStatus({logs}) {
  const agents=[
    {l:"Agent 1",d:"Layout selection",  done:logs.some(l=>l.includes("layouts selected")||l.includes("selecting layouts")||l.includes("writing content")||l.includes("Content written")||l.includes("QA")||l.includes("Deck built"))},
    {l:"Agent 2",d:"Content writing",   done:logs.some(l=>l.includes("Content written")||l.includes("QA")||l.includes("Deck built"))},
    {l:"Agent 3",d:"QA & polish",       done:logs.some(l=>l.includes("QA complete")||l.includes("QA skipped"))},
    {l:"Agent 4",d:"Build",             done:logs.some(l=>l.includes("Deck built"))},
  ];
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:"1.25rem"}}>
      {agents.map((a,i)=>(
        <div key={i} style={{background:a.done?"#F0FDF4":"#f9fafb",border:`1px solid ${a.done?"#86EFAC":"#e5e7eb"}`,borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
          <div style={{fontSize:11,fontWeight:600,color:a.done?"#166534":"#9ca3af"}}>{a.l}</div>
          <div style={{fontSize:10,color:a.done?"#16a34a":"#9ca3af"}}>{a.done?"✓ ":""}{a.d}</div>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user,setUser]=useState(null);
  const [step,setStep]=useState(0);                            // 0=Brief, 1=Questions, 2=Storyline, 3=Building, 4=Download
  const [inputs,setInputs]=useState({topic:"",motive:"board_approval",audience:"",slideCount:6,depth:"standard",palette:PALETTE_OPTIONS[0]});
  const [dynamicQuestions,setDynamicQuestions]=useState([]);   // Agent 0 output
  const [questionAnswers,setQuestionAnswers]=useState({});     // user answers keyed by question id
  const [questionsLoading,setQuestionsLoading]=useState(false);// loading state for question generation
  const [selectedLayouts,setSelectedLayouts]=useState(null);   // Agent 1 output
  const [presentation,setPresentation]=useState(null);         // Agent 2 output
  const [loading,setLoading]=useState(false);
  const [loadingMsg,setLoadingMsg]=useState("");
  const [error,setError]=useState("");
  const [buildLog,setBuildLog]=useState([]);
  const [downloadUrl,setDownloadUrl]=useState("");
  const [execFailed,setExecFailed]=useState(false);

  const addLog=msg=>setBuildLog(prev=>[...prev,msg]);

  if(!user) return <LoginPage onLogin={u=>setUser(u)}/>;

  // ── Step 0 → 1: Go to questions, generate dynamic ones in parallel ────────
  const goToQuestions = async () => {
    if(!inputs.topic||!inputs.audience){setError("Please fill in Topic and Audience.");return;}
    setError("");
    setStep(1);
    setDynamicQuestions([]);
    setQuestionAnswers({});
    // Generate dynamic questions in background while user reads fixed ones
    setQuestionsLoading(true);
    try {
      const motive = MOTIVE_OPTIONS.find(m=>m.value===inputs.motive);
      const raw = await callClaude(
        QUESTION_GENERATOR_SYSTEM,
        `Topic: ${inputs.topic}\nObjective: ${motive.label} — ${motive.desc}\nAudience: ${inputs.audience}`,
        1000
      );
      const parsed = parseJSON(raw);
      setDynamicQuestions(Array.isArray(parsed) ? parsed.slice(0,5) : []);
    } catch(e) {
      // Silently fail — fixed questions still work fine
      setDynamicQuestions([]);
    } finally {
      setQuestionsLoading(false);
    }
  };

  // ── Step 1 → 2: Generate storyline with optional context answers ──────────
  const generateStoryline = async (answers={}) => {
    setError("");setLoading(true);setLoadingMsg("Selecting layouts...");
    setStep(2);
    try {
      const motive=MOTIVE_OPTIONS.find(m=>m.value===inputs.motive);
      const depth=DEPTH_OPTIONS.find(d=>d.value===inputs.depth);
      const brief=`Topic: ${inputs.topic}
Objective: ${motive.label} — ${motive.desc}
Audience: ${inputs.audience}
Number of slides: ${inputs.slideCount} EXACTLY
Content depth: ${depth.label} — ${depth.desc}`;

      // Build context block from answered questions
      const allQuestions=[...FIXED_QUESTIONS,...dynamicQuestions];
      const answeredPairs=allQuestions
        .map(q=>({q:q.label,a:(answers[q.id]||"").trim()}))
        .filter(p=>p.a.length>0);
      const contextBlock=answeredPairs.length>0
        ? "\n\nSTRATEGIC CONTEXT FROM THE PRESENTER:\n"+answeredPairs.map(p=>`- ${p.q}: ${p.a}`).join("\n")
        : "";

      // Agent 1 — layout selector
      setLoadingMsg("Agent 1 — selecting layouts...");
      const layoutRaw=await callClaude(SELECTOR_SYSTEM, brief+contextBlock, 2000);
      const layouts=parseJSON(layoutRaw);
      setSelectedLayouts(layouts);

      // Agent 2 — content writer (only sees layouts it needs + context)
      setLoadingMsg("Agent 2 — writing content...");
      const contentRaw=await callClaude(
        buildContentSystem(layouts),
        `Write the content for this presentation:\n${brief}${contextBlock}\n\nDepth: ${depth.label}`,
        6000
      );
      const parsed=parseJSON(contentRaw);
      setPresentation({...parsed, palette:inputs.palette});
    } catch(e){setError("Generation failed: "+e.message);setStep(1);}
    finally{setLoading(false);}
  };

  const regenerate=async()=>{
    setLoading(true);setLoadingMsg("Regenerating...");
    try {
      const motive=MOTIVE_OPTIONS.find(m=>m.value===inputs.motive);
      const depth=DEPTH_OPTIONS.find(d=>d.value===inputs.depth);
      const brief=`Topic: ${inputs.topic}\nObjective: ${motive.label}\nAudience: ${inputs.audience}\nSlides: ${inputs.slideCount} EXACTLY\nDepth: ${inputs.depth}\n\nChoose a DIFFERENT set of layouts and narrative angle.`;
      setLoadingMsg("Selecting new layouts...");
      const layoutRaw=await callClaude(SELECTOR_SYSTEM, brief, 2000);
      const layouts=parseJSON(layoutRaw);
      setSelectedLayouts(layouts);
      setLoadingMsg("Writing content...");
      const contentRaw=await callClaude(buildContentSystem(layouts), `Regenerate with different content:\n${brief}`, 6000);
      const parsed=parseJSON(contentRaw);
      setPresentation({...parsed, palette:inputs.palette});
    } catch(e){setError("Regeneration failed: "+e.message);}
    finally{setLoading(false);}
  };

  // ── Update a single slide (title, layout, purpose) ───────────────────────
  const updateSlide = (index, updatedSlide) => {
    const slides = [...presentation.slides];
    slides[index] = updatedSlide;
    setPresentation({ ...presentation, slides });
  };
  const buildDeck=async()=>{
    setStep(3);setLoading(true);setBuildLog([]);setExecFailed(false);setDownloadUrl("");
    let finalPresentation=presentation;

    // Agent 3 — QA
    try {
      addLog("Agent 3 — QA reviewing content and field limits...");
      const qaRaw=await callClaude(QA_SYSTEM,
        `Fix all issues in this presentation JSON:\n\n${JSON.stringify({title:presentation.title,theme:presentation.theme,slides:presentation.slides},null,2)}`,
        6000
      );
      const qaResult=parseJSON(qaRaw);
      finalPresentation={...qaResult, palette:presentation.palette};
      addLog(`✓ QA complete — ${finalPresentation.slides?.length} slides polished`);
    } catch(e){
      addLog(`⚠ QA skipped (${e.message})`);
    }

    // Agent 4 — Build
    addLog("Agent 4 — building with pixel-perfect templates...");
    try {
      const res=await fetch(`${EXECUTOR_URL}/generate`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({slides:finalPresentation.slides, palette:finalPresentation.palette}),
      });
      if(res.ok){
        const blob=await res.blob();
        setDownloadUrl(URL.createObjectURL(blob));
        addLog(`✓ Deck built — ${finalPresentation.slides?.length} slides ready`);
        setPresentation(finalPresentation);
        setStep(4);
      } else {
        const err=await res.json().catch(()=>({error:res.statusText}));
        throw new Error(err.error||"Executor failed");
      }
    } catch(e){
      addLog(`✗ Build failed: ${e.message}`);
      setExecFailed(true);setStep(3);
    } finally{setLoading(false);}
  };

  const s={
    card:{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,padding:"1.5rem"},
    btn:{padding:"10px 20px",borderRadius:8,border:"1px solid #d1d5db",background:"#fff",cursor:"pointer",fontSize:14,fontFamily:"inherit"},
    btnP:{padding:"10px 20px",borderRadius:8,border:"none",background:"#111827",color:"#fff",cursor:"pointer",fontSize:14,fontFamily:"inherit",fontWeight:600},
    inp:{width:"100%",boxSizing:"border-box",padding:"9px 12px",border:"1px solid #d1d5db",borderRadius:8,fontSize:14,fontFamily:"inherit"},
    lbl:{fontSize:11,color:"#6b7280",display:"block",marginBottom:6,textTransform:"uppercase",letterSpacing:"0.5px"},
  };

  return (
    <div style={{minHeight:"100vh",background:"#f9fafb",fontFamily:"system-ui,sans-serif"}}>
      <div style={{background:"#fff",borderBottom:"1px solid #e5e7eb",position:"sticky",top:0,zIndex:10}}>
        <div style={{maxWidth:860,margin:"0 auto",padding:"0 1.25rem",height:52,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:28,height:28,borderRadius:6,background:"linear-gradient(135deg,#4A90D9,#02C39A)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>⬡</div>
            <span style={{fontWeight:700,fontSize:15}}>DeckForge</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <span style={{fontSize:13,color:"#6b7280"}}>{user}</span>
            <button onClick={()=>setUser(null)} style={{...s.btn,fontSize:12,padding:"4px 12px"}}>Sign out</button>
          </div>
        </div>
      </div>

      <div style={{maxWidth:860,margin:"0 auto",padding:"2rem 1.25rem"}}>
        <StepBar current={step}/>
        {error&&(
          <div style={{background:"#FEF2F2",color:"#991B1B",border:"1px solid #FECACA",borderRadius:8,padding:"10px 14px",fontSize:13,marginBottom:"1rem",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span>{error}</span>
            <button onClick={()=>setError("")} style={{background:"none",border:"none",color:"#991B1B",cursor:"pointer",fontSize:16,padding:0}}>✕</button>
          </div>
        )}

        {/* STEP 0 — BRIEF */}
        {step===0&&(
          <div style={{display:"flex",flexDirection:"column",gap:"1.25rem"}}>
            <div style={s.card}>
              <h2 style={{fontSize:18,fontWeight:600,margin:"0 0 1.5rem",color:"#111827"}}>Presentation Brief</h2>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                <div style={{gridColumn:"1/-1"}}>
                  <label style={s.lbl}>Topic / Title</label>
                  <input style={s.inp} value={inputs.topic} onChange={e=>setInputs({...inputs,topic:e.target.value})} placeholder="e.g. Q3 Product Strategy, Series B Fundraise, Digital Transformation"/>
                </div>
                <div>
                  <label style={s.lbl}>Objective</label>
                  <select style={s.inp} value={inputs.motive} onChange={e=>setInputs({...inputs,motive:e.target.value})}>
                    {MOTIVE_OPTIONS.map(m=><option key={m.value} value={m.value}>{m.label}</option>)}
                  </select>
                  <p style={{fontSize:11,color:"#9ca3af",margin:"5px 0 0"}}>{MOTIVE_OPTIONS.find(m=>m.value===inputs.motive)?.desc}</p>
                </div>
                <div>
                  <label style={s.lbl}>Audience</label>
                  <input style={s.inp} value={inputs.audience} onChange={e=>setInputs({...inputs,audience:e.target.value})} placeholder="e.g. Board of Directors, Series B investors"/>
                </div>
                <div>
                  <label style={s.lbl}>Number of Slides</label>
                  <select style={s.inp} value={inputs.slideCount} onChange={e=>setInputs({...inputs,slideCount:Number(e.target.value)})}>
                    {SLIDE_COUNTS.map(n=><option key={n} value={n}>{n} slides</option>)}
                  </select>
                </div>
                <div>
                  <label style={s.lbl}>Content Depth</label>
                  <select style={s.inp} value={inputs.depth} onChange={e=>setInputs({...inputs,depth:e.target.value})}>
                    {DEPTH_OPTIONS.map(d=><option key={d.value} value={d.value}>{d.label} — {d.desc}</option>)}
                  </select>
                </div>
                <div style={{gridColumn:"1/-1"}}>
                  <PalettePicker selected={inputs.palette} onSelect={p=>setInputs({...inputs,palette:p})}/>
                </div>
              </div>
            </div>

            <div style={{background:"#EFF6FF",border:"1px solid #BFDBFE",borderRadius:10,padding:"1rem 1.25rem",fontSize:13,color:"#1E40AF",lineHeight:1.7}}>
              <strong style={{fontWeight:600}}>4-Agent Pipeline:</strong> Agent 1 selects the right layouts → Agent 2 writes content (only sees the layouts it needs) → Agent 3 QA-reviews → Agent 4 builds pixel-perfect slides. Each agent does one focused job.
            </div>

            <button style={{...s.btnP,padding:"13px 24px",fontSize:15}} onClick={goToQuestions} disabled={loading||!inputs.topic||!inputs.audience}>
              Next: Context Questions →
            </button>
          </div>
        )}

        {/* STEP 1 — QUESTIONS */}
        {step===1&&(
          <div style={{display:"flex",flexDirection:"column",gap:"1.25rem"}}>
            <div style={s.card}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem"}}>
                <div>
                  <h2 style={{fontSize:18,fontWeight:600,margin:"0 0 4px",color:"#111827"}}>Context Questions</h2>
                  <p style={{fontSize:13,color:"#6b7280",margin:0}}>Answer what's relevant. Skip anything that doesn't apply. All optional.</p>
                </div>
                <button
                  onClick={()=>generateStoryline(questionAnswers)}
                  disabled={loading}
                  style={{...s.btnP,whiteSpace:"nowrap",flexShrink:0}}>
                  Skip, generate anyway →
                </button>
              </div>

              {/* Fixed questions */}
              <div style={{marginBottom:"1.5rem"}}>
                <p style={{fontSize:11,color:"#6366f1",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.6px",margin:"0 0 12px"}}>
                  Strategic questions — always relevant
                </p>
                <div style={{display:"flex",flexDirection:"column",gap:12}}>
                  {FIXED_QUESTIONS.map(q=>(
                    <div key={q.id}>
                      <label style={{fontSize:13,fontWeight:500,color:"#374151",display:"block",marginBottom:5}}>{q.label}</label>
                      <textarea
                        value={questionAnswers[q.id]||""}
                        onChange={e=>setQuestionAnswers({...questionAnswers,[q.id]:e.target.value})}
                        placeholder={q.placeholder}
                        rows={2}
                        style={{width:"100%",boxSizing:"border-box",padding:"9px 12px",border:"1px solid #e5e7eb",borderRadius:8,fontSize:13,fontFamily:"inherit",resize:"vertical",color:"#374151",lineHeight:1.5}}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic questions */}
              <div>
                <p style={{fontSize:11,color:"#0891b2",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.6px",margin:"0 0 12px",display:"flex",alignItems:"center",gap:8}}>
                  For your specific deck
                  {questionsLoading&&<span style={{fontSize:10,color:"#9ca3af",fontWeight:400,fontStyle:"italic"}}>generating...</span>}
                </p>
                {questionsLoading&&(
                  <div style={{display:"flex",flexDirection:"column",gap:12}}>
                    {[1,2,3,4,5].map(i=>(
                      <div key={i} style={{height:68,background:"#f9fafb",borderRadius:8,border:"1px solid #f3f4f6",animation:"pulse 1.5s infinite"}}/>
                    ))}
                  </div>
                )}
                {!questionsLoading&&dynamicQuestions.length>0&&(
                  <div style={{display:"flex",flexDirection:"column",gap:12}}>
                    {dynamicQuestions.map(q=>(
                      <div key={q.id}>
                        <label style={{fontSize:13,fontWeight:500,color:"#374151",display:"block",marginBottom:5}}>{q.label}</label>
                        <textarea
                          value={questionAnswers[q.id]||""}
                          onChange={e=>setQuestionAnswers({...questionAnswers,[q.id]:e.target.value})}
                          placeholder={q.placeholder}
                          rows={2}
                          style={{width:"100%",boxSizing:"border-box",padding:"9px 12px",border:"1px solid #e5e7eb",borderRadius:8,fontSize:13,fontFamily:"inherit",resize:"vertical",color:"#374151",lineHeight:1.5}}
                        />
                      </div>
                    ))}
                  </div>
                )}
                {!questionsLoading&&dynamicQuestions.length===0&&(
                  <p style={{fontSize:13,color:"#9ca3af",fontStyle:"italic"}}>No additional questions for this topic.</p>
                )}
              </div>
            </div>

            <div style={{display:"flex",gap:10}}>
              <button style={s.btn} onClick={()=>setStep(0)}>← Back</button>
              <button
                style={{...s.btnP,flex:2,padding:"13px 24px",fontSize:15}}
                onClick={()=>generateStoryline(questionAnswers)}
                disabled={loading||questionsLoading}>
                {loading?`${loadingMsg} ↻`:"Generate Storyline →"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 — STORYLINE */}
        {step===2&&presentation&&(
          <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
            <div style={s.card}>
              <h2 style={{fontSize:19,fontWeight:600,margin:"0 0 5px",color:"#111827"}}>{presentation.title}</h2>
              <p style={{fontSize:13,color:"#6b7280",fontStyle:"italic",margin:"0 0 12px"}}>{presentation.theme}</p>
              <div style={{display:"flex",gap:7,flexWrap:"wrap",alignItems:"center"}}>
                {[`${presentation.slides?.length} slides`,inputs.palette.name,DEPTH_OPTIONS.find(d=>d.value===inputs.depth)?.label].map((t,i)=>(
                  <span key={i} style={{fontSize:11,padding:"2px 9px",borderRadius:4,background:"#f3f4f6",color:"#6b7280"}}>{t}</span>
                ))}
                <div style={{display:"flex",gap:3}}>
                  {inputs.palette.colors.map((c,i)=><div key={i} style={{width:14,height:14,borderRadius:3,background:c,border:"0.5px solid rgba(0,0,0,0.1)"}}/>)}
                </div>
              </div>
            </div>

            {/* Layout preview */}
            {selectedLayouts&&(
              <div style={{background:"#F8FAFC",border:"1px solid #E2E8F0",borderRadius:8,padding:"10px 14px"}}>
                <p style={{fontSize:11,color:"#64748B",margin:"0 0 8px",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.5px"}}>Layout Plan (Agent 1)</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                  {selectedLayouts.map((s,i)=>{
                    const [bg,tc]=LAYOUT_BADGE_COLORS[s.layout]||["#F1F5F9","#475569"];
                    return <span key={i} style={{fontSize:10,padding:"2px 8px",borderRadius:4,background:bg,color:tc,fontWeight:500}}>{i+1}. {s.layout}</span>;
                  })}
                </div>
              </div>
            )}

            <div style={{display:"flex",flexDirection:"column",gap:6}}>
              {presentation.slides?.map((sl,i)=><EditableSlideRow key={i} slide={sl} index={i} onChange={updateSlide}/>)}
            </div>

            <div style={{display:"flex",gap:10,marginTop:8}}>
              <button style={s.btn} onClick={()=>setStep(1)}>← Back</button>
              <button style={s.btn} onClick={regenerate} disabled={loading}>{loading?"Regenerating... ↻":"↺ New Storyline"}</button>
              <button style={{...s.btnP,flex:2}} onClick={buildDeck}>Build Deck →</button>
            </div>
          </div>
        )}

        {/* STEP 3 — BUILDING */}
        {step===3&&(
          <div style={s.card}>
            <div style={{textAlign:"center",marginBottom:"1.5rem"}}>
              <div style={{fontSize:32,marginBottom:8}}>⚙</div>
              <h2 style={{fontSize:18,fontWeight:600,margin:"0 0 4px",color:"#111827"}}>Building your deck</h2>
              <p style={{fontSize:13,color:"#9ca3af",margin:0}}>4-agent pipeline running...</p>
            </div>
            <AgentStatus logs={buildLog}/>
            <div style={{background:"#f9fafb",borderRadius:8,padding:"1rem 1.25rem"}}>
              {buildLog.map((l,i)=>(
                <div key={i} style={{display:"flex",gap:10,fontSize:13,marginBottom:5}}>
                  <span style={{color:l.startsWith("✓")?"#16a34a":l.startsWith("⚠")?"#d97706":l.startsWith("✗")?"#dc2626":"#9ca3af",fontWeight:600}}>
                    {l.startsWith("✓")?"✓":l.startsWith("⚠")?"!":l.startsWith("✗")?"✗":"·"}
                  </span>
                  <span style={{color:"#4b5563"}}>{l.replace(/^[✓⚠✗] /,"")}</span>
                </div>
              ))}
              {loading&&<div style={{fontSize:13,color:"#9ca3af"}}>· Processing...</div>}
            </div>
          </div>
        )}

        {/* STEP 4 — DOWNLOAD */}
        {step===4&&(
          <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
            {downloadUrl&&!execFailed?(
              <div style={{background:"#F0FDF4",border:"1px solid #86EFAC",borderRadius:12,padding:"2rem",textAlign:"center"}}>
                <div style={{fontSize:40,marginBottom:12}}>✓</div>
                <h2 style={{fontSize:22,fontWeight:600,color:"#166534",margin:"0 0 6px"}}>Your deck is ready</h2>
                <p style={{fontSize:13,color:"#166534",margin:"0 0 4px"}}>{presentation.slides?.length} slides · {inputs.palette.name}</p>
                <p style={{fontSize:12,color:"#16a34a",margin:"0 0 24px"}}>4-agent pipeline · Schema-driven · Pixel-perfect</p>
                <a href={downloadUrl} download={`${presentation.title||"deck"}.pptx`} style={{display:"inline-block",padding:"14px 40px",background:"#166534",color:"#fff",borderRadius:8,fontSize:15,fontWeight:600,textDecoration:"none"}}>
                  Download .pptx
                </a>
              </div>
            ):(
              <div style={{background:"#FFFBEB",border:"1px solid #FCD34D",borderRadius:12,padding:"1.5rem"}}>
                <h2 style={{fontSize:16,fontWeight:600,color:"#92400E",margin:"0 0 10px"}}>Executor not reachable</h2>
                <p style={{fontSize:13,color:"#92400E",margin:"0 0 12px"}}>Run <code style={{background:"#FEF3C7",padding:"1px 6px",borderRadius:4}}>./start.sh</code> or manually:</p>
                <div style={{background:"#fff",borderRadius:6,padding:"10px 14px",fontFamily:"monospace",fontSize:12,marginBottom:14,lineHeight:2}}>cd executor && node server.js</div>
                <button style={s.btnP} onClick={buildDeck}>↺ Retry Build</button>              </div>
            )}
            {presentation?.slides&&(
              <div style={s.card}>
                <h3 style={{fontSize:14,fontWeight:600,margin:"0 0 12px",color:"#111827"}}>Slides delivered</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 16px"}}>
                  {presentation.slides.map((sl,i)=>{
                    const [bg,tc]=LAYOUT_BADGE_COLORS[sl.layout]||["#F1F5F9","#475569"];
                    return (
                      <div key={i} style={{display:"flex",gap:7,fontSize:12,alignItems:"center"}}>
                        <span style={{color:"#9ca3af",fontWeight:500,minWidth:20}}>{i+1}.</span>
                        <span style={{color:"#374151"}}>{sl.title||sl.slide_title||`Slide ${i+1}`}</span>
                        <span style={{fontSize:10,padding:"1px 6px",borderRadius:3,background:bg,color:tc,marginLeft:"auto",flexShrink:0}}>{sl.layout}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div style={{display:"flex",gap:10}}>
              <button style={s.btn} onClick={()=>{setStep(2);setBuildLog([]);setDownloadUrl("");setExecFailed(false);}}>← Edit Storyline</button>
              <button style={s.btn} onClick={()=>{setStep(0);setPresentation(null);setSelectedLayouts(null);setQuestionAnswers({});setDynamicQuestions([]);setDownloadUrl("");setBuildLog([]);}}>New Deck</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
