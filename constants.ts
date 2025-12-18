
import { ModuleData } from './types';

export const STUDY_NOTES: ModuleData[] = [
  {
    id: "01",
    title: "Course Introduction",
    content: `Target Audience: Individuals new to COBIT or COBIT 5 Foundation holders upgrading to 2019.
Course Structure: 10 modules (Intro to Closing). Core topics: Framework Intro, Principles, Governance System, Objectives, Performance, Design, Business Case, Implementation.
Exam Requirements: Online proctored, 75 MCQs, closed-book, 120 minutes, 65% pass score (49/75).`
  },
  {
    id: "02",
    title: "Framework Introduction",
    content: `COBIT: Comprehensive framework for EGIT (Enterprise Governance of I&T). 
Focus: Value delivery from digital transformation and risk mitigation.
Outcomes: Benefits realization, Risk optimization, Resource optimization.
What it is NOT: Not a detailed IT description, not a process organization framework, not a management framework for all technology, no specific IT decisions.
Stakeholders: Internal (Boards, Execs, IT Managers) and External (Regulators, Partners, Vendors).
Architecture: 4 publications (Intro/Methodology, Objectives, Design Guide, Implementation Guide).
Changes: Distinct principles, Components (replacing enablers), Design Factors, Focus Areas, 40 Objectives.`
  },
  {
    id: "03",
    title: "Principles",
    content: `I. Governance System Principles (6):
1. Provide Stakeholder Value: Balance Benefits, Risk, and Resources.
2. Holistic Approach: Interacting components working together.
3. Dynamic Governance System: Adjusting to Design Factor changes.
4. Governance Distinct From Management: Separation of structures/activities.
5. Tailored to Enterprise Needs: Using Design Factors to customize.
6. End-to-End Governance System: Covers all I&T enterprise-wide.

II. Governance Framework Principles (3):
1. Based on a Conceptual Model: Key components and relationships for consistency.
2. Open and Flexible: Adaptable to new content/Focus Areas.
3. Aligned to Major Standards: ISO, NIST, TOGAF.`
  },
  {
    id: "04",
    title: "Governance Systems and Components",
    content: `Objectives: 40 objectives grouped into 5 domains (EDM, APO, BAI, DSS, MEA). Relates to one process + components.
7 Components: Processes; Organizational Structures; Information Flows; People/Skills; Principles/Policies; Culture/Ethics; Services/Infrastructure/Apps.
Focus Areas: Topics like SME, Cybersecurity, Risk, Cloud, Privacy, DevOps.
Design Factors (11): Strategy, Goals, Risk Profile, Compliance, Role of IT, Size, etc.
Goals Cascade: Stakeholder Needs -> Enterprise Goals -> Alignment Goals -> Objectives.`
  },
  {
    id: "05",
    title: "Governance and Management Objectives",
    content: `Core Model: 40 Objectives.
Domains:
- Governance (EDM): Evaluate, Direct, Monitor (Board level).
- Management (APO, BAI, DSS, MEA): Align/Plan, Build/Acquire, Deliver/Service, Monitor/Assess (Executive/Middle Management).
Goals Cascade: Enterprise Goals (Balanced Scorecard: Financial, Customer, Internal, Growth). Alignment Goals map I&T to business.`
  },
  {
    id: "06",
    title: "Performance Management",
    content: `COBIT Performance Management (CPM): Aligns with CMMI 2.0.
Process Performance (Capability Levels): 0 (Incomplete) to 5 (Optimising).
Ratings: Fully (>85%), Largely (50-85%), Partially (15-50%), Not (<15%).
Focus Area Performance (Maturity Levels): Achieved if all required capability levels within area are reached.
Also manages performance of other components (Structures, Information, etc.).`
  },
  {
    id: "07",
    title: "Designing a Tailored Governance System",
    content: `Tailoring: No "one size fits all." Every enterprise is distinct.
Impact of Design Factors: Influences Priority/Capability levels, Component Variations, and Specific Focus Areas.
Workflow:
1. Understand context/strategy.
2. Determine initial scope.
3. Refine scope.
4. Conclude design.`
  },
  {
    id: "08",
    title: "The COBIT Business Case",
    content: `Purpose: Justification for governance improvement based on benefits.
Components: Executive Summary, Background, Challenges/Gap Analysis, Alternatives, Proposed Solution, Cost-Benefit Analysis, Success Factors.`
  },
  {
    id: "09",
    title: "Implementing Enterprise Governance over I&T",
    content: `Implementation Guide: Roadmap for continuous improvement. Focuses on Change Enablement (culture/behavior).
7 Phases:
1. What are the drivers?
2. Where are we now? (Capability assessment)
3. Where do we want to be? (Target/Gap)
4. What needs to be done?
5. How do we get there?
6. Did we get there?
7. How do we keep momentum?
Design Guide aligns with Phases 1-3.`
  },
  {
    id: "10",
    title: "Closing Key (Summary)",
    content: `Key Topics: Definition (Value/Risk/Resource), Product Architecture, External Alignment, 9 Principles, 7 Components, Goals Cascade, 40 Objectives, Performance (Capability vs Maturity), Design Factors (Tailoring), Business Case, 7 Phases of Implementation.`
  }
];
