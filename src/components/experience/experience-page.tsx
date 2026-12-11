"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Sidebar } from "@/components/shared/navigation/sidebar";
import { Topbar } from "@/components/shared/navigation/topbar";
import shellStyles from "@/components/shared/styles/shell.module.css";


const eyebrow = {
  label: "EXPERIENCE / 02",
  tag: "CAREER TIMELINE",
};

const title = {
  main: "Where I have",
  accent: "worked & grown.",
};

const professionalExperience = [
  {
    role: "AI & Automation Engineer Intern",
    company: "PT Astra Daihatsu Motor",
    period: "March 2026 — Present",
    location: "North Jakarta, Jakarta · On-site",
    points: [
  "Delivered end-to-end AI and Machine Learning solutions for inventory management, including Part Availability Forecasting, Part Criticality Level Classification, and Part Overstock Prediction. Conducted Exploratory Data Analysis (EDA), data preprocessing, feature engineering, model development, and performance evaluation to deliver reliable predictions aligned with business requirements.",
  "Developed and delivered 20+ end-to-end RPA solutions using Python, with selected implementations integrating Microsoft Power Automate. Managed the development lifecycle, including User Requirement gathering, solution development, testing, User Acceptance Testing (UAT), and Go-Live implementation, achieving approximately 90% reduction in average manual processing hours.",
  "Troubleshot and resolved critical issues in existing RPA solutions, improving execution stability, optimizing processing time, reducing manual intervention, and ensuring reliable automation performance. Also developed web-based monitoring and validation tools to support RPA operations across ADM.",
  "Led 5 RPA workshops within a 3-month internship, delivering hands-on training to ADM employees on Python-based automation for Email, Excel, SAP, and Website processes. Additionally, served as the department's Project Progress PIC, monitoring project man-days, requirements, deliverables, and resource utilization while coordinating progress updates and issue resolution with the BR team."
    ],
    tags: ["Machine Learning", "AI", "Python", "Power Automate", "Project Analysis", "Excel", "BRD" ,"UAT"],
  }
];

const organizationalExperience = [
      {
    role: "Mentor Scholarship Awardee",
    company: "SASC Binus University",
    period: "September 2025 —  January 2026",
    location: "Tangerang, Banten · Hybrid",
    points: [
      "Selected as a Student Mentor after meeting academic eligibility criteria, maintaining a GPA above 3.5 with no course grades below B-.",
      "Awarded a full scholarship covering 16 credits for one semester in recognition of contribution and performance in the mentoring program.",
      "Mentored 3 students from different cohorts across 7 courses, providing academic guidance and personalized support based on their learning needs.",
      "Successfully maintained and improved mentees' academic performance through structured guidance, study strategies, and course-specific assistance across subjects including Artificial Intelligence, Algorithm Design, Program Design, Network Security, Compilation Techniques, Database Technology, and Computer Networks."
    ],
    tags: ["Mentoring", "Time Management"],
  },
  {
    role: "Project Manager of Malam Keakraban 2025",
    company: "Keluarga Mahasiswa Buddhis Dhammavaddhana",
    period: "December 2024 —  March 2025",
    location: "Alam Sutera",
    points: [
      "Successfully organized Malam Keakraban 2025, attracting 150 participants across three KMBD regions: Alam Sutera, Kemanggisan, and Bekasi.",
      "Led 27 committee members and 4 volunteers across multiple divisions throughout the planning and execution phases, ensuring event procedures and deliverables were completed as planned.",
      "Managed event budgeting and negotiated with vendors and stakeholders for event requirements, achieving cost savings and a budget surplus."
    ],
    tags: [],
  },
];

const sections = [
  { number: "01", heading: "Professional Experience", items: professionalExperience },
  { number: "02", heading: "Organizational Experience", items: organizationalExperience },
];

const toastMessages = {
  copied: "Link copied to clipboard",
  copyFailed: "Copy this page URL from your browser",
};

export function ExperiencePage() {
  const router = useRouter();
  const scrollRef = useRef<HTMLElement>(null);
  const [toastMessage, setToastMessage] = useState("");

  function showToast(message: string) {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 2400);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(toastMessages.copied);
    } catch {
      showToast(toastMessages.copyFailed);
    }
  }

  // Blur-to-clear tiap elemen `.exp-reveal` saat masuk area scroll Experience.
  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(".exp-reveal");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { root, rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={shellStyles.appShell}>
      <Sidebar activeHref="/experience" />
      <main className={shellStyles.main}>
        <Topbar onCopyLink={copyLink} />

        <section ref={scrollRef} className="exp-page" aria-labelledby="exp-title">
          <div className="exp-content">
            <p className="exp-eyebrow exp-reveal">{eyebrow.label} <span>{eyebrow.tag}</span></p>
            <h1 id="exp-title" className="exp-reveal">{title.main}<br /><em>{title.accent}</em></h1>

            {sections.map((section) => (
              <section className="exp-section" key={section.heading} aria-label={section.heading}>
                <div className="exp-section-label exp-reveal">
                  <span>{section.number}</span>
                  <h2>{section.heading}</h2>
                </div>

                <ol className="exp-timeline">
                  {section.items.map((item, index) => (
                    <li className="exp-item exp-reveal" key={`${item.company}-${index}`}>
                      <span className="exp-marker" aria-hidden="true" />
                      <div className="exp-card">
                        <div className="exp-card-head">
                          <h3 className="exp-role">{item.role}</h3>
                          <span className="exp-period">{item.period}</span>
                        </div>
                        <p className="exp-meta">
                          <strong>{item.company}</strong>
                          {item.location ? <span> · {item.location}</span> : null}
                        </p>
                        <ul className="exp-points">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        {item.tags?.length ? (
                          <ul className="exp-tags" aria-label="Tools and skills">
                            {item.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </section>
      </main>

      <output className={`${shellStyles.toast} ${toastMessage ? shellStyles.toastVisible : ""}`} aria-live="polite">
        {toastMessage}
      </output>
    </div>
  );
}
