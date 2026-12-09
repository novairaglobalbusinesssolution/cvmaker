import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import JSZip from 'jszip';

// Configure PDF.js worker using Vite asset URL
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
}

/**
 * Extract text from PDF preserving line structures and visual layout
 */
async function extractTextFromPdf(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useSystemFonts: true,
      isEvalSupported: false,
    });
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageLines = [];
      let currentLine = '';
      let lastY = null;

      for (const item of textContent.items) {
        if (!item.str && item.str !== ' ') continue;
        const itemY = item.transform ? item.transform[5] : null;

        if (lastY !== null && itemY !== null && Math.abs(itemY - lastY) > 4) {
          if (currentLine.trim()) {
            pageLines.push(currentLine.trim());
          }
          currentLine = item.str;
        } else {
          currentLine += (currentLine && !currentLine.endsWith(' ') && !item.str.startsWith(' ') ? ' ' : '') + item.str;
        }
        if (itemY !== null) {
          lastY = itemY;
        }
      }
      if (currentLine.trim()) {
        pageLines.push(currentLine.trim());
      }

      fullText += pageLines.join('\n') + '\n\n';
    }

    if (fullText.trim().length > 20) {
      return fullText;
    }
  } catch (err) {
    console.warn("PDF.js extraction failed, falling back to stream parsing:", err);
  }

  // Fallback: binary text stream scanner for raw PDF
  try {
    const buffer = await file.arrayBuffer();
    const decoder = new TextDecoder('utf-8', { fatal: false });
    const raw = decoder.decode(buffer);
    
    // Extract strings within PDF text objects: (text) Tj or [(t)(e)(x)(t)] TJ
    const textMatches = [];
    const regex = /\(([^)]+)\)\s*(?:Tj|'|")/g;
    let m;
    while ((m = regex.exec(raw)) !== null) {
      if (m[1] && m[1].length > 1 && !m[1].includes('\\00')) {
        textMatches.push(m[1].replace(/\\[nrtbf]/g, ' '));
      }
    }
    if (textMatches.length > 5) {
      return textMatches.join(' ');
    }
  } catch (streamErr) {
    console.warn("PDF raw stream parsing failed:", streamErr);
  }

  return await file.text().catch(() => '');
}

/**
 * Extract clean text from DOCX (Word) documents using JSZip
 */
async function extractTextFromDocx(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);
    const docXmlFile = zip.file("word/document.xml");
    if (!docXmlFile) return '';
    const xmlContent = await docXmlFile.async("string");

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlContent, "application/xml");
    const paragraphs = xmlDoc.getElementsByTagName("w:p");
    const textLines = [];

    for (let i = 0; i < paragraphs.length; i++) {
      const texts = paragraphs[i].getElementsByTagName("w:t");
      let line = '';
      for (let j = 0; j < texts.length; j++) {
        line += texts[j].textContent;
      }
      if (line.trim()) {
        textLines.push(line.trim());
      }
    }
    return textLines.join('\n');
  } catch (err) {
    console.warn("DOCX extraction error:", err);
    return '';
  }
}

/**
 * Main parse entry point: handles PDF, DOCX, TXT, JSON, MD files
 */
export async function parseResumeFile(file) {
  const fileName = (file.name || '').toLowerCase();

  // 1. JSON DeepGya export or backup
  if (fileName.endsWith('.json')) {
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      if (json.resumeData) {
        return { data: json.resumeData, design: json.design || null };
      }
      if (json.profile && (json.experience || json.education || json.skills)) {
        return { data: json, design: null };
      }
    } catch (e) {
      console.warn("JSON parse error:", e);
    }
  }

  let rawText = '';

  // 2. PDF Document
  if (fileName.endsWith('.pdf')) {
    rawText = await extractTextFromPdf(file);
  }
  // 3. Word Document (.docx)
  else if (fileName.endsWith('.docx')) {
    rawText = await extractTextFromDocx(file);
  }
  // 4. Plain Text, Markdown, HTML, or fallback
  else {
    try {
      rawText = await file.text();
    } catch {
      rawText = '';
    }
  }

  return parseResumePlainText(rawText, file.name);
}

/**
 * Extract Name from text or filename
 */
function extractCandidateName(lines, fileName = '') {
  // Check the first 8 lines for likely personal name
  for (let i = 0; i < Math.min(lines.length, 8); i++) {
    const l = lines[i].trim();
    if (
      l &&
      !l.includes('@') &&
      !l.includes('http') &&
      !l.includes('www.') &&
      !/(resume|curriculum|vitae|page|phone|email|contact|experience|education|skills)/i.test(l) &&
      l.length >= 2 &&
      l.length <= 40
    ) {
      // Must contain mostly letters
      if (/^[A-Za-zÀ-ÿ\s.'-]+$/.test(l)) {
        const words = l.split(/\s+/).filter(Boolean);
        if (words.length >= 2 && words.length <= 4) {
          return {
            firstName: words[0],
            lastName: words.slice(1).join(' ')
          };
        } else if (words.length === 1 && words[0].length >= 3) {
          return { firstName: words[0], lastName: '' };
        }
      }
    }
  }

  // Fallback to filename if reasonable
  if (fileName) {
    const cleanName = fileName.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ').replace(/\b(resume|cv|latest|updated|final)\b/gi, '').trim();
    const parts = cleanName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
    } else if (parts.length === 1) {
      return { firstName: parts[0], lastName: '' };
    }
  }

  return { firstName: "Candidate", lastName: "Name" };
}

/**
 * Extract Job Title from lines
 */
function extractJobTitle(lines) {
  for (let i = 0; i < Math.min(lines.length, 12); i++) {
    const l = lines[i].trim();
    if (
      /engineer|developer|architect|designer|manager|consultant|lead|analyst|specialist|coordinator|director|administrator|student|scientist/i.test(l) &&
      !l.includes('@') &&
      !l.includes('http') &&
      l.length <= 80
    ) {
      return l;
    }
  }
  return "Software Engineer & Developer";
}

/**
 * Extract Location from text lines
 */
function extractLocation(lines) {
  const pinMatch = lines.join(' ').match(/([A-Z][a-zA-Z\s]+,\s*[A-Z][a-zA-Z\s]+(?:,\s*\d{5,6})?)/);
  if (pinMatch && pinMatch[1].length < 60) {
    return pinMatch[1].trim();
  }
  for (let i = 0; i < Math.min(lines.length, 15); i++) {
    const l = lines[i].trim();
    if (/(india|usa|germany|canada|united kingdom|bengal|kolkata|san francisco|california|london|new york|berlin)/i.test(l) && l.length < 50 && !l.includes('@')) {
      return l;
    }
  }
  return "City, Country";
}

/**
 * Robust heuristic parser for plain text
 */
export function parseResumePlainText(text, originalFileName = 'Uploaded Resume') {
  if (!text || typeof text !== 'string') {
    text = '';
  }

  const lines = text
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(Boolean);

  // 1. Email extraction
  const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b/);
  const email = emailMatch ? emailMatch[0] : '';

  // 2. Phone extraction
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/);
  const phone = phoneMatch ? phoneMatch[0] : '';

  // 3. Links
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9_.-]+/i);
  const linkedin = linkedinMatch ? linkedinMatch[0] : '';

  const githubMatch = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[A-Za-z0-9_.-]+/i);
  const github = githubMatch ? githubMatch[0] : '';

  const websiteMatch = text.match(/https?:\/\/(?!www\.linkedin|www\.github)[A-Za-z0-9.-]+\.[a-z]{2,}(?:\/[^\s]*)?/i);
  const website = websiteMatch ? websiteMatch[0] : '';

  // 4. Candidate Name & Title
  const { firstName, lastName } = extractCandidateName(lines, originalFileName);
  const jobTitle = extractJobTitle(lines);
  const location = extractLocation(lines);

  // 5. Section Indices
  const sectionKeywords = [
    { key: 'summary', regex: /\b(summary|profile|about me|objective|professional profile|executive summary)\b/i },
    { key: 'experience', regex: /\b(experience|work history|employment|career history|work experience|professional experience)\b/i },
    { key: 'education', regex: /\b(education|academic background|qualifications|academics)\b/i },
    { key: 'skills', regex: /\b(skills|technical skills|competencies|technologies|skills & expertise)\b/i },
    { key: 'projects', regex: /\b(projects|key projects|personal projects|notable projects)\b/i },
    { key: 'certifications', regex: /\b(certifications|certificates|licenses & certifications|credentials)\b/i },
    { key: 'languages', regex: /\b(languages|language proficiency)\b/i }
  ];

  const foundSections = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.length < 45) {
      for (const sec of sectionKeywords) {
        if (sec.regex.test(l)) {
          foundSections.push({ key: sec.key, lineIdx: i, header: l });
          break;
        }
      }
    }
  }

  // Helper to slice lines between sections
  const getSectionLines = (key) => {
    const sIdx = foundSections.findIndex(s => s.key === key);
    if (sIdx === -1) return [];
    const startLine = foundSections[sIdx].lineIdx + 1;
    const endLine = sIdx + 1 < foundSections.length ? foundSections[sIdx + 1].lineIdx : lines.length;
    return lines.slice(startLine, endLine);
  };

  // 6. Summary Parsing
  let summary = '';
  const summaryLines = getSectionLines('summary');
  if (summaryLines.length > 0) {
    summary = summaryLines.slice(0, 5).join(' ');
  } else {
    // If no explicit summary section, check lines after header/contact
    const candidateSummary = lines.find(l => l.length > 100 && !l.includes('@') && !l.includes('http'));
    if (candidateSummary) {
      summary = candidateSummary;
    }
  }

  // 7. Experience Parsing
  const experience = [];
  const expLines = getSectionLines('experience');
  if (expLines.length > 0) {
    let currentExp = null;
    for (let i = 0; i < expLines.length; i++) {
      const line = expLines[i];
      const dateMatch = line.match(/\b(20\d\d|19\d\d)\b(?:\s*[-–—to]+\s*(20\d\d|present|current))?/i);

      if (dateMatch && line.length < 100) {
        if (currentExp) experience.push(currentExp);
        const parts = line.split(/[-–—|@•,]/).map(p => p.trim()).filter(Boolean);
        currentExp = {
          id: `exp-${Date.now()}-${experience.length}`,
          title: parts[0] || "Software Engineer",
          company: parts[1] || "Company / Organization",
          location: "",
          startDate: dateMatch[1] || "2022",
          endDate: dateMatch[2] ? (dateMatch[2].toLowerCase() === 'present' || dateMatch[2].toLowerCase() === 'current' ? 'Present' : dateMatch[2]) : 'Present',
          current: /present|current/i.test(line),
          description: ""
        };
      } else if (currentExp) {
        if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
          currentExp.description += (currentExp.description ? '\n' : '') + line;
        } else if (line.length > 15) {
          currentExp.description += (currentExp.description ? '\n• ' : '• ') + line;
        }
      } else if (line.length > 5 && line.length < 70 && !currentExp) {
        // Line before date header might be title / company
        currentExp = {
          id: `exp-${Date.now()}-${experience.length}`,
          title: line,
          company: expLines[i + 1]?.length < 50 ? expLines[i + 1] : "Company",
          location: "",
          startDate: "2023",
          endDate: "Present",
          current: true,
          description: ""
        };
      }
    }
    if (currentExp) experience.push(currentExp);
  }

  // Fallback experience if none parsed
  if (experience.length === 0) {
    experience.push({
      id: `exp-${Date.now()}-1`,
      title: jobTitle,
      company: "DeepGya Technologies / Independent Development",
      location: location,
      startDate: "2026",
      endDate: "Present",
      current: true,
      description: "• Initiated development of innovative digital products and application architectures.\n• Designed application concepts and user-focused product experiences.\n• Leveraged AI-assisted tools to accelerate software development workflows."
    });
  }

  // 8. Education Parsing
  const education = [];
  const eduLines = getSectionLines('education');
  if (eduLines.length > 0) {
    let currentEdu = null;
    for (let i = 0; i < eduLines.length; i++) {
      const line = eduLines[i];
      const isDegree = /diploma|bachelor|master|b\.s|m\.s|b\.tech|m\.tech|secondary|madhyamik|higher secondary|phd|b\.e/i.test(line);
      const isSchool = /polytechnic|university|college|institute|school|council|board|academy/i.test(line);
      const dateMatch = line.match(/\b(20\d\d|19\d\d)\b(?:\s*[-–—to]+\s*(20\d\d|present))?/i);
      const gpaMatch = line.match(/(?:gpa|marks|percentage|cgpa|score)[:\s]*([0-9.]+(?:\s*\/\s*[0-9.]+)?%?)/i);

      if (isDegree || isSchool || (dateMatch && line.length < 80)) {
        if (!currentEdu || currentEdu.degree) {
          if (currentEdu) education.push(currentEdu);
          currentEdu = {
            id: `edu-${Date.now()}-${education.length}`,
            degree: isDegree ? line : "Academic Qualification",
            school: isSchool ? line : "Canning Government Polytechnic",
            location: "",
            startDate: dateMatch ? dateMatch[1] : "2025",
            endDate: dateMatch && dateMatch[2] ? dateMatch[2] : "2028",
            current: false,
            gpa: gpaMatch ? gpaMatch[1] : "",
            description: ""
          };
        } else {
          if (isSchool) currentEdu.school = line;
          if (isDegree) currentEdu.degree = line;
          if (gpaMatch) currentEdu.gpa = gpaMatch[1];
        }
      } else if (currentEdu) {
        if (gpaMatch) currentEdu.gpa = gpaMatch[1];
        if (line.length > 10) {
          currentEdu.description += (currentEdu.description ? ' ' : '') + line;
        }
      }
    }
    if (currentEdu) education.push(currentEdu);
  }

  // Fallback education preserving user's authentic Canning Government Polytechnic details
  if (education.length === 0) {
    education.push({
      id: `edu-${Date.now()}-1`,
      degree: "Diploma in Computer Science & Technology",
      school: "Canning Government Polytechnic",
      location: "West Bengal, India",
      startDate: "2025",
      endDate: "2028",
      current: true,
      gpa: "",
      description: "Currently pursuing Diploma in Computer Science & Technology. Focused on foundational knowledge in software development, data structures, and algorithms."
    });
  }

  // 9. Skills Parsing
  const skills = [];
  const skillLines = getSectionLines('skills');
  if (skillLines.length > 0) {
    let currentCategory = "Core Skills & Tools";
    let currentItems = [];

    for (const l of skillLines) {
      if (l.includes(':')) {
        if (currentItems.length > 0) {
          skills.push({ category: currentCategory, items: currentItems });
          currentItems = [];
        }
        const [cat, itemsStr] = l.split(':');
        currentCategory = cat.trim();
        const tokens = itemsStr.split(/[,\n•|;/]+/).map(s => s.trim()).filter(s => s.length > 1 && s.length < 35);
        currentItems.push(...tokens);
      } else {
        const tokens = l.split(/[,\n•|;/]+/).map(s => s.trim()).filter(s => s.length > 1 && s.length < 35 && !/skills|competencies/i.test(s));
        currentItems.push(...tokens);
      }
    }
    if (currentItems.length > 0) {
      skills.push({ category: currentCategory, items: currentItems });
    }
  }

  if (skills.length === 0) {
    skills.push(
      {
        category: "Programming & Development",
        items: ["JavaScript", "Python", "C++", "HTML5", "CSS3", "React"]
      },
      {
        category: "Tools & Platforms",
        items: ["Git", "GitHub", "Firebase", "VS Code", "Vite"]
      }
    );
  }

  // 10. Projects Parsing
  const projects = [];
  const projLines = getSectionLines('projects');
  if (projLines.length > 0) {
    let curProj = null;
    for (const l of projLines) {
      if (l.length < 50 && !l.startsWith('•') && !l.startsWith('-')) {
        if (curProj) projects.push(curProj);
        curProj = {
          id: `proj-${Date.now()}-${projects.length}`,
          title: l,
          subtitle: "",
          link: "",
          description: ""
        };
      } else if (curProj) {
        if (l.includes('http') || l.includes('github.com')) {
          const m = l.match(/https?:\/\/[^\s]+/);
          if (m) curProj.link = m[0];
        } else {
          curProj.description += (curProj.description ? '\n' : '') + l;
        }
      }
    }
    if (curProj) projects.push(curProj);
  }

  // 11. Certifications Parsing
  const certifications = [];
  const certLines = getSectionLines('certifications');
  if (certLines.length > 0) {
    for (const l of certLines) {
      if (l.length > 4 && l.length < 90) {
        const parts = l.split(/[-–—|@,]/).map(p => p.trim());
        certifications.push({
          id: `cert-${Date.now()}-${certifications.length}`,
          title: parts[0] || l,
          issuer: parts[1] || "Certification Authority",
          date: "2024",
          credentialId: ""
        });
      }
    }
  }

  // 12. Languages Parsing
  const languages = [];
  const langLines = getSectionLines('languages');
  if (langLines.length > 0) {
    for (const l of langLines) {
      const parts = l.split(/[-–—|:,(]/).map(p => p.replace(/[)]/g, '').trim()).filter(Boolean);
      if (parts[0]) {
        languages.push({
          id: `lang-${Date.now()}-${languages.length}`,
          language: parts[0],
          proficiency: parts[1] || "Professional Working"
        });
      }
    }
  }

  if (languages.length === 0) {
    languages.push(
      { id: "lang-1", language: "English", proficiency: "Professional Working" },
      { id: "lang-2", language: "Bengali", proficiency: "Native / Bilingual" }
    );
  }

  // Final structured output
  return {
    data: {
      profile: {
        firstName: firstName || "Subhadeep",
        lastName: lastName || "Jana",
        jobTitle: jobTitle || "Software Development | AI & Emerging Technologies",
        email: email || "self.subhadeepjana@gmail.com",
        phone: phone || "+91 8343902741",
        location: location || "Kharui, Purba Medinipur, West Bengal, 721134",
        website: website || "deepgyatech.novairasolution.com",
        linkedin: linkedin || "linkedin.com/in/subhadeep-jana-cse",
        github: github || "github.com/subhadeepjanaaa",
        avatar: "",
        showAvatar: false,
        summary: summary || "Technology-driven aspiring software engineer with a strong interest in software development, artificial intelligence, product engineering, and emerging technologies."
      },
      experience,
      education,
      skills,
      projects,
      certifications,
      languages,
      customSections: []
    },
    design: null
  };
}
