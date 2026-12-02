import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a formatted PDF ATS Analysis Report.
 */
export function downloadATSReportPDF({ report, fileName, improvements, acceptedMap = {} }) {
  if (!report) return;

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed = 30) => {
    if (y + needed > pageHeight - 44) {
      doc.addPage();
      y = 48;
    }
  };

  const addSectionTitle = (title) => {
    ensureSpace(34);
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(234, 88, 12);
    doc.text(title, margin, y);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addWrappedText = (text, { bold = false, size = 10, color = [30, 41, 59], indent = 0 } = {}) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(text || ''), maxWidth - indent);
    for (const line of lines) {
      ensureSpace(16);
      doc.text(line, margin + indent, y);
      y += 14;
    }
  };

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 86, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('CareerCraft AI — ATS Resume Analysis Report', margin, 36);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(`Target Role: ${report.jobRole || 'N/A'}  |  File: ${fileName || 'Uploaded Resume'}`, margin, 56);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, 72);

  y = 112;

  // Overall Score Summary
  doc.setFillColor(255, 247, 237);
  doc.setDrawColor(255, 107, 0);
  doc.roundedRect(margin, y - 14, maxWidth, 58, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(194, 65, 12);
  doc.text(`Estimated ATS Compatibility Score: ${report.overallScore} / 100`, margin + 14, y + 6);

  const kwItem = (report.breakdown || []).find((b) => b.key === 'keywords');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text(`Keyword Match Rate: ${kwItem ? kwItem.scorePct : 0}%  |  Resume Word Count: ${report.wordCount || 0} words`, margin + 14, y + 26);
  y += 56;

  addWrappedText(`Disclaimer: ${report.scoreDisclaimer}`, { size: 8.5, color: [100, 116, 139] });

  // Score Breakdown
  addSectionTitle('Weighted Score Breakdown');
  for (const item of report.breakdown || []) {
    addWrappedText(
      `• ${item.label} (${item.weight}% weight): ${item.scorePct}% match (${item.weightedPoints} / ${item.weight} pts)`,
      { size: 10 }
    );
  }

  // Keywords
  addSectionTitle('Keyword Analysis');
  addWrappedText(
    `Matched Keywords (${(report.matchedKeywords || []).length}): ${report.matchedKeywords?.length ? report.matchedKeywords.join(', ') : 'None detected'}`,
    { size: 9.5, color: [22, 101, 52] }
  );
  y += 4;
  addWrappedText(
    `Missing Keywords (${(report.missingKeywords || []).length}): ${report.missingKeywords?.length ? report.missingKeywords.join(', ') : 'None'}`,
    { size: 9.5, color: [185, 28, 28] }
  );

  // Technical & Soft Skills
  addSectionTitle('Skills Compatibility');
  addWrappedText(
    `Matched Technical Skills: ${report.matchedTechnicalSkills?.length ? report.matchedTechnicalSkills.join(', ') : 'None detected'}`,
    { size: 9.5, color: [22, 101, 52] }
  );
  addWrappedText(
    `Missing Technical Skills: ${report.missingTechnicalSkills?.length ? report.missingTechnicalSkills.join(', ') : 'None'}`,
    { size: 9.5, color: [185, 28, 28] }
  );
  if (report.missingSoftSkills?.length) {
    addWrappedText(`Missing Soft Skills: ${report.missingSoftSkills.join(', ')}`, { size: 9.5, color: [180, 83, 9] });
  }

  // Education & Experience
  addSectionTitle('Education, Experience & Formatting');
  addWrappedText(`Education Compatibility (${report.educationCompatibility?.scorePct ?? 0}%): ${report.educationCompatibility?.detail || ''}`, { size: 9.5 });
  addWrappedText(`Experience & Projects (${report.experienceCompatibility?.scorePct ?? 0}%): ${report.experienceCompatibility?.detail || ''}`, { size: 9.5 });
  if (report.formattingIssues?.length) {
    for (const issue of report.formattingIssues) {
      addWrappedText(`• Formatting Warning: ${issue}`, { size: 9.5, color: [180, 83, 9], indent: 8 });
    }
  } else {
    addWrappedText('• Formatting & Readability: No major structural issues detected.', { size: 9.5, color: [22, 101, 52] });
  }

  // Improvement Suggestions
  addSectionTitle('Improvement Suggestions');
  for (const sug of report.suggestions || []) {
    addWrappedText(`• ${sug}`, { size: 9.5, indent: 6 });
  }

  // Accepted AI Improvements
  const acceptedBullets = (improvements?.bulletImprovements || []).filter((_, i) => acceptedMap[`bullet-${i}`]);
  const acceptedSummary = acceptedMap['summary'] ? improvements?.summarySuggestion?.improved : null;
  if (acceptedSummary || acceptedBullets.length > 0) {
    addSectionTitle('Accepted AI Resume Improvements');
    if (acceptedSummary) {
      addWrappedText('Accepted Summary Rewrite:', { bold: true, size: 10 });
      addWrappedText(acceptedSummary, { size: 9.5, indent: 8 });
    }
    for (const b of acceptedBullets) {
      addWrappedText(`• Original: ${b.original}`, { size: 9, color: [100, 116, 139], indent: 6 });
      addWrappedText(`  Improved: ${b.improved}`, { size: 9.5, color: [22, 101, 52], indent: 6 });
    }
  }

  const safeRole = (report.jobRole || 'resume').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  doc.save(`ATS-Report-${safeRole || 'analysis'}.pdf`);
}
