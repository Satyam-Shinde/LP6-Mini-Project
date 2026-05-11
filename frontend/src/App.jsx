
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie,
} from "recharts";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const C = {
  bg:      "#060c18",
  surface: "#0b1425",
  card:    "#0f1c31",
  border:  "#1a2d47",
  cyan:    "#00d9f5",
  purple:  "#9b6dff",
  green:   "#0fca98",
  red:     "#ff4060",
  amber:   "#f5a623",
  blue:    "#4a9eff",
  text:    "#dde6f0",
  muted:   "#4a6080",
  dim:     "#7a96b0",
};

// ── DATASET STATS ─────────────────────────────────────────────────────────────
const contractData = [
  { name: "Month-to-month", churnRate: 42.7 },
  { name: "One Year",       churnRate: 11.3 },
  { name: "Two Year",       churnRate: 2.8  },
];
const internetData = [
  { name: "Fiber Optic", churnRate: 41.9 },
  { name: "DSL",         churnRate: 19.0 },
  { name: "No Internet", churnRate: 7.4  },
];
const tenureData = [
  { name: "0-12m",  churnRate: 47.7 },
  { name: "13-24m", churnRate: 27.5 },
  { name: "25-36m", churnRate: 20.5 },
  { name: "37-48m", churnRate: 15.2 },
  { name: "49-60m", churnRate: 11.4 },
  { name: "61-72m", churnRate: 6.6  },
];
const paymentData = [
  { name: "Electronic Check", rate: 45.3 },
  { name: "Mailed Check",     rate: 19.1 },
  { name: "Bank Transfer",    rate: 16.7 },
  { name: "Credit Card",      rate: 15.2 },
];
const seniorData = [
  { name: "Senior",     rate: 41.7, fill: C.red   },
  { name: "Non-Senior", rate: 23.6, fill: C.green },
];
const pieData = [
  { name: "Churned", value: 1869, pct: 26.54 },
  { name: "Active",  value: 5174, pct: 73.46 },
];
const PIE_COLORS = [C.red, C.green];
const riskFactors = [
  { name: "Fiber Optic Internet",       risk: 88 },
  { name: "No Online Security",         risk: 75 },
  { name: "Month-to-month Contract",    risk: 72 },
  { name: "Electronic Check Payment",   risk: 65 },
  { name: "No Tech Support",            risk: 60 },
  { name: "Senior Citizen",             risk: 50 },
  { name: "Short Tenure (< 12 months)", risk: 48 },
  { name: "High Monthly Charges",       risk: 42 },
];
const CUSTOMERS = [
  { id:"T-0001",gender:"F",senior:false,tenure:1, contract:"M-to-M",internet:"Fiber",monthly:89.9, risk:"High",  prob:89 },
  { id:"T-0002",gender:"M",senior:false,tenure:34,contract:"1 Year", internet:"DSL",  monthly:57.5, risk:"Low",   prob:12 },
  { id:"T-0003",gender:"F",senior:true, tenure:2, contract:"M-to-M",internet:"Fiber",monthly:95.5, risk:"High",  prob:92 },
  { id:"T-0004",gender:"M",senior:false,tenure:45,contract:"2 Year", internet:"DSL",  monthly:42.3, risk:"Low",   prob:5  },
  { id:"T-0005",gender:"F",senior:false,tenure:8, contract:"M-to-M",internet:"Fiber",monthly:78.2, risk:"High",  prob:76 },
  { id:"T-0006",gender:"M",senior:true, tenure:15,contract:"M-to-M",internet:"Fiber",monthly:85.0, risk:"High",  prob:68 },
  { id:"T-0007",gender:"F",senior:false,tenure:62,contract:"2 Year", internet:"DSL",  monthly:38.5, risk:"Low",   prob:4  },
  { id:"T-0008",gender:"M",senior:false,tenure:22,contract:"M-to-M",internet:"DSL",  monthly:55.3, risk:"Medium",prob:35 },
  { id:"T-0009",gender:"F",senior:true, tenure:5, contract:"M-to-M",internet:"Fiber",monthly:102.5,risk:"High",  prob:94 },
  { id:"T-0010",gender:"M",senior:false,tenure:38,contract:"1 Year", internet:"Fiber",monthly:71.2, risk:"Low",   prob:18 },
  { id:"T-0011",gender:"F",senior:false,tenure:12,contract:"M-to-M",internet:"None", monthly:20.1, risk:"Medium",prob:38 },
  { id:"T-0012",gender:"M",senior:false,tenure:55,contract:"2 Year", internet:"DSL",  monthly:44.8, risk:"Low",   prob:7  },
  { id:"T-0013",gender:"F",senior:true, tenure:3, contract:"M-to-M",internet:"Fiber",monthly:88.3, risk:"High",  prob:88 },
  { id:"T-0014",gender:"M",senior:false,tenure:28,contract:"M-to-M",internet:"DSL",  monthly:49.0, risk:"Medium",prob:28 },
  { id:"T-0015",gender:"F",senior:false,tenure:70,contract:"2 Year", internet:"DSL",  monthly:35.2, risk:"Low",   prob:3  },
  { id:"T-0016",gender:"M",senior:true, tenure:6, contract:"M-to-M",internet:"Fiber",monthly:91.7, risk:"High",  prob:85 },
  { id:"T-0017",gender:"F",senior:false,tenure:18,contract:"M-to-M",internet:"Fiber",monthly:73.4, risk:"Medium",prob:42 },
  { id:"T-0018",gender:"M",senior:false,tenure:48,contract:"1 Year", internet:"DSL",  monthly:52.0, risk:"Low",   prob:14 },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────
const riskColor = r => r === "High" ? C.red : r === "Medium" ? C.amber : C.green;
const probToRisk = p => p >= 0.6 ? "High" : p >= 0.35 ? "Medium" : "Low";
const getRiskColor = p => p >= 0.6 ? C.red : p >= 0.35 ? C.amber : C.green;

const buildRecommendations = (form, prob) => {
  const recs = [];
  if (form.Contract === "Month-to-month")
    recs.push("Offer a discounted annual or two-year contract to lock in commitment and reduce churn risk by ~80%.");
  if (form.InternetService === "Fiber optic" && !form.OnlineSecurity.startsWith("Yes"))
    recs.push("Bundle complimentary Online Security for 3 months — Fiber customers without security churn at 42%.");
  if (form.PaymentMethod === "Electronic check")
    recs.push("Incentivize a switch to automatic bank transfer or credit card with a one-time bill credit.");
  if (form.tenure < 12)
    recs.push("Assign a dedicated onboarding specialist — new customers (< 12 months) represent the highest churn cohort.");
  if (form.SeniorCitizen === 1)
    recs.push("Enroll in a Senior Loyalty Programme with simplified billing, priority support, and age-appropriate perks.");
  if (form.MonthlyCharges > 70)
    recs.push("Review the service bundle and propose a right-sized plan; high charges are a top churn predictor.");
  if (!recs.length || recs.length < 3)
    recs.push("Schedule a proactive outreach call to check on satisfaction and highlight underused features.");
  if (recs.length < 3)
    recs.push("Provide a loyalty reward at the next billing cycle to reinforce the value of staying.");
  return recs.slice(0, 4);
};

const buildFactors = (form) => {
  const factors = [];
  if (form.Contract === "Month-to-month")
    factors.push({ factor: "Month-to-month Contract", impact: "High", description: "42.7% of M-to-M customers churn vs. 2.8% on 2-year contracts." });
  if (form.InternetService === "Fiber optic")
    factors.push({ factor: "Fiber Optic Internet", impact: "High", description: "Fiber subscribers churn at 41.9% — often due to service-price mismatch." });
  if (form.PaymentMethod === "Electronic check")
    factors.push({ factor: "Electronic Check Payment", impact: "High", description: "45.3% churn rate — highest of all payment methods, suggesting low commitment." });
  if (form.tenure < 12)
    factors.push({ factor: "Short Customer Tenure", impact: "High", description: "Customers in their first 12 months churn at 47.7%, the highest tenure cohort." });
  if (form.SeniorCitizen === 1)
    factors.push({ factor: "Senior Citizen", impact: "Medium", description: "Senior customers churn at 41.7% vs. 23.6% for non-seniors." });
  if (form.OnlineSecurity !== "Yes")
    factors.push({ factor: "No Online Security", impact: "Medium", description: "Customers without security add-ons churn at 41.8%." });
  if (form.MonthlyCharges > 70)
    factors.push({ factor: "High Monthly Charges", impact: "Medium", description: `$${form.MonthlyCharges}/mo places this customer in the elevated charge risk band.` });
  if (!factors.length)
    factors.push({ factor: "Low Risk Profile", impact: "Low", description: "This customer has a strong loyalty profile based on contract, tenure, and service." });
  return factors.slice(0, 4);
};

// ── TOOLTIP ───────────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px" }}>
      <p style={{ color: C.dim, fontSize: 11, margin: "0 0 6px" }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || C.cyan, fontSize: 13, margin: 0, fontFamily: "monospace" }}>
          {p.name}: {p.value}%
        </p>
      ))}
    </div>
  );
};

// ── KPI CARD ──────────────────────────────────────────────────────────────────
const KpiCard = ({ label, value, sub, accent = C.cyan }) => (
  <div style={{
    background: C.card, border: `1px solid ${C.border}`,
    borderTop: `2px solid ${accent}`, borderRadius: 10,
    padding: "18px 22px", flex: 1, minWidth: 0,
  }}>
    <div style={{ color: C.muted, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>{label}</div>
    <div style={{ color: accent, fontFamily: "monospace", fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ color: C.dim, fontSize: 11, marginTop: 6 }}>{sub}</div>}
  </div>
);

// ── CHART CARD ────────────────────────────────────────────────────────────────
const ChartCard = ({ title, desc, children, style = {} }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "18px 20px", ...style }}>
    <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 2 }}>{title}</div>
    {desc && <div style={{ fontSize: 11, color: C.dim, marginBottom: 14 }}>{desc}</div>}
    {!desc && <div style={{ marginBottom: 14 }} />}
    {children}
  </div>
);

// ── OVERVIEW TAB ──────────────────────────────────────────────────────────────
const OverviewTab = () => (
  <div>
    <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
      <KpiCard label="Total Customers"  value="7,043"  sub="IBM Telco dataset"         accent={C.cyan}   />
      <KpiCard label="Churned"          value="1,869"  sub="Lost customers"            accent={C.red}    />
      <KpiCard label="Active Customers" value="5,174"  sub="Currently retained"        accent={C.green}  />
      <KpiCard label="Revenue at Risk"  value="$139K"  sub="Monthly from churned base" accent={C.amber}  />
    </div>
    <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
      <KpiCard label="Overall Churn Rate"   value="26.54%" sub="Industry avg ~20-30%"    accent={C.red}    />
      <KpiCard label="Avg Tenure (All)"     value="32.4 mo" sub="All customers"           accent={C.purple} />
      <KpiCard label="Avg Tenure (Churned)" value="17.9 mo" sub="Lower = faster churn"    accent={C.amber}  />
      <KpiCard label="Avg Monthly Charge"   value="$74.44"  sub="For churned customers"   accent={C.cyan}   />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 340px", gap: 14, marginBottom: 14 }}>
      <ChartCard title="Churn Rate by Contract Type" desc="Month-to-month contracts drive highest attrition">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={contractData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} unit="%" domain={[0, 50]} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="churnRate" name="Churn Rate" fill={C.red} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Churn Rate by Internet Service" desc="Fiber optic customers are 5x more likely to churn">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={internetData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} unit="%" domain={[0, 55]} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="churnRate" name="Churn Rate" fill={C.cyan} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Churn Distribution" desc="Overall customer split">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
              {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
            </Pie>
            <Tooltip formatter={(v) => [v.toLocaleString(), ""]} />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 4 }}>
          {pieData.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: PIE_COLORS[i] }} />
              <span style={{ fontSize: 11, color: C.dim }}>{d.name} ({d.pct}%)</span>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
    <ChartCard title="Churn Rate vs. Customer Tenure" desc="New customers (0-12 months) are nearly 8x more likely to churn than long-tenured ones">
      <ResponsiveContainer width="100%" height={190}>
        <AreaChart data={tenureData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={C.red} stopOpacity={0.35} />
              <stop offset="95%" stopColor={C.red} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
          <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: C.dim, fontSize: 11 }} axisLine={false} tickLine={false} unit="%" domain={[0, 55]} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="churnRate" name="Churn Rate"
            stroke={C.red} fill="url(#gr1)" strokeWidth={2}
            dot={{ fill: C.red, r: 4, strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  </div>
);

// ── ANALYTICS TAB ─────────────────────────────────────────────────────────────
const AnalyticsTab = () => (
  <div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
      <ChartCard title="Churn Rate by Payment Method" desc="Customers paying by electronic check churn at 3x the rate of auto-pay users">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={paymentData} layout="vertical" margin={{ top: 4, right: 16, left: 60, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} horizontal={false} />
            <XAxis type="number" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} unit="%" domain={[0, 55]} />
            <YAxis type="category" dataKey="name" tick={{ fill: C.dim, fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="rate" name="Churn Rate" fill={C.purple} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Senior vs. Non-Senior Churn Rate" desc="Senior citizens are at significantly higher risk of churning">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={seniorData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="name" tick={{ fill: C.dim, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.dim, fontSize: 11 }} axisLine={false} tickLine={false} unit="%" domain={[0, 55]} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="rate" name="Churn Rate" radius={[4, 4, 0, 0]}>
              {seniorData.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
    <ChartCard title="Risk Factor Impact Score" desc="Relative importance of each feature in predicting customer churn (based on IBM Telco patterns)">
      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 4 }}>
        {riskFactors.map(f => {
          const fc = f.risk > 70 ? C.red : f.risk > 55 ? C.amber : C.cyan;
          return (
            <div key={f.name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: C.dim }}>{f.name}</span>
                <span style={{ fontSize: 12, fontFamily: "monospace", color: fc, fontWeight: 600 }}>{f.risk}</span>
              </div>
              <div style={{ height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${f.risk}%`, background: fc, borderRadius: 3 }} />
              </div>
            </div>
          );
        })}
      </div>
    </ChartCard>
    <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
      {[
        { label: "No Online Security → Churn", rate: 41.8, accent: C.red    },
        { label: "No Tech Support → Churn",    rate: 41.1, accent: C.amber  },
        { label: "Paperless Billing → Churn",  rate: 33.6, accent: C.purple },
      ].map(s => (
        <div key={s.label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "16px 18px" }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, lineHeight: 1.4 }}>{s.label}</div>
          <div style={{ fontFamily: "monospace", fontSize: 28, fontWeight: 700, color: s.accent }}>{s.rate}%</div>
          <div style={{ height: 4, background: C.border, borderRadius: 2, marginTop: 10, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${s.rate}%`, background: s.accent, borderRadius: 2 }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ── SEGMENTS TAB ──────────────────────────────────────────────────────────────
const SegmentsTab = ({ filter, setFilter }) => {
  const counts = {
    High:   CUSTOMERS.filter(c => c.risk === "High").length,
    Medium: CUSTOMERS.filter(c => c.risk === "Medium").length,
    Low:    CUSTOMERS.filter(c => c.risk === "Low").length,
  };
  const filtered = filter === "All" ? CUSTOMERS : CUSTOMERS.filter(c => c.risk === filter);
  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
        {["High", "Medium", "Low"].map(r => (
          <div key={r} style={{
            flex: 1, background: C.card, border: `1px solid ${C.border}`,
            borderLeft: `3px solid ${riskColor(r)}`, borderRadius: 10, padding: "16px 20px",
          }}>
            <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: C.muted, marginBottom: 6 }}>{r} Risk</div>
            <div style={{ fontFamily: "monospace", fontSize: 34, fontWeight: 700, color: riskColor(r), lineHeight: 1 }}>{counts[r]}</div>
            <div style={{ fontSize: 11, color: C.dim, marginTop: 6 }}>
              {Math.round(counts[r] / CUSTOMERS.length * 100)}% of sample · {r === "High" ? "Immediate action needed" : r === "Medium" ? "Monitor closely" : "Healthy relationship"}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {["All", "High", "Medium", "Low"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? C.cyan : "transparent",
            color: filter === f ? C.bg : C.dim,
            border: `1px solid ${filter === f ? C.cyan : C.border}`,
            borderRadius: 6, padding: "6px 16px", fontSize: 12, cursor: "pointer",
            fontFamily: "inherit", transition: "all 0.15s",
          }}>{f}</button>
        ))}
      </div>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: C.surface, borderBottom: `1px solid ${C.border}` }}>
              {["Customer ID", "Gender", "Senior", "Tenure", "Contract", "Internet", "Monthly $", "Churn Prob", "Risk Level"].map(h => (
                <th key={h} style={{ padding: "11px 14px", textAlign: "left", color: C.muted, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id} style={{ borderBottom: `1px solid ${C.border}`, background: i % 2 === 0 ? "transparent" : C.surface + "44" }}>
                <td style={{ padding: "10px 14px", fontFamily: "monospace", fontSize: 12, color: C.cyan }}>{c.id}</td>
                <td style={{ padding: "10px 14px", fontSize: 12, color: C.text }}>{c.gender === "F" ? "Female" : "Male"}</td>
                <td style={{ padding: "10px 14px", fontSize: 12, color: c.senior ? C.amber : C.dim }}>{c.senior ? "Yes" : "No"}</td>
                <td style={{ padding: "10px 14px", fontFamily: "monospace", fontSize: 12, color: C.text }}>{c.tenure} mo</td>
                <td style={{ padding: "10px 14px", fontSize: 12, color: C.dim }}>{c.contract}</td>
                <td style={{ padding: "10px 14px", fontSize: 12, color: C.dim }}>{c.internet}</td>
                <td style={{ padding: "10px 14px", fontFamily: "monospace", fontSize: 12, color: C.text }}>${c.monthly.toFixed(2)}</td>
                <td style={{ padding: "10px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 56, height: 5, background: C.border, borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${c.prob}%`, background: riskColor(c.risk), borderRadius: 3 }} />
                    </div>
                    <span style={{ fontFamily: "monospace", fontSize: 12, color: riskColor(c.risk) }}>{c.prob}%</span>
                  </div>
                </td>
                <td style={{ padding: "10px 14px" }}>
                  <span style={{
                    background: riskColor(c.risk) + "20", color: riskColor(c.risk),
                    border: `1px solid ${riskColor(c.risk)}44`, borderRadius: 20,
                    padding: "2px 10px", fontSize: 11, fontWeight: 600,
                  }}>{c.risk}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── ML PREDICTOR TAB ──────────────────────────────────────────────────────────
const DEFAULT_FORM = {
  gender:          "Male",
  SeniorCitizen:   0,
  Partner:         "No",
  Dependents:      "No",
  tenure:          3,
  PhoneService:    "Yes",
  MultipleLines:   "No",
  InternetService: "Fiber optic",
  OnlineSecurity:  "No",
  Contract:        "Month-to-month",
  PaperlessBilling:"Yes",
  PaymentMethod:   "Electronic check",
  MonthlyCharges:  85.0,
  TotalCharges:    255.0,
};

const inputStyle = {
  width: "100%", background: C.surface, border: `1px solid ${C.border}`,
  borderRadius: 8, padding: "9px 12px", color: C.text,
  fontFamily: "monospace", fontSize: 12, outline: "none",
  boxSizing: "border-box", cursor: "pointer",
};

const labelStyle = {
  display: "block", color: C.muted, fontSize: 10,
  textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6,
};

const PredictorTab = () => {
  const [form, setForm]           = useState(DEFAULT_FORM);
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [apiBase, setApiBase]     = useState("http://localhost:5000");

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const sel = (label, key, opts) => (
    <div>
      <label style={labelStyle}>{label}</label>
      <select value={form[key]} onChange={e => upd(key, key === "SeniorCitizen" ? Number(e.target.value) : e.target.value)} style={inputStyle}>
        {opts.map(o => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );

  const num = (label, key, min, max, step = 1) => (
    <div>
      <label style={labelStyle}>{label}</label>
      <input type="number" min={min} max={max} step={step} value={form[key]}
        onChange={e => upd(key, Number(e.target.value))} style={inputStyle} />
    </div>
  );

  const handlePredict = async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      const payload = { ...form };
      const res = await fetch(`${apiBase}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(`Server error ${res.status}: ${msg}`);
      }
      const data = await res.json();
      // data = { prediction: 0|1, churn_probability: 0.0–1.0 }
      const prob = data.churn_probability ?? data.probability ?? 0;
      setResult({
        raw: data,
        probability: prob,
        probPct: Math.round(prob * 100),
        riskLevel: probToRisk(prob),
        riskColor: getRiskColor(prob),
        willChurn: data.prediction === 1,
        factors: buildFactors(form),
        recommendations: buildRecommendations(form, prob),
      });
    } catch (e) {
      setError(e.message || "Prediction failed — check that the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Pulse animation via inline keyframes via style tag
  return (
    <div>
      {/* Server config bar */}
      <div style={{
        background: C.card, border: `1px solid ${C.border}`, borderRadius: 10,
        padding: "12px 18px", marginBottom: 18,
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <span style={{ fontSize: 11, color: C.muted, whiteSpace: "nowrap" }}>Backend URL</span>
        <input
          value={apiBase}
          onChange={e => setApiBase(e.target.value)}
          placeholder="http://localhost:5000"
          style={{ ...inputStyle, flex: 1, maxWidth: 320, cursor: "text" }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginLeft: "auto" }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.green, boxShadow: `0 0 6px ${C.green}` }} />
          <span style={{ fontSize: 11, color: C.dim }}>Node.js → FastAPI ML Service</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, alignItems: "start" }}>
        {/* ── LEFT: FORM ── */}
        <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: 22 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 4 }}>Customer Profile</div>
          <div style={{ fontSize: 11, color: C.dim, marginBottom: 20 }}>
            All 14 fields are sent to your trained ML model at <code style={{ color: C.cyan }}>{apiBase}/api/predict</code>
          </div>

          {/* ─ Section: Demographics ─ */}
          <div style={{ fontSize: 10, color: C.cyan, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12, borderBottom: `1px solid ${C.border}`, paddingBottom: 6 }}>
            Demographics
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
            {sel("Gender", "gender", ["Male", "Female"])}
            {sel("Senior Citizen", "SeniorCitizen", [{ label: "No", value: 0 }, { label: "Yes", value: 1 }])}
            {sel("Has Partner", "Partner", ["No", "Yes"])}
            {sel("Has Dependents", "Dependents", ["No", "Yes"])}
          </div>

          {/* ─ Section: Account ─ */}
          <div style={{ fontSize: 10, color: C.cyan, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12, borderBottom: `1px solid ${C.border}`, paddingBottom: 6 }}>
            Account & Billing
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
            {num("Tenure (months)", "tenure", 0, 72)}
            {num("Monthly Charges ($)", "MonthlyCharges", 10, 150, 0.5)}
            {num("Total Charges ($)", "TotalCharges", 0, 10000, 1)}
            {sel("Contract Type", "Contract", ["Month-to-month", "One year", "Two year"])}
            {sel("Payment Method", "PaymentMethod", [
              "Electronic check", "Mailed check",
              "Bank transfer (automatic)", "Credit card (automatic)",
            ])}
            {sel("Paperless Billing", "PaperlessBilling", ["No", "Yes"])}
          </div>

          {/* ─ Section: Services ─ */}
          <div style={{ fontSize: 10, color: C.cyan, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12, borderBottom: `1px solid ${C.border}`, paddingBottom: 6 }}>
            Services
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 22 }}>
            {sel("Phone Service", "PhoneService", ["No", "Yes"])}
            {sel("Multiple Lines", "MultipleLines", ["No", "Yes", "No phone service"])}
            {sel("Internet Service", "InternetService", ["Fiber optic", "DSL", "No"])}
            {sel("Online Security", "OnlineSecurity", ["No", "Yes", "No internet service"])}
          </div>

          {/* ─ Payload Preview ─ */}
          <details style={{ marginBottom: 16 }}>
            <summary style={{ fontSize: 11, color: C.muted, cursor: "pointer", userSelect: "none" }}>
              Preview JSON Payload
            </summary>
            <pre style={{
              background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8,
              padding: 12, fontSize: 10, color: C.dim, marginTop: 10,
              overflowX: "auto", lineHeight: 1.6,
            }}>
              {JSON.stringify(form, null, 2)}
            </pre>
          </details>

          <button onClick={handlePredict} disabled={loading} style={{
            width: "100%", padding: "13px",
            background: loading ? C.border : `linear-gradient(135deg, ${C.cyan}cc, ${C.blue})`,
            color: loading ? C.muted : C.bg,
            border: "none", borderRadius: 8, fontSize: 13, fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit", letterSpacing: "0.04em",
            transition: "opacity 0.2s",
          }}>
            {loading ? "Running ML Model…" : "▶  Predict Churn Risk"}
          </button>
        </div>

        {/* ── RIGHT: RESULT ── */}
        <div>
          {!result && !loading && !error && (
            <div style={{
              background: C.card, border: `1px solid ${C.border}`, borderRadius: 10,
              padding: 48, textAlign: "center", minHeight: 340,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ fontSize: 44, marginBottom: 16 }}>⚡</div>
              <div style={{ color: C.muted, fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>
                Fill in the customer profile and click <strong style={{ color: C.cyan }}>Predict Churn Risk</strong> to run your trained ML model in real time.
              </div>
              <div style={{ marginTop: 20, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 16px" }}>
                <span style={{ fontSize: 10, color: C.muted, fontFamily: "monospace" }}>
                  POST {apiBase}/api/predict
                </span>
              </div>
            </div>
          )}

          {error && (
            <div style={{ background: C.card, border: `1px solid ${C.red}`, borderRadius: 10, padding: 28 }}>
              <div style={{ color: C.red, fontWeight: 600, marginBottom: 8 }}>Connection Error</div>
              <div style={{ color: C.dim, fontSize: 12, lineHeight: 1.6 }}>{error}</div>
              <div style={{ marginTop: 16, fontSize: 11, color: C.muted }}>
                Make sure the Node.js server is running on <code style={{ color: C.cyan }}>{apiBase}</code> and the FastAPI ML service is available at the configured ML_API endpoint.
              </div>
            </div>
          )}

          {loading && (
            <div style={{
              background: C.card, border: `1px solid ${C.border}`, borderRadius: 10,
              padding: 48, textAlign: "center", minHeight: 340,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ color: C.cyan, fontSize: 13, marginBottom: 10 }}>Running trained model…</div>
              <div style={{ color: C.dim, fontSize: 11 }}>Preprocessing → Encoding → Scaling → Inference</div>
              <div style={{ marginTop: 20, display: "flex", gap: 6 }}>
                {[0, 1, 2].map(i => (
                  <div key={i} style={{
                    width: 8, height: 8, borderRadius: "50%", background: C.cyan,
                    opacity: 0.4, animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }} />
                ))}
              </div>
              <style>{`@keyframes pulse { 0%,100%{opacity:.2;transform:scale(.8)} 50%{opacity:1;transform:scale(1.2)} }`}</style>
            </div>
          )}

          {result && (
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderTop: `2px solid ${result.riskColor}`,
              borderRadius: 10, padding: 24,
              display: "flex", flexDirection: "column", gap: 20,
            }}>
              {/* ─ Score header ─ */}
              <div style={{ textAlign: "center", paddingTop: 8 }}>
                <div style={{ color: C.muted, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 8 }}>
                  ML Model Output · churn_probability
                </div>
                <div style={{ color: result.riskColor, fontFamily: "monospace", fontSize: 68, fontWeight: 700, lineHeight: 1 }}>
                  {result.probPct}%
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 12 }}>
                  <span style={{
                    background: result.riskColor + "22", color: result.riskColor,
                    border: `1px solid ${result.riskColor}44`,
                    borderRadius: 20, padding: "4px 18px", fontSize: 13, fontWeight: 700,
                  }}>{result.riskLevel} Risk</span>
                  <span style={{
                    background: (result.willChurn ? C.red : C.green) + "22",
                    color: result.willChurn ? C.red : C.green,
                    border: `1px solid ${(result.willChurn ? C.red : C.green)}44`,
                    borderRadius: 20, padding: "4px 18px", fontSize: 13, fontWeight: 700,
                  }}>{result.willChurn ? "Predicted: Will Churn" : "Predicted: Will Stay"}</span>
                </div>
                <div style={{ height: 10, background: C.border, borderRadius: 5, marginTop: 18, overflow: "hidden" }}>
                  <div style={{
                    height: "100%", width: `${result.probPct}%`,
                    background: `linear-gradient(90deg, ${C.cyan}80, ${result.riskColor})`,
                    borderRadius: 5, transition: "width 0.8s ease",
                  }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                  <span style={{ fontSize: 9, color: C.muted }}>0%</span>
                  <span style={{ fontSize: 9, color: C.muted, fontFamily: "monospace" }}>
                    raw: {result.raw.churn_probability?.toFixed(4)} · prediction: {result.raw.prediction}
                  </span>
                  <span style={{ fontSize: 9, color: C.muted }}>100%</span>
                </div>
              </div>

              {/* ─ Key factors ─ */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 10 }}>Key Churn Factors</div>
                {result.factors.map((f, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 10, alignItems: "flex-start",
                    background: C.surface, borderRadius: 8, padding: 12, marginBottom: 8,
                  }}>
                    <span style={{
                      background: (f.impact === "High" ? C.red : f.impact === "Medium" ? C.amber : C.green) + "22",
                      color: f.impact === "High" ? C.red : f.impact === "Medium" ? C.amber : C.green,
                      fontSize: 10, fontWeight: 700, borderRadius: 4,
                      padding: "2px 8px", flexShrink: 0, marginTop: 1,
                    }}>{f.impact}</span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{f.factor}</div>
                      <div style={{ fontSize: 11, color: C.dim, marginTop: 2 }}>{f.description}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ─ Recommendations ─ */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginBottom: 10 }}>Retention Actions</div>
                {result.recommendations.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 10 }}>
                    <span style={{ color: C.cyan, fontSize: 14, flexShrink: 0, marginTop: 1 }}>→</span>
                    <span style={{ fontSize: 12, color: C.dim, lineHeight: 1.6 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function ChurnDashboard() {
  const [tab,       setTab]       = useState("overview");
  const [segFilter, setSegFilter] = useState("All");

  const TABS = [
    { id: "overview",   label: "Overview"       },
    { id: "analytics",  label: "Analytics"      },
    { id: "segments",   label: "Segments"       },
    { id: "predictor",  label: "ML Predictor"   },
  ];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif", color: C.text }}>
      {/* Header */}
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "14px 28px" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text, letterSpacing: "-0.02em" }}>
              <span style={{ color: C.cyan }}>◆ </span>Customer Churn Intelligence Platform
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>
              IBM Telco Dataset · Node.js Gateway → FastAPI ML Service · 7,043 Customers
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Overall Churn Rate</div>
              <div style={{ fontFamily: "monospace", fontSize: 24, color: C.red, fontWeight: 700 }}>26.54%</div>
            </div>
            <div style={{
              background: C.green + "15", border: `1px solid ${C.green}44`,
              borderRadius: 8, padding: "8px 14px", textAlign: "center",
            }}>
              <div style={{ fontSize: 9, color: C.green, textTransform: "uppercase", letterSpacing: "0.1em" }}>ML Model</div>
              <div style={{ fontSize: 11, color: C.green, fontWeight: 600, marginTop: 2 }}>Live</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "0 28px" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", display: "flex" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "transparent",
              color: tab === t.id ? C.cyan : C.muted,
              border: "none",
              borderBottom: tab === t.id ? `2px solid ${C.cyan}` : "2px solid transparent",
              padding: "12px 18px", fontSize: 13,
              fontWeight: tab === t.id ? 600 : 400,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "22px 28px" }}>
        {tab === "overview"  && <OverviewTab />}
        {tab === "analytics" && <AnalyticsTab />}
        {tab === "segments"  && <SegmentsTab filter={segFilter} setFilter={setSegFilter} />}
        {tab === "predictor" && <PredictorTab />}
      </div>
    </div>
  );
}
