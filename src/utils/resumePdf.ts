import {PORTFOLIO_DATA} from '../data/portfolio';

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '·') return '|';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean, standards-compliant single-page A4 PDF resume
 * directly in the browser using Helvetica built-in Type1 fonts.
 */
export function buildResumePdfBlob(): Blob {
  const ops: string[] = [];
  let y = 780;
  const left = 54;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    bold = false,
    rgb: [number, number, number] = [0.07, 0.09, 0.16],
  ) => {
    const font = bold ? 'F2' : 'F1';
    ops.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg ${x} ${yPos} Td (${escapePdfText(text)}) Tj ET`,
    );
  };

  const drawRule = (yPos: number) => {
    ops.push(
      `0.192 0.357 1.000 RG 0.8 w ${left} ${yPos} m 541 ${yPos} l S`,
    );
  };

  // Header
  drawText(PORTFOLIO_DATA.personal.name, left, y, 22, true, [0.05, 0.08, 0.2]);
  y -= 20;
  drawText(
    PORTFOLIO_DATA.personal.title,
    left,
    y,
    11,
    true,
    [0.15, 0.39, 0.92],
  );
  y -= 15;
  drawText(
    `${PORTFOLIO_DATA.personal.location}  |  ${PORTFOLIO_DATA.personal.email}`,
    left,
    y,
    9.5,
    false,
    [0.32, 0.38, 0.48],
  );
  y -= 13;
  drawText(
    `GitHub: ${PORTFOLIO_DATA.personal.githubUrl}  |  LinkedIn: linkedin.com/in/parth-nandyalkar-70bb05452`,
    left,
    y,
    8.5,
    false,
    [0.15, 0.39, 0.92],
  );
  y -= 14;
  drawRule(y);
  y -= 18;

  // Profile Summary
  drawText('SUMMARY', left, y, 10.5, true, [0.15, 0.39, 0.92]);
  y -= 15;
  for (const line of wrapText(
    `${PORTFOLIO_DATA.personal.intro} ${PORTFOLIO_DATA.about.paragraphs[0]}`,
    88,
  )) {
    drawText(line, left, y, 10, false);
    y -= 14;
  }
  y -= 10;

  // Education
  drawText('EDUCATION', left, y, 10.5, true, [0.15, 0.39, 0.92]);
  y -= 16;
  for (const edu of PORTFOLIO_DATA.education) {
    drawText(`${edu.level} - ${edu.course}`, left, y, 10.5, true);
    y -= 14;
    drawText(edu.college, left, y, 9.5, false, [0.32, 0.38, 0.48]);
    y -= 16;
  }
  y -= 8;

  // Technical Skills
  drawText('TECHNICAL SKILLS', left, y, 10.5, true, [0.15, 0.39, 0.92]);
  y -= 16;
  for (const category of PORTFOLIO_DATA.skills) {
    const line = `${category.title}: ${category.items.join(', ')}`;
    for (const wrapped of wrapText(line, 88)) {
      drawText(wrapped, left, y, 10, false);
      y -= 14;
    }
  }
  y -= 10;

  // Featured Projects
  drawText('FEATURED PROJECTS', left, y, 10.5, true, [0.15, 0.39, 0.92]);
  y -= 16;
  for (const project of PORTFOLIO_DATA.projects) {
    drawText(
      `${project.title}  (${project.technologies.join(', ')})`,
      left,
      y,
      10.5,
      true,
    );
    y -= 14;
    for (const line of wrapText(project.description, 88)) {
      drawText(line, left + 8, y, 9.5, false, [0.22, 0.27, 0.36]);
      y -= 13;
    }
    if (project.liveUrl) {
      drawText(`Live Demo: ${project.liveUrl}`, left + 8, y, 9, false, [
        0.15,
        0.39,
        0.92,
      ]);
      y -= 13;
    }
    y -= 6;
  }

  // Interests
  y -= 4;
  drawText('INTERESTS', left, y, 10.5, true, [0.15, 0.39, 0.92]);
  y -= 15;
  drawText(PORTFOLIO_DATA.about.interests.join('  |  '), left, y, 10, false);

  const streamContent = ops.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], {type: 'application/pdf'});
}

export function triggerResumeDownload(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Parth_Nandyalkar_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
