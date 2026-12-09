/**
 * ATS Resume JSON Schema helpers, Sample Data ("Jane Smith"), Empty State,
 * Skills Normalization (Hard vs Soft Skills), and Strict Form Validation.
 */

export const SUMMARY_PLACEHOLDER =
  'Recent Computer Science graduate with strong foundations in web development and problem solving, seeking an entry-level software developer role to contribute to scalable products while building practical expertise.';

export const BULLET_GUIDANCE_HINT =
  'What you did, and a good outcome that relates to the job opportunity.';

/**
 * Fresher Entry-Level Sample ("Jane Smith") matching Section 8 & all ATS rules.
 */
export const janeSmithAtsSample = {
  profile: {
    firstName: 'Jane',
    lastName: 'Smith',
    jobTitle: 'Entry-Level Software Developer',
    email: 'jane.smith@email.com',
    phone: '+1 (555) 234-5678',
    location: 'Austin, TX',
    website: 'https://janesmith.dev',
    linkedin: 'linkedin.com/in/janesmith-dev',
    github: 'github.com/janesmith',
    avatar: '',
    showAvatar: false,
    summary:
      'Recent Computer Science graduate with strong foundations in full-stack web development and algorithmic problem solving, seeking an entry-level software developer role to build scalable, accessible web applications while contributing clean code and measurable product improvements.'
  },
  experience: [
    {
      id: 'exp-jane-1',
      title: 'Software Engineering Intern',
      company: 'Horizon Cloud Systems',
      location: 'Austin, TX',
      startDate: 'May 2025',
      endDate: 'Aug 2025',
      current: false,
      description:
        '• Built a customer analytics dashboard using React, TypeScript, and REST APIs, reducing weekly reporting prep time by 35%.\n• Optimized PostgreSQL queries and added Redis response caching, cutting average API latency from 420ms to 145ms.\n• Authored 40+ unit and integration tests using Jest, raising module test coverage from 58% to 91%.'
    },
    {
      id: 'exp-jane-2',
      title: 'Undergraduate Teaching Assistant – Data Structures',
      company: 'University of Texas at Austin',
      location: 'Austin, TX',
      startDate: 'Sep 2024',
      endDate: 'May 2025',
      current: false,
      description:
        '• Mentored 85+ sophomore computer science students across weekly lab sessions on trees, graphs, and dynamic programming.\n• Created automated Python grading scripts that reduced assignment turnaround time by 50% for a cohort of 180 students.\n• Collaborated with faculty to update 6 programming labs with clearer test harnesses and documentation.'
    }
  ],
  education: [
    {
      id: 'edu-jane-1',
      degree: 'Bachelor of Science',
      specialisation: 'Computer Science',
      school: 'University of Texas at Austin',
      location: 'Austin, TX',
      startDate: '2021',
      endDate: '2025',
      current: false,
      gpa: '3.82 / 4.0',
      description:
        'Relevant Coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Software Engineering. Capstone: Built an accessible campus transit tracker serving 1,200+ daily students.'
    }
  ],
  skills: [
    {
      category: 'Hard Skills',
      items: [
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Node.js',
        'Python',
        'SQL',
        'PostgreSQL',
        'Git',
        'Docker',
        'REST APIs',
        'HTML5',
        'CSS3'
      ]
    },
    {
      category: 'Soft Skills',
      items: [
        'Problem Solving',
        'Cross-Team Collaboration',
        'Technical Communication',
        'Agile Execution',
        'Time Management'
      ]
    }
  ],
  projects: [],
  certifications: [
    {
      id: 'cert-jane-1',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2025',
      credentialId: ''
    },
    {
      id: 'cert-jane-2',
      title: 'Meta Front-End Developer Certificate',
      issuer: 'Coursera / Meta',
      date: '2024',
      credentialId: ''
    }
  ],
  awards: [
    {
      id: 'award-jane-1',
      text: 'Dean’s Honors List for 6 consecutive semesters (2022–2025)'
    },
    {
      id: 'award-jane-2',
      text: '1st Place, UT Annual Hackathon 2024 – Best Accessibility Web Tool'
    }
  ],
  languages: [
    { id: 'lang-jane-1', language: 'English', proficiency: 'Native / Bilingual' }
  ],
  customSections: []
};

/**
 * Clean empty template data ("Clear sample" action).
 */
export const emptyAtsResume = {
  profile: {
    firstName: '',
    lastName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    avatar: '',
    showAvatar: false,
    summary: ''
  },
  experience: [],
  education: [],
  skills: [
    { category: 'Hard Skills', items: [] },
    { category: 'Soft Skills', items: [] }
  ],
  projects: [],
  certifications: [],
  awards: [],
  languages: [],
  customSections: []
};

/**
 * Extract normalized Hard Skills and Soft Skills arrays from any `data.skills` structure.
 */
export function getNormalizedSkillGroups(data = {}) {
  const skills = Array.isArray(data.skills) ? data.skills : [];
  let hardSkills = [];
  let softSkills = [];
  const otherGroups = [];

  for (const grp of skills) {
    const cat = (grp.category || '').toLowerCase();
    const items = Array.isArray(grp.items) ? grp.items.filter(Boolean) : [];
    if (cat.includes('soft') || cat.includes('interpersonal') || cat.includes('leadership') || cat.includes('communication')) {
      softSkills.push(...items);
    } else if (cat.includes('hard') || cat.includes('tech') || cat.includes('tool') || cat.includes('program') || cat.includes('stack') || cat.includes('cloud') || cat.includes('front') || cat.includes('back') || cat.includes('database')) {
      hardSkills.push(...items);
    } else {
      otherGroups.push(grp);
    }
  }

  // If skills didn't explicitly contain "hard"/"soft" names, treat uncategorized groups as hard skills
  if (hardSkills.length === 0 && otherGroups.length > 0) {
    otherGroups.forEach((g) => {
      if (Array.isArray(g.items)) hardSkills.push(...g.items.filter(Boolean));
    });
  } else if (otherGroups.length > 0) {
    otherGroups.forEach((g) => {
      if (Array.isArray(g.items)) hardSkills.push(...g.items.filter(Boolean));
    });
  }

  return {
    hardSkills: [...new Set(hardSkills)],
    softSkills: [...new Set(softSkills)]
  };
}

/**
 * Export clean canonical ATS JSON Schema object (Section 7):
 * { heading, summary, experience[], education[], skills{hard[], soft[]}, certifications[], awards[], settings{font, fontSize, color} }
 */
export function toCanonicalAtsJson(data = {}, design = {}) {
  const profile = data.profile || {};
  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);

  return {
    heading: {
      fullName: `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
      phone: profile.phone || '',
      email: profile.email || '',
      location: profile.location || '',
      linkedin: profile.linkedin || '',
      portfolio: profile.website || '',
      github: profile.github || ''
    },
    summary: profile.summary || '',
    experience: (data.experience || []).map((exp) => ({
      dateRange: `${exp.startDate || ''}${exp.startDate ? ' – ' : ''}${exp.current ? 'Present' : exp.endDate || ''}`.trim(),
      designation: exp.title || '',
      company: exp.company || '',
      location: exp.location || '',
      bullets: (exp.description || '')
        .split('\n')
        .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
        .filter(Boolean)
    })),
    education: (data.education || []).map((edu) => ({
      degree: edu.degree || '',
      specialisation: edu.specialisation || '',
      institution: edu.school || '',
      year: `${edu.startDate || ''}${edu.endDate ? ' – ' + edu.endDate : ''}`.trim(),
      gpa: edu.gpa || '',
      details: edu.description || ''
    })),
    skills: {
      hard: hardSkills,
      soft: softSkills
    },
    certifications: (data.certifications || []).map((c) => ({
      name: c.title || '',
      organization: c.issuer || '',
      year: c.date || ''
    })),
    awards: (data.awards || []).map((a) => (typeof a === 'string' ? a : a.text)).filter(Boolean),
    settings: {
      font: design.atsFont || design.fontFamily || 'Arial',
      fontSize: `${design.atsBodySizePt || 10.5}pt`,
      color: design.atsHeadingColor || design.primaryColor || '#000000'
    }
  };
}

/**
 * Form validation for mandatory ATS fields (Section 7):
 * - Required: Full name, valid email, valid phone, at least one Experience or Education entry
 */
export function validateAtsForm(data = {}) {
  const profile = data.profile || {};
  const errors = {};
  const warnings = [];

  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim();
  if (!fullName) {
    errors.name = 'Full name is required.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!profile.email || !profile.email.trim()) {
    errors.email = 'Professional email is required.';
  } else if (!emailRegex.test(profile.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  const phoneDigits = (profile.phone || '').replace(/\D/g, '');
  if (!profile.phone || !profile.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  const hasExp = Array.isArray(data.experience) && data.experience.length > 0;
  const hasEdu = Array.isArray(data.education) && data.education.length > 0;
  if (!hasExp && !hasEdu) {
    errors.career = 'Add at least one Experience or Education entry.';
  }

  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);
  if (hardSkills.length === 0 && softSkills.length === 0) {
    warnings.push('Missing Skills: Add Hard Skills and Soft Skills to pass ATS keyword screening.');
  }

  if (!profile.summary || profile.summary.trim().length < 50) {
    warnings.push('Summary / Objective is empty or too short (recommended 250–350 characters).');
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings
  };
}
