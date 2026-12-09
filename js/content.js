/* =====================================================================
   ✏️  EDIT THIS FILE TO UPDATE THE WEBSITE
   ---------------------------------------------------------------------
   Every piece of text on the site comes from here. Change the words
   between the quotes, save, and commit — the site updates itself.
   Dates use the format "YYYY-MM" (e.g. "2024-05"), or "present".
   ===================================================================== */

window.PORTFOLIO = {
  name: "Sharanya Prasad Meruga",
  firstName: "Sharanya",
  initials: "SM",
  role: "Talent Acquisition Lead",
  location: "Hyderabad, Telangana, India",

  // First month of her HR career — "years of experience" is calculated from this.
  careerStart: "2020-04",

  // Profile photo. Put the image in the assets folder with this name.
  // If the file is missing, her initials are shown instead.
  photo: "assets/photo.jpg",

  // Optional résumé download. Add the PDF to assets/ and set e.g. "assets/resume.pdf".
  resume: "",

  contact: {
    email: "",    // e.g. "name@example.com" — leave empty ("") to hide
    phone: "",    // e.g. "+91 90000 00000"  — leave empty ("") to hide
    linkedin: "https://www.linkedin.com/in/sharanya-prasad-meruga-3a1287199/"
  },

  hero: {
    greeting: "Hi, I'm Sharanya",
    // <em> highlights a word in the accent style
    headline: "Scaling tech teams with the <em>right</em> talent.",
    intro:
      "Talent Acquisition Lead specialising in end-to-end IT & tech hiring. " +
      "I partner with hiring managers and leadership to build scalable, " +
      "high-performance teams — from the first sourcing call to a seamless first day.",
    focus: ["Strategic Sourcing", "Recruitment Analytics", "Employer Branding", "Team Leadership"],
    // Two small floating labels on the corners of the profile card
    chips: ["Faster time-to-fill", "Better quality of hire"]
  },

  about: {
    kicker: "Driving talent acquisition excellence",
    paragraphs: [
      "Leading talent acquisition initiatives, I specialise in end-to-end recruitment — from strategic sourcing and candidate engagement to seamless onboarding. My focus is on attracting and securing top talent that aligns with organisational goals and drives business growth, building high-performing, future-ready teams that make a measurable impact.",
      "With deep expertise in stakeholder management, I collaborate with hiring managers and senior leadership to understand workforce needs, define hiring priorities and align talent strategies with business objectives. Leveraging recruitment analytics and data-driven insights, I optimise hiring processes, reduce time-to-fill and enhance the overall quality of hire.",
      "I'm passionate about employer branding, candidate experience and talent pipeline development — making sure every interaction reinforces the organisation's reputation and attracts the best-fit talent. From mentoring recruitment teams to implementing innovative sourcing strategies, I aim to create efficient, scalable, results-driven talent acquisition practices that help organisations grow sustainably."
    ]
  },

  // Numbers strip under the hero. "auto:years" is calculated from careerStart.
  stats: [
    { value: "auto:years", label: "Years in HR & recruitment" },
    { value: "4", label: "Organisations" },
    { value: "MBA", label: "Human Resource Management" },
    { value: "IT & Tech", label: "Hiring specialisation" }
  ],

  // icon options: target, users, briefcase, chart, heart, award, search, layers, shield
  expertise: [
    {
      icon: "layers",
      title: "End-to-end recruitment",
      text: "Full life-cycle hiring — requisition, sourcing, screening, interviews, offer negotiation and onboarding — run as one smooth process."
    },
    {
      icon: "target",
      title: "Strategic sourcing",
      text: "Innovative sourcing strategies and healthy talent pipelines that put best-fit IT & tech talent in front of hiring teams."
    },
    {
      icon: "briefcase",
      title: "Stakeholder partnership",
      text: "Working with hiring managers and senior leadership to understand workforce needs, set hiring priorities and align with business goals."
    },
    {
      icon: "chart",
      title: "Recruitment analytics",
      text: "Data-driven insights to optimise hiring processes, reduce time-to-fill and raise the overall quality of hire."
    },
    {
      icon: "heart",
      title: "Employer branding & candidate experience",
      text: "Making every candidate interaction reinforce the organisation's reputation — so the right people want to join."
    },
    {
      icon: "users",
      title: "Team leadership & HR operations",
      text: "Mentoring recruitment teams, handling employee relations and HR policy compliance, and fostering a positive workplace culture."
    }
  ],

  process: {
    title: "How I hire",
    intro: "A clear, candidate-friendly process that keeps hiring managers informed and great people engaged.",
    steps: [
      { title: "Understand the need", text: "Align with hiring managers and leadership on workforce needs, priorities and the profile that will succeed." },
      { title: "Source strategically", text: "Build targeted pipelines through proactive sourcing, referrals and employer branding." },
      { title: "Screen & engage", text: "Assess skills and culture fit while keeping candidates informed and engaged at every step." },
      { title: "Interview & decide", text: "Coordinate structured interviews and drive timely, well-informed hiring decisions." },
      { title: "Offer & close", text: "Negotiate offers that work for both the candidate and the business." },
      { title: "Onboard", text: "Make day one seamless and set new hires up to succeed from the start." }
    ]
  },

  // Most recent first. end: "present" for the current role.
  experience: [
    {
      company: "Enspirit",
      role: "Talent Acquisition Lead",
      start: "2024-05",
      end: "present",
      location: "Hyderabad, India",
      note: "Sister company of EnterPi Software Solutions",
      points: [
        "Leading talent acquisition initiatives end to end — from strategic sourcing and candidate engagement to seamless onboarding.",
        "Partnering with hiring managers and senior leadership to define hiring priorities and align talent strategy with business objectives.",
        "Using recruitment analytics to optimise hiring processes, reduce time-to-fill and improve quality of hire.",
        "Mentoring the recruitment team and championing employer branding and candidate experience."
      ]
    },
    {
      company: "EnterPi Software Solutions",
      role: "Talent Acquisition Specialist — Team TAG",
      start: "2022-12",
      end: "2025-05",
      location: "Hyderabad, India",
      note: "",
      points: [
        "Oversaw hiring processes and every facet of recruitment: sourcing, screening, interviewing, offer negotiation and new-hire onboarding.",
        "Managed HR operations, employee relations and HR policy compliance for organisational efficiency.",
        "Coordinated with departments, clients and vendors to align recruitment with organisational objectives.",
        "Maintained employee records and organised training programmes, fostering employee development and a positive workplace culture."
      ]
    },
    {
      company: "SVK Global Solutions",
      role: "HR — IT",
      start: "2021-08",
      end: "2022-11",
      location: "Hyderabad, India",
      note: "",
      points: [
        "Part of the team managing the full recruitment life cycle, including onboarding activities.",
        "Oversaw HR operations, ensuring smooth workflow and compliance."
      ]
    },
    {
      company: "KNR IT Solutions, LLC",
      role: "Human Resources Executive",
      start: "2020-04",
      end: "2021-08",
      location: "Hyderabad, India",
      note: "Where my HR career began",
      points: []
    }
  ],

  // Skills marked verified: true show a "LinkedIn Skill Assessment" tick.
  skills: [
    {
      group: "Talent acquisition",
      items: [
        { name: "Talent Acquisition" },
        { name: "Full Life Cycle Recruiting" },
        { name: "IT Recruitment" },
        { name: "Recruiting" },
        { name: "Screening Resumes" },
        { name: "Strategic Sourcing" },
        { name: "Offer Negotiation" },
        { name: "Onboarding" },
        { name: "Applicant Tracking Systems" }
      ]
    },
    {
      group: "Strategy & leadership",
      items: [
        { name: "Stakeholder Management" },
        { name: "Recruitment Analytics" },
        { name: "Employer Branding" },
        { name: "Candidate Experience" },
        { name: "Talent Pipeline Development" },
        { name: "Team Leadership & Mentoring" }
      ]
    },
    {
      group: "People & HR",
      items: [
        { name: "Human Resources (HR)" },
        { name: "HR Management" },
        { name: "Talent Management" },
        { name: "Employee Engagement" },
        { name: "Employee Relations" },
        { name: "HR Policy Compliance" },
        { name: "Coordination" }
      ]
    },
    {
      group: "Communication & tools",
      items: [
        { name: "Communication" },
        { name: "Written Communication" },
        { name: "Microsoft Excel", verified: true },
        { name: "Microsoft Word", verified: true },
        { name: "Microsoft PowerPoint" },
        { name: "HTML", verified: true },
        { name: "Social Media Marketing" },
        { name: "Digital Marketing" }
      ]
    }
  ],

  education: [
    {
      school: "CMR College of Engineering & Technology",
      degree: "MBA, Human Resource Management",
      years: "2019 – 2021"
    },
    {
      school: "Vignan Junior College",
      degree: "Intermediate",
      years: ""
    }
  ],

  certifications: [
    { name: "Recruitment", issuer: "Certification" },
    { name: "Microsoft Excel", issuer: "LinkedIn Skill Assessment — Passed" },
    { name: "Microsoft Word", issuer: "LinkedIn Skill Assessment — Passed" },
    { name: "HTML", issuer: "LinkedIn Skill Assessment — Passed" }
  ],

  closing: {
    title: "Let's build your next great team.",
    text: "Whether you're scaling a tech team, rethinking your hiring process or just want to talk talent strategy — I'd love to connect."
  }
};
