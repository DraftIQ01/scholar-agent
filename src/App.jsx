import { useState, useEffect } from "react";

const defaultProfile = {
  name: "Alex Johnson",
  school: "University of Michigan",
  major: "Computer Science",
  gpa: "3.7",
  gradYear: "2027",
  state: "Michigan",
  activities: "Robotics Club President, Volunteer Tutor, Hackathon participant (3x)",
  awards: "Dean's List (3 semesters), Regional Science Fair 2nd Place",
  workExperience: "Summer intern at local tech startup (2023), Part-time IT help desk",
  baseEssays: {
    personal: "Growing up in a small town in Michigan, I learned early that technology could be a bridge — connecting people to opportunities they'd never otherwise have. When our school's computer lab got its first real internet connection, I spent every free period there, teaching myself to code from YouTube tutorials and Stack Overflow threads. That curiosity has never left me.",
    challenge: "During my sophomore year, I failed my first major algorithms exam. Instead of giving up, I formed a study group, rewrote my notes from scratch, and scheduled office hours weekly. I ended up with an A in the course and learned that struggle is the beginning of mastery, not proof of failure.",
    leadership: "As Robotics Club President, I inherited a team with no budget and low morale. I wrote our first grant proposal, secured $2,000 in funding, and restructured our meetings around collaborative problem-solving. We placed 2nd at regionals that year — our best finish ever."
  }
};

const sampleScholarships = [
  {
    id: 1,
    name: "There's Space for Everyone Scholarship",
    org: "Space for Everyone Foundation",
    amount: "$3,000",
    deadline: "2026-05-31",
    prompt: "How have you exhibited a commitment to diversity, equity, inclusion, or social justice through work, service, or other extracurricular activities, and how will your education help you continue this commitment during college and beyond?",
    wordLimit: 600,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/top-scholarships-for-2026"
  },
  {
    id: 2,
    name: "Space to Succeed Scholarship",
    org: "Space to Succeed",
    amount: "$5,000",
    deadline: "2026-05-31",
    prompt: "Demonstrate your commitment to your local community and explain how your education will help you continue and expand this impact.",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/scholarships-for-college-students"
  },
  {
    id: 3,
    name: "Altruism + All Good Deeds Scholarship",
    org: "All Good Deeds",
    amount: "$1,000",
    deadline: "2026-05-31",
    prompt: "Describe your commitment to volunteering and making a difference in your community. How has this shaped who you are as a student and person?",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/scholarships-for-college-students"
  },
  {
    id: 4,
    name: "CollegeIQ Scholarship",
    org: "CollegeIQ",
    amount: "$3,000",
    deadline: "2026-05-31",
    prompt: "Tell us about yourself, your academic goals, and how this scholarship will help you achieve them.",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/scholarships-for-college-students"
  },
  {
    id: 5,
    name: "Rover College Scholarship",
    org: "Rover.com",
    amount: "$2,500",
    deadline: "2026-05-01",
    prompt: "How did growing up with a pet in your life (could be a friend's or family member's) impact the person you are today?",
    wordLimit: 450,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/essay-scholarships"
  },
  {
    id: 6,
    name: "Signs.inc Scholarship",
    org: "Signs.inc",
    amount: "$1,000",
    deadline: "2026-04-30",
    prompt: "How does signage influence the way we experience spaces — from businesses and schools to cities and communities? Or: The future of signage: How will technology and design shape visual communication in the next decade?",
    wordLimit: 300,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/essay-scholarships"
  },
  {
    id: 7,
    name: "Minecraft Scholarship",
    org: "Apex Hosting",
    amount: "$2,000",
    deadline: "2026-07-31",
    prompt: "Share your opinion on how Minecraft can be a positive influence on education and career development.",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/essay-scholarships"
  },
  {
    id: 8,
    name: "Financial Goals Scholarship",
    org: "Financial Goals Foundation",
    amount: "$2,000",
    deadline: "2026-12-31",
    prompt: "Write an essay on a topic related to personal finance — budgeting, saving, investing, or financial literacy — and how it applies to your life as a student.",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/essay-scholarships"
  },
  {
    id: 9,
    name: "Naval Intelligence Essay Contest",
    org: "Naval Intelligence Professionals",
    amount: "$5,000",
    deadline: "2026-07-31",
    prompt: "Propose a course for naval intelligence to adapt, inform, and shape the Navy and nation in an era of great power competition.",
    wordLimit: 750,
    fit: null,
    source: "real",
    url: "https://www.scholarships.com/financial-aid/college-scholarships/scholarships-by-type/essay-scholarships"
  },
  {
    id: 10,
    name: "We The Future Contest",
    org: "We The Future",
    amount: "$1,000",
    deadline: "2026-05-31",
    prompt: "As a young person, what does the future look like to you, and what role will you play in shaping it?",
    wordLimit: 500,
    fit: null,
    source: "real",
    url: "https://www.fastweb.com/college-scholarships/articles/top-scholarships-for-2026"
  }
];

const fitColor = (score) => {
  if (score >= 90) return "#4ade80";
  if (score >= 75) return "#facc15";
  return "#f87171";
};

const emptyForm = {
  name: "",
  org: "",
  amount: "",
  deadline: "",
  prompt: "",
  wordLimit: "",
  url: ""
};

const inputStyle = {
  width: "100%",
  background: "#0a0a14",
  border: "1px solid #2a2a40",
  borderRadius: "8px",
  color: "#e8e4d9",
  fontSize: "14px",
  padding: "10px 14px",
  fontFamily: "Georgia, serif",
  boxSizing: "border-box",
  outline: "none"
};

const labelStyle = {
  fontSize: "10px",
  color: "#555",
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  marginBottom: "6px",
  display: "block"
};

export default function ScholarshipAgent() {
  const [profile, setProfile] = useState(defaultProfile);
  const [scholarships, setScholarships] = useState(() => {
    try {
      const saved = localStorage.getItem("sa_scholarships");
      return saved ? JSON.parse(saved) : sampleScholarships;
    } catch { return sampleScholarships; }
  });
  const [essays, setEssays] = useState(() => {
    try {
      const saved = localStorage.getItem("sa_essays");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [approvedEssays, setApprovedEssays] = useState(() => {
    try {
      const saved = localStorage.getItem("sa_approved");
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  const [activeTab, setActiveTab] = useState("scholarships");
  const [generating, setGenerating] = useState(null);
  const [editingEssay, setEditingEssay] = useState(null);
  const [profileField, setProfileField] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [sortBy, setSortBy] = useState("deadline");

  useEffect(() => {
    try { localStorage.setItem("sa_scholarships", JSON.stringify(scholarships)); } catch {}
  }, [scholarships]);
  useEffect(() => {
    try { localStorage.setItem("sa_essays", JSON.stringify(essays)); } catch {}
  }, [essays]);
  useEffect(() => {
    try { localStorage.setItem("sa_approved", JSON.stringify(approvedEssays)); } catch {}
  }, [approvedEssays]);

  const sortedScholarships = [...scholarships].sort((a, b) => {
    if (sortBy === "fit") return (b.fit || 0) - (a.fit || 0);
    if (sortBy === "amount") {
      const av = parseFloat((a.amount || "0").replace(/[^0-9.]/g, "")) || 0;
      const bv = parseFloat((b.amount || "0").replace(/[^0-9.]/g, "")) || 0;
      return bv - av;
    }
    if (sortBy === "deadline") return new Date(a.deadline) - new Date(b.deadline);
    return 0;
  });

  const generateEssay = async (scholarship) => {
    setGenerating(scholarship.id);
    setActiveTab("review");

    const systemPrompt = `You are an expert scholarship essay writer helping a college student apply for scholarships. 
Write in a genuine, personal, and compelling voice. Avoid clichés. Be specific and concrete. 
The essay should feel like it was written by the student — warm, authentic, and driven.
Do NOT use bullet points. Write flowing prose paragraphs only.
Stay within the word limit specified.`;

    const userPrompt = `Write a scholarship essay for the following:

SCHOLARSHIP: ${scholarship.name} by ${scholarship.org}
PROMPT: "${scholarship.prompt}"
WORD LIMIT: ${scholarship.wordLimit} words

STUDENT PROFILE:
- Name: ${profile.name}
- School: ${profile.school}, Major: ${profile.major}, GPA: ${profile.gpa}
- Graduation Year: ${profile.gradYear}
- Activities: ${profile.activities}
- Awards: ${profile.awards}
- Work Experience: ${profile.workExperience}

BASE ESSAYS (use these for tone, voice, and facts — don't copy directly):
Personal Statement: ${profile.baseEssays.personal}
Challenge Story: ${profile.baseEssays.challenge}
Leadership Story: ${profile.baseEssays.leadership}

Write an essay that directly addresses the prompt using relevant details from the profile. 
Make it personal, specific, and compelling. Aim for exactly ${scholarship.wordLimit} words.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: userPrompt }],
          system: systemPrompt
        })
      });
      const data = await response.json();
      const essayText = data.content?.[0]?.text || "Error generating essay.";
      setEssays(prev => ({ ...prev, [scholarship.id]: essayText }));
    } catch {
      setEssays(prev => ({ ...prev, [scholarship.id]: "Failed to generate essay. Please try again." }));
    }
    setGenerating(null);
  };

  const approveEssay = (id) => {
    setApprovedEssays(prev => ({ ...prev, [id]: essays[id] }));
  };

  const deleteScholarship = (id) => {
    setScholarships(prev => prev.filter(s => s.id !== id));
    setEssays(prev => { const n = { ...prev }; delete n[id]; return n; });
    setApprovedEssays(prev => { const n = { ...prev }; delete n[id]; return n; });
    setDeleteConfirm(null);
  };

  const wordCount = (text) => text?.trim().split(/\s+/).filter(Boolean).length || 0;

  const copyEssay = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddScholarship = () => {
    setFormError("");
    if (!form.name.trim()) return setFormError("Scholarship name is required.");
    if (!form.prompt.trim()) return setFormError("Essay prompt is required.");
    if (!form.wordLimit || isNaN(parseInt(form.wordLimit))) return setFormError("Word limit must be a number.");

    const newScholarship = {
      id: Date.now(),
      name: form.name.trim(),
      org: form.org.trim() || "Unknown Organization",
      amount: form.amount.trim() || "Unknown",
      deadline: form.deadline || "",
      prompt: form.prompt.trim(),
      wordLimit: parseInt(form.wordLimit),
      url: form.url.trim() || "",
      fit: null,
      source: "manual"
    };

    setScholarships(prev => [newScholarship, ...prev]);
    setForm(emptyForm);
    setShowAddForm(false);
  };

  const formatDeadline = (d) => {
    if (!d) return "—";
    try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return d; }
  };

  const daysUntil = (d) => {
    if (!d) return null;
    const diff = Math.ceil((new Date(d + "T12:00:00") - new Date()) / 86400000);
    return diff;
  };

  const reviewList = scholarships.filter(s => essays[s.id] || generating === s.id);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", fontFamily: "'Georgia', serif", color: "#e8e4d9" }}>

      <div style={{ borderBottom: "1px solid #1e1e2e", padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#0d0d16" }}>
        <div>
          <div style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.5px", color: "#f0ebe0" }}>
            Scholar<span style={{ color: "#7c6af7" }}>Agent</span>
          </div>
          <div style={{ fontSize: "11px", color: "#444", letterSpacing: "2px", textTransform: "uppercase", marginTop: "2px" }}>
            AI Scholarship Assistant
          </div>
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {["scholarships", "review", "profile", "approved"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "7px 14px", borderRadius: "6px", border: "1px solid",
              borderColor: activeTab === tab ? "#7c6af7" : "#222",
              background: activeTab === tab ? "#7c6af720" : "transparent",
              color: activeTab === tab ? "#a89cf7" : "#555",
              fontSize: "12px", letterSpacing: "0.5px", textTransform: "capitalize", cursor: "pointer"
            }}>
              {tab}
              {tab === "approved" && Object.keys(approvedEssays).length > 0 && (
                <span style={{ marginLeft: "6px", background: "#7c6af7", color: "#fff", borderRadius: "10px", padding: "1px 6px", fontSize: "10px" }}>
                  {Object.keys(approvedEssays).length}
                </span>
              )}
              {tab === "review" && reviewList.length > 0 && (
                <span style={{ marginLeft: "6px", background: "#333", color: "#888", borderRadius: "10px", padding: "1px 6px", fontSize: "10px" }}>
                  {reviewList.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 32px", maxWidth: "920px", margin: "0 auto" }}>

        {activeTab === "scholarships" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
              <div>
                <div style={{ fontSize: "20px", fontWeight: "600", color: "#f0ebe0" }}>Scholarships</div>
                <div style={{ fontSize: "13px", color: "#555", marginTop: "3px" }}>{scholarships.length} loaded · Click Generate to draft an essay</div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ ...inputStyle, width: "auto", padding: "7px 12px", fontSize: "12px", color: "#888" }}>
                  <option value="deadline">Sort: Deadline</option>
                  <option value="amount">Sort: Amount</option>
                  <option value="fit">Sort: Best Fit</option>
                </select>
                <button onClick={() => setShowAddForm(!showAddForm)} style={{
                  padding: "8px 16px", borderRadius: "8px", border: "none",
                  background: showAddForm ? "#333" : "#7c6af7",
                  color: showAddForm ? "#888" : "#fff",
                  fontSize: "12px", fontWeight: "600", cursor: "pointer"
                }}>
                  {showAddForm ? "✕ Cancel" : "+ Add Scholarship"}
                </button>
              </div>
            </div>

            {showAddForm && (
              <div style={{ background: "#111119", border: "1px solid #7c6af740", borderRadius: "14px", padding: "24px", marginBottom: "20px" }}>
                <div style={{ fontSize: "14px", fontWeight: "600", color: "#f0ebe0", marginBottom: "18px" }}>Add Scholarship Manually</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Scholarship Name *</label>
                    <input style={inputStyle} placeholder="e.g. Future Tech Leaders Scholarship" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Organization</label>
                    <input style={inputStyle} placeholder="e.g. National STEM Foundation" value={form.org} onChange={e => setForm(p => ({ ...p, org: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Award Amount</label>
                    <input style={inputStyle} placeholder="e.g. $5,000" value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Deadline</label>
                    <input style={inputStyle} type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} />
                  </div>
                  <div>
                    <label style={labelStyle}>Word Limit *</label>
                    <input style={inputStyle} placeholder="e.g. 500" value={form.wordLimit} onChange={e => setForm(p => ({ ...p, wordLimit: e.target.value }))} />
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Application URL (optional)</label>
                    <input style={inputStyle} placeholder="https://..." value={form.url} onChange={e => setForm(p => ({ ...p, url: e.target.value }))} />
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Essay Prompt * — paste the full prompt here</label>
                    <textarea style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }} placeholder="e.g. Describe a time you overcame a challenge…" value={form.prompt} onChange={e => setForm(p => ({ ...p, prompt: e.target.value }))} />
                  </div>
                </div>
                {formError && <div style={{ marginTop: "10px", fontSize: "12px", color: "#f87171" }}>{formError}</div>}
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px", gap: "8px" }}>
                  <button onClick={() => { setShowAddForm(false); setForm(emptyForm); setFormError(""); }} style={ghostBtn}>Cancel</button>
                  <button onClick={handleAddScholarship} style={{ padding: "9px 20px", borderRadius: "7px", border: "none", background: "#7c6af7", color: "#fff", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                    Add Scholarship
                  </button>
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {sortedScholarships.map(s => {
                const days = daysUntil(s.deadline);
                const urgent = days !== null && days <= 14;
                return (
                  <div key={s.id} style={{ background: "#111119", border: `1px solid ${urgent ? "#f87171" : "#1a1a28"}`, borderRadius: "12px", padding: "18px 22px", display: "flex", alignItems: "center", gap: "18px" }}>
                    <div style={{ textAlign: "center", minWidth: "52px" }}>
                      {s.fit !== null ? (
                        <>
                          <div style={{ fontSize: "20px", fontWeight: "700", color: fitColor(s.fit) }}>{s.fit}%</div>
                          <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1px" }}>FIT</div>
                        </>
                      ) : (
                        <>
                          <div style={{ fontSize: "13px", color: "#444" }}>—</div>
                          <div style={{ fontSize: "10px", color: "#333", letterSpacing: "1px" }}>FIT</div>
                        </>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ fontSize: "15px", fontWeight: "600", color: "#f0ebe0" }}>{s.name}</div>
                        {s.source === "manual" && (
                          <span style={{ fontSize: "10px", color: "#7c6af7", background: "#7c6af720", padding: "2px 7px", borderRadius: "10px" }}>manual</span>
                        )}
                        {s.source === "real" && (
                          <span style={{ fontSize: "10px", color: "#4ade80", background: "#4ade8015", padding: "2px 7px", borderRadius: "10px" }}>real</span>
                        )}
                      </div>
                      <div style={{ fontSize: "12px", color: "#555", marginTop: "2px" }}>{s.org}</div>
                      <div style={{ fontSize: "12px", color: "#666", marginTop: "7px", fontStyle: "italic", lineHeight: "1.5", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                        "{s.prompt}"
                      </div>
                    </div>
                    <div style={{ textAlign: "right", minWidth: "110px" }}>
                      <div style={{ fontSize: "17px", fontWeight: "700", color: "#4ade80" }}>{s.amount}</div>
                      <div style={{ fontSize: "11px", color: urgent ? "#f87171" : "#555", marginTop: "3px" }}>
                        {formatDeadline(s.deadline)}
                        {urgent && days > 0 && <span style={{ marginLeft: "4px" }}>({days}d)</span>}
                        {days === 0 && <span style={{ marginLeft: "4px" }}>(today!)</span>}
                      </div>
                      {s.url && <a href={s.url} target="_blank" rel="noreferrer" style={{ fontSize: "10px", color: "#7c6af7", textDecoration: "none" }}>View →</a>}
                      {approvedEssays[s.id] && <div style={{ fontSize: "11px", color: "#4ade80", marginTop: "4px" }}>✓ Approved</div>}
                      {essays[s.id] && !approvedEssays[s.id] && <div style={{ fontSize: "11px", color: "#facc15", marginTop: "4px" }}>Draft ready</div>}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "90px" }}>
                      <button onClick={() => generateEssay(s)} disabled={generating === s.id} style={{
                        padding: "9px 0", borderRadius: "7px", border: "none",
                        background: essays[s.id] ? "#1a1a2e" : "#7c6af7",
                        color: essays[s.id] ? "#7c6af7" : "#fff",
                        fontSize: "12px", fontWeight: "600", cursor: "pointer", width: "100%"
                      }}>
                        {generating === s.id ? "Writing…" : essays[s.id] ? "Re-draft" : "Generate"}
                      </button>
                      {deleteConfirm === s.id ? (
                        <button onClick={() => deleteScholarship(s.id)} style={{ padding: "7px 0", borderRadius: "7px", border: "none", background: "#f87171", color: "#fff", fontSize: "11px", fontWeight: "600", cursor: "pointer", width: "100%" }}>
                          Confirm Delete
                        </button>
                      ) : (
                        <button onClick={() => setDeleteConfirm(s.id)} style={{ ...ghostBtn, width: "100%", padding: "7px 0", textAlign: "center", fontSize: "11px" }}>
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "review" && (
          <div>
            <div style={{ marginBottom: "22px" }}>
              <div style={{ fontSize: "20px", fontWeight: "600", color: "#f0ebe0" }}>Essay Review</div>
              <div style={{ fontSize: "13px", color: "#555", marginTop: "3px" }}>Edit, approve, or regenerate. Nothing submits without your sign-off.</div>
            </div>
            {reviewList.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#444", border: "1px dashed #222", borderRadius: "12px" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>✍️</div>
                <div>No essays generated yet.</div>
                <div style={{ fontSize: "12px", marginTop: "6px" }}>
                  Go to <span onClick={() => setActiveTab("scholarships")} style={{ color: "#7c6af7", cursor: "pointer" }}>Scholarships</span> and click Generate.
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {reviewList.map(s => (
                  <div key={s.id} style={{ background: "#111119", border: `1px solid ${approvedEssays[s.id] ? "#4ade8030" : "#1a1a28"}`, borderRadius: "12px", overflow: "hidden" }}>
                    <div style={{ padding: "14px 22px", borderBottom: "1px solid #1a1a28", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0d0d18" }}>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: "600", color: "#f0ebe0" }}>{s.name}</div>
                        <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>{s.amount} · Due {formatDeadline(s.deadline)}</div>
                      </div>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        {essays[s.id] && (
                          <div style={{ fontSize: "11px", color: wordCount(essays[s.id]) > s.wordLimit ? "#f87171" : "#4ade80" }}>
                            {wordCount(essays[s.id])} / {s.wordLimit} words
                          </div>
                        )}
                        {approvedEssays[s.id] && <div style={{ fontSize: "11px", color: "#4ade80", background: "#4ade8020", padding: "3px 10px", borderRadius: "20px" }}>✓ Approved</div>}
                      </div>
                    </div>
                    <div style={{ padding: "12px 22px", borderBottom: "1px solid #1a1a28", background: "#0e0e1a" }}>
                      <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "5px" }}>Prompt</div>
                      <div style={{ fontSize: "13px", color: "#777", fontStyle: "italic", lineHeight: "1.6" }}>{s.prompt}</div>
                    </div>
                    <div style={{ padding: "18px 22px" }}>
                      {generating === s.id && !essays[s.id] ? (
                        <div style={{ color: "#555", fontStyle: "italic", fontSize: "14px", textAlign: "center", padding: "30px" }}>
                          <div style={{ marginBottom: "10px", fontSize: "24px" }}>✨</div>
                          Drafting your essay…
                        </div>
                      ) : editingEssay === s.id ? (
                        <textarea value={essays[s.id]} onChange={e => setEssays(prev => ({ ...prev, [s.id]: e.target.value }))} style={{ ...inputStyle, minHeight: "220px", resize: "vertical", lineHeight: "1.8" }} />
                      ) : (
                        <div style={{ fontSize: "14px", lineHeight: "1.9", color: "#c8c4b9", whiteSpace: "pre-wrap" }}>{essays[s.id]}</div>
                      )}
                    </div>
                    {essays[s.id] && (
                      <div style={{ padding: "12px 22px", borderTop: "1px solid #1a1a28", display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                        <button onClick={() => generateEssay(s)} style={ghostBtn}>↺ Regenerate</button>
                        <button onClick={() => setEditingEssay(editingEssay === s.id ? null : s.id)} style={ghostBtn}>
                          {editingEssay === s.id ? "Done" : "✎ Edit"}
                        </button>
                        <button onClick={() => approveEssay(s.id)} style={{
                          padding: "8px 18px", borderRadius: "6px", border: "none",
                          background: approvedEssays[s.id] ? "#1a2a1a" : "#4ade80",
                          color: approvedEssays[s.id] ? "#4ade80" : "#0a1a0a",
                          fontSize: "12px", fontWeight: "700", cursor: "pointer"
                        }}>
                          {approvedEssays[s.id] ? "✓ Approved" : "Approve →"}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <div>
            <div style={{ marginBottom: "22px" }}>
              <div style={{ fontSize: "20px", fontWeight: "600", color: "#f0ebe0" }}>Student Profile</div>
              <div style={{ fontSize: "13px", color: "#555", marginTop: "3px" }}>The source of truth for every essay. More detail = better output. Click any field to edit.</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                ["name", "Full Name", false],
                ["school", "School", false],
                ["major", "Major", false],
                ["gpa", "GPA", false],
                ["gradYear", "Graduation Year", false],
                ["state", "State", false],
                ["activities", "Activities & Clubs", true],
                ["awards", "Awards & Honors", true],
                ["workExperience", "Work Experience", true],
              ].map(([key, label, multiline]) => (
                <div key={key} style={{ background: "#111119", border: "1px solid #1a1a28", borderRadius: "10px", padding: "14px 18px" }}>
                  <label style={labelStyle}>{label}</label>
                  {profileField === key ? (
                    multiline ? (
                      <textarea value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))} onBlur={() => setProfileField(null)} autoFocus style={{ ...inputStyle, minHeight: "70px", resize: "vertical" }} />
                    ) : (
                      <input value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))} onBlur={() => setProfileField(null)} autoFocus style={inputStyle} />
                    )
                  ) : (
                    <div onClick={() => setProfileField(key)} style={{ fontSize: "14px", color: "#c8c4b9", cursor: "text", lineHeight: "1.6" }}>
                      {profile[key] || <span style={{ color: "#333" }}>Click to add…</span>}
                    </div>
                  )}
                </div>
              ))}
              <div style={{ marginTop: "4px", background: "#111119", border: "1px solid #1a1a28", borderRadius: "10px", padding: "14px 18px" }}>
                <div style={{ fontSize: "12px", color: "#555", marginBottom: "12px", fontWeight: "600" }}>Base Essays — used as voice & fact reference</div>
                {[["personal", "Personal Statement"], ["challenge", "Challenge Story"], ["leadership", "Leadership Story"]].map(([key, label]) => (
                  <div key={key} style={{ marginBottom: "14px" }}>
                    <label style={labelStyle}>{label}</label>
                    {profileField === `base_${key}` ? (
                      <textarea value={profile.baseEssays[key]} onChange={e => setProfile(p => ({ ...p, baseEssays: { ...p.baseEssays, [key]: e.target.value } }))} onBlur={() => setProfileField(null)} autoFocus style={{ ...inputStyle, minHeight: "90px", resize: "vertical" }} />
                    ) : (
                      <div onClick={() => setProfileField(`base_${key}`)} style={{ fontSize: "13px", color: "#888", cursor: "text", lineHeight: "1.7", fontStyle: "italic" }}>
                        {profile.baseEssays[key] || <span style={{ color: "#333" }}>Click to add…</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "approved" && (
          <div>
            <div style={{ marginBottom: "22px" }}>
              <div style={{ fontSize: "20px", fontWeight: "600", color: "#f0ebe0" }}>Approved Queue</div>
              <div style={{ fontSize: "13px", color: "#555", marginTop: "3px" }}>
                {Object.keys(approvedEssays).length} essay{Object.keys(approvedEssays).length !== 1 ? "s" : ""} ready · Copy and paste into each portal
              </div>
            </div>
            {Object.keys(approvedEssays).length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#444", border: "1px dashed #222", borderRadius: "12px" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>📬</div>
                <div>No approved essays yet.</div>
                <div style={{ fontSize: "12px", marginTop: "6px" }}>
                  Review and approve in the <span onClick={() => setActiveTab("review")} style={{ color: "#7c6af7", cursor: "pointer" }}>Review tab</span>.
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {scholarships.filter(s => approvedEssays[s.id]).map(s => (
                  <div key={s.id} style={{ background: "#111119", border: "1px solid #4ade8025", borderRadius: "12px", overflow: "hidden" }}>
                    <div style={{ padding: "14px 22px", borderBottom: "1px solid #1a1a28", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: "600", color: "#f0ebe0" }}>{s.name}</div>
                        <div style={{ fontSize: "11px", color: "#555" }}>{s.amount} · Due {formatDeadline(s.deadline)}</div>
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        {s.url && <a href={s.url} target="_blank" rel="noreferrer" style={{ padding: "7px 13px", borderRadius: "6px", border: "1px solid #2a2a40", color: "#888", fontSize: "12px", textDecoration: "none" }}>Open Portal ↗</a>}
                        <button onClick={() => copyEssay(s.id, approvedEssays[s.id])} style={{ ...ghostBtn, color: copiedId === s.id ? "#4ade80" : "#7c6af7" }}>
                          {copiedId === s.id ? "✓ Copied!" : "Copy Essay"}
                        </button>
                      </div>
                    </div>
                    <div style={{ padding: "18px 22px", fontSize: "13px", lineHeight: "1.9", color: "#999", whiteSpace: "pre-wrap" }}>
                      {approvedEssays[s.id]}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const ghostBtn = {
  padding: "8px 14px", borderRadius: "6px", border: "1px solid #2a2a40",
  background: "transparent", color: "#888", fontSize: "12px", cursor: "pointer"
};