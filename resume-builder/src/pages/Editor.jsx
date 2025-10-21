import { useState, useRef } from "react";
import Modal from "../components/ui/Modal.jsx";
import Button from "../components/ui/Button.jsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Editor() {
  const [openTemplate, setOpenTemplate] = useState(false);
  const [selectedSection, setSelectedSection] = useState("Header");
  const [selectedTemplate, setSelectedTemplate] = useState(1);

  const [resumeData, setResumeData] = useState({
    name: "",
    summary: "",
    experience: [{ company: "", role: "", duration: "", description: "" }],
    education: [{ degree: "", institution: "", year: "" }],
    skills: [],
    projects: [{ title: "", description: "", link: "" }],
  });

  const pdfRef = useRef();

  // Update data
  const handleChange = (section, index, field, value) => {
    const updated = { ...resumeData };
    if (Array.isArray(updated[section])) {
      updated[section][index][field] = value;
    } else {
      updated[section] = value;
    }
    setResumeData(updated);
  };

  const handleAddItem = (section) => {
    const updated = { ...resumeData };
    if (section === "experience") {
      updated.experience.push({ company: "", role: "", duration: "", description: "" });
    } else if (section === "education") {
      updated.education.push({ degree: "", institution: "", year: "" });
    } else if (section === "projects") {
      updated.projects.push({ title: "", description: "", link: "" });
    }
    setResumeData(updated);
  };

  // ✅ Generate and download PDF
  const handleDownloadPDF = async () => {
    const element = pdfRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${resumeData.name || "My_Resume"}.pdf`);
  };

  // ---------- TEMPLATE STYLES ----------
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 1:
        return (
          <div
            style={{
              fontFamily: "Poppins, sans-serif",
              color: "#333",
              lineHeight: 1.5,
              padding: "20px",
            }}
          >
            <h1 style={{ color: "#2E86DE", borderBottom: "2px solid #2E86DE" }}>
              {resumeData.name}
            </h1>
            <p>{resumeData.summary}</p>
            <h2>Experience</h2>
            {resumeData.experience.map((exp, i) => (
              <div key={i}>
                <strong>{exp.role}</strong> at {exp.company} ({exp.duration})
                <p>{exp.description}</p>
              </div>
            ))}
            <h2>Education</h2>
            {resumeData.education.map((edu, i) => (
              <p key={i}>
                <strong>{edu.degree}</strong> — {edu.institution} ({edu.year})
              </p>
            ))}
            <h2>Projects</h2>
            {resumeData.projects.map((p, i) => (
              <div key={i}>
                <strong>{p.title}</strong> — {p.description}
                {p.link && (
                  <div>
                    <a href={p.link} target="_blank" rel="noreferrer">
                      {p.link}
                    </a>
                  </div>
                )}
              </div>
            ))}
            <h2>Skills</h2>
            <p>{resumeData.skills.join(", ")}</p>
          </div>
        );

      case 2:
        return (
          <div
            style={{
              fontFamily: "Georgia, serif",
              color: "#1a1a1a",
              backgroundColor: "#f7f5f0",
              padding: "20px",
            }}
          >
            <h1 style={{ textAlign: "center", color: "#9C27B0" }}>
              {resumeData.name}
            </h1>
            <p style={{ textAlign: "center" }}>{resumeData.summary}</p>
            <hr />
            <h3>Professional Experience</h3>
            {resumeData.experience.map((exp, i) => (
              <div key={i}>
                <b>{exp.role}</b>, {exp.company} — {exp.duration}
                <p>{exp.description}</p>
              </div>
            ))}
            <h3>Education</h3>
            {resumeData.education.map((edu, i) => (
              <p key={i}>
                <b>{edu.degree}</b>, {edu.institution} ({edu.year})
              </p>
            ))}
            <h3>Projects</h3>
            {resumeData.projects.map((p, i) => (
              <div key={i}>
                <b>{p.title}</b> — {p.description}
                {p.link && (
                  <div>
                    <a href={p.link} target="_blank" rel="noreferrer">
                      {p.link}
                    </a>
                  </div>
                )}
              </div>
            ))}
            <h3>Skills</h3>
            <p>{resumeData.skills.join(", ")}</p>
          </div>
        );

      case 3:
        return (
          <div
            style={{
              fontFamily: "Helvetica, sans-serif",
              backgroundColor: "#fff",
              color: "#333",
              padding: "20px",
              borderLeft: "6px solid #00BCD4",
            }}
          >
            <h1 style={{ color: "#00BCD4" }}>{resumeData.name}</h1>
            <p>{resumeData.summary}</p>
            <div style={{ display: "flex", gap: "20px" }}>
              <div style={{ flex: 1 }}>
                <h3>Experience</h3>
                {resumeData.experience.map((exp, i) => (
                  <div key={i}>
                    <strong>{exp.role}</strong> — {exp.company}
                    <p>{exp.description}</p>
                  </div>
                ))}
              </div>
              <div style={{ flex: 1 }}>
                <h3>Education</h3>
                {resumeData.education.map((edu, i) => (
                  <p key={i}>
                    <strong>{edu.degree}</strong> — {edu.institution} ({edu.year})
                  </p>
                ))}
                <h3>Projects</h3>
                {resumeData.projects.map((p, i) => (
                  <div key={i}>
                    <strong>{p.title}</strong> — {p.description}
                  </div>
                ))}
                <h3>Skills</h3>
                <p>{resumeData.skills.join(", ")}</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="container" style={{ padding: "16px 0 24px" }}>
      <div
        className="surface"
        style={{ display: "grid", gridTemplateColumns: "280px 1fr 320px" }}
      >
        {/* LEFT SIDE */}
        <aside style={{ padding: 16, borderRight: "1px solid var(--border)" }}>
          <div className="stack-16">
            <Button variant="primary" onClick={() => setOpenTemplate(true)}>
              Templates
            </Button>
            <div className="stack-12">
              <strong>Sections</strong>
              {["Header", "Summary", "Experience", "Education", "Skills", "Projects"].map(
                (s, i) => (
                  <button
                    key={i}
                    className="btn"
                    onClick={() => setSelectedSection(s)}
                    style={{
                      width: "100%",
                      justifyContent: "flex-start",
                      background:
                        selectedSection === s ? "var(--brand-100)" : "transparent",
                    }}
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>
        </aside>

        {/* MIDDLE FORM SECTION */}
        <div style={{ padding: 16 }}>
          <div className="card" style={{ padding: 16 }}>
            {selectedSection === "Header" && (
              <input
                className="input"
                placeholder="Full Name"
                value={resumeData.name}
                onChange={(e) => handleChange("name", null, null, e.target.value)}
              />
            )}

            {selectedSection === "Summary" && (
              <textarea
                className="input"
                placeholder="Professional Summary"
                value={resumeData.summary}
                onChange={(e) => handleChange("summary", null, null, e.target.value)}
                style={{ height: 100 }}
              />
            )}

            {selectedSection === "Experience" &&
              resumeData.experience.map((exp, i) => (
                <div key={i} className="card" style={{ padding: 12 }}>
                  <input
                    className="input"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) =>
                      handleChange("experience", i, "company", e.target.value)
                    }
                  />
                  <input
                    className="input"
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) =>
                      handleChange("experience", i, "role", e.target.value)
                    }
                  />
                  <input
                    className="input"
                    placeholder="Duration"
                    value={exp.duration}
                    onChange={(e) =>
                      handleChange("experience", i, "duration", e.target.value)
                    }
                  />
                  <textarea
                    className="input"
                    placeholder="Description"
                    value={exp.description}
                    onChange={(e) =>
                      handleChange("experience", i, "description", e.target.value)
                    }
                  />
                </div>
              ))}

            {selectedSection === "Education" &&
              resumeData.education.map((edu, i) => (
                <div key={i} className="card" style={{ padding: 12 }}>
                  <input
                    className="input"
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) =>
                      handleChange("education", i, "degree", e.target.value)
                    }
                  />
                  <input
                    className="input"
                    placeholder="Institution"
                    value={edu.institution}
                    onChange={(e) =>
                      handleChange("education", i, "institution", e.target.value)
                    }
                  />
                  <input
                    className="input"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) =>
                      handleChange("education", i, "year", e.target.value)
                    }
                  />
                </div>
              ))}

            {selectedSection === "Skills" && (
              <textarea
                className="input"
                placeholder="Enter comma-separated skills (React, Node.js, etc)"
                value={resumeData.skills.join(", ")}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    skills: e.target.value.split(",").map((s) => s.trim()),
                  })
                }
              />
            )}

            {selectedSection === "Projects" &&
              resumeData.projects.map((p, i) => (
                <div key={i} className="card" style={{ padding: 12 }}>
                  <input
                    className="input"
                    placeholder="Project Title"
                    value={p.title}
                    onChange={(e) => handleChange("projects", i, "title", e.target.value)}
                  />
                  <textarea
                    className="input"
                    placeholder="Project Description"
                    value={p.description}
                    onChange={(e) =>
                      handleChange("projects", i, "description", e.target.value)
                    }
                  />
                  <input
                    className="input"
                    placeholder="Project Link"
                    value={p.link}
                    onChange={(e) => handleChange("projects", i, "link", e.target.value)}
                  />
                </div>
              ))}
          </div>
        </div>

        {/* RIGHT SIDE PREVIEW */}
        <aside style={{ padding: 16, borderLeft: "1px solid var(--border)" }}>
          <div className="stack-16">
            <strong>Resume Preview</strong>
            <div ref={pdfRef} className="card" style={{ padding: 20 }}>
              {renderTemplate()}
            </div>

            <Button variant="primary" onClick={handleDownloadPDF}>
              Download PDF
            </Button>
          </div>
        </aside>
      </div>

      {/* TEMPLATE SELECTION MODAL */}
      <TemplateModal
        open={openTemplate}
        onClose={() => setOpenTemplate(false)}
        setTemplate={setSelectedTemplate}
      />
    </section>
  );
}

// ---------------- TEMPLATE MODAL ----------------
function TemplateModal({ open, onClose, setTemplate }) {
  const templates = [
    { id: 1, name: "Modern Clean", color: "#2E86DE" },
    { id: 2, name: "Classic Serif", color: "#9C27B0" },
    { id: 3, name: "Elegant Minimal", color: "#00BCD4" },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Choose a Professional Template"
      actions={<Button onClick={onClose}>Close</Button>}
    >
      <div className="grid grid-3">
        {templates.map((t) => (
          <div
            key={t.id}
            className="card"
            style={{
              padding: 12,
              textAlign: "center",
              borderTop: `4px solid ${t.color}`,
            }}
          >
            <div
              style={{
                height: 120,
                background: `linear-gradient(180deg, ${t.color}, #121622)`,
                borderRadius: 8,
              }}
            />
            <strong>{t.name}</strong>
            <Button
              variant="primary"
              onClick={() => {
                setTemplate(t.id);
                onClose();
              }}
            >
              Use Template
            </Button>
          </div>
        ))}
      </div>
    </Modal>
  );
}
