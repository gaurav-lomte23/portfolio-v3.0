import React, { useContext } from "react";
import "./Project.scss";
import Button from "../../components/button/Button";
import { myProjects } from "../../portfolio"; // ✅ import your hardcoded projects
import StyleContext from "../../contexts/StyleContext";

export default function Projects() {
  const { isDark } = useContext(StyleContext);

  if (myProjects.display) {
    return (
      <div className="main" id="myprojects">
        <h1 className="project-title">{myProjects.title}</h1>
        <p className="subTitle">{myProjects.subtitle}</p>

        <div className="repo-cards-div-main">
          {myProjects.projects.map((proj, i) => (
            <div
              key={i}
              className="project-card"
              style={{
                background: isDark ? "#121212" : "#f9f9f9",
                color: isDark ? "#eaeaea" : "#1a1a1a",
                borderRadius: "12px", // smaller corners
                padding: "16px", // reduced from 24px
                margin: "8px", // reduced from 12px
                flex: "1 1 calc(45% - 16px)", // compact width
                border: isDark ? "1px solid #2a2a2a" : "1px solid #e0e0e0",
                boxShadow: isDark
                  ? "0 3px 8px rgba(0,0,0,0.5)"
                  : "0 3px 8px rgba(0,0,0,0.1)",
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, border 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)"; // less jump
                e.currentTarget.style.border = isDark
                  ? "1px solid #3a3a3a"
                  : "1px solid #c0c0c0";
                e.currentTarget.style.boxShadow = isDark
                  ? "0 8px 20px rgba(0,0,0,0.6)"
                  : "0 8px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.border = isDark
                  ? "1px solid #2a2a2a"
                  : "1px solid #e0e0e0";
                e.currentTarget.style.boxShadow = isDark
                  ? "0 3px 8px rgba(0,0,0,0.5)"
                  : "0 3px 8px rgba(0,0,0,0.1)";
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "8px" }}>
                {proj.projectName}
              </h3>
              <p style={{ fontSize: "14px", lineHeight: "1.4" }}>
                {proj.projectDesc}
              </p>
              {proj.footerLink.map((link, idx) => (
                <Button
                  key={idx}
                  text={link.name}
                  href={link.url}
                  newTab={true}
                  className="project-button"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  } else {
    return null;
  }
}
