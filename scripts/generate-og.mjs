import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const cards = {
  "qatar-domain-eligibility-before-launch": ["Freelancing field guide", "Confirm Your .qa Domain Before You Print", "Qatar eligibility and a launch URL you already control", "#fbbf24"],
  home: ["Professional technology training", "Professional IT & AI Courses in Pakistan", "Karachi · Live online · Team training", "#34d399"],
  admission: ["Pakish Institute admission", "Apply for Professional IT & AI Courses", "Course counseling · Transparent fees · Academy access", "#5eead4"],
  privacy: ["Trust & transparency", "How Pakish Institute Handles Application Information", "Clear choices for admission and fee-support review", "#a7f3d0"],
  "womens-empowerment": ["Pakish Institute initiative", "Women's Empowerment Through Digital Skills", "Gatherings · Mentorship · Limited fee support", "#86efac"],
  "payment-methods": ["Course fee payment", "Pay Your Pakish.ORG Course Fees", "Bank · JazzCash · PayPal · Payoneer", "#34d399"],
  terms: ["Terms of training", "Pakish Institute Terms of Training", "Offers · Enrollment · Academy access", "#5eead4"],
  "refund-policy": ["Payment & cancellation", "Fees, Cancellation & Remedies", "No change-of-mind refund · Statutory rights preserved", "#34d399"],
  help: ["Help & guides", "Pakish Institute Help Hub", "Apply · Fee confirmation · Academy access", "#5eead4"],
  "help-students": ["Student guide", "How to Apply and Join Academy", "No invite to apply · Pay after confirmation", "#34d399"],
  "help-teachers": ["Teacher guide", "Instructor Access at Pakish Academy", "Assigned courses · Lessons · Escalation", "#86efac"],
  insights: ["Pakish.ORG Insights", "Women in Tech, AI & Freelancing in Pakistan", "Practical guides · Sourced stories · Career roadmaps", "#86efac"],
  "campus-gulshan-e-iqbal": ["Gulshan-e-Iqbal · Main University Road", "IT & AI Courses in Gulshan-e-Iqbal, Karachi", "Professional training at Pakish Institute", "#2dd4bf"],
  "campus-lodhran": ["Future plan · Lodhran", "Planned Lodhran Digital Skills Campus", "Land secured · Planning in progress · Not yet operational", "#84cc16"],
  "sehat-kahani-women-led-healthtech-series-a": ["Women-led technology in Pakistan", "The Sehat Kahani Series A Story", "A sourced Pakish.ORG insight", "#22d3ee"],
  "jehan-ara-nest-io-women-in-pakistani-tech": ["Pakistan's technology ecosystem", "Jehan Ara: Building Pathways into Tech", "A sourced Pakish.ORG insight", "#c4b5fd"],
  "saira-osama-ai-stroke-care-cerebrocure": ["AI for health impact", "Dr. Saira Osama & Cerebrocure", "A sourced Pakish.ORG insight", "#67e8f9"],
  "pakistani-women-wfh-it-freelancing-career-guide": ["Practical career guide", "WFH IT Freelancing for Pakistani Women", "Skills · Portfolio · Clients · Payment safety", "#fbbf24"],
  "generative-ai-skills-roadmap-women-pakistan": ["Generative AI learning roadmap", "From ChatGPT Basics to Real AI Projects", "A practical roadmap for women in Pakistan", "#f0abfc"],
  "domain-infrastructure-and-women-empowerment": ["Portfolio infrastructure", "Domains, Hosting & Credible Remote Work", "Turn coursework into live portfolio proof", "#93c5fd"],
  "how-to-hand-over-a-client-website": ["Freelancing field guide","How to Hand Over a Client Website","Ownership, renewals, DNS and backups","#fbbf24"],
  "from-customer-enquiry-to-invoice": ["Business workflow exercise","From Customer Enquiry to Invoice","Qualification, handoff and payment evidence","#5eead4"],
  "courses-ai-productivity": ["Pakish Institute course", "AI Productivity & Automation", "ChatGPT · Claude · Gemini · Workflow automation", "#34d399"],
  "courses-ai-business": ["Corporate AI training", "AI for Business & Workplace Automation", "Customized packages for teams and companies", "#5eead4"],
  "courses-full-stack-ai-development": ["Full stack development", "Modern Full Stack Web Development with AI", "React · Next.js · APIs · AI coding assistants", "#2dd4bf"],
  "courses-wordpress-woocommerce": ["WordPress professional track", "WordPress & WooCommerce Development", "Business sites · Stores · Client delivery", "#86efac"],
  "courses-cloud-devops": ["Cloud & operations", "Cloud, Servers & DevOps Fundamentals", "Linux · VPS · DNS · SSL · Deployment", "#84cc16"],
  "courses-ai-freelancing": ["Digital career track", "AI-Powered Freelancing Career", "Proposals · Portfolio · AI-assisted delivery", "#a7f3d0"],
  "courses-business-english-professional-communication": ["Professional skills", "Business English & Professional Communication", "Speaking · Writing · Workplace Confidence", "#5eead4"],
};

const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

function wrapTitle(title, maxLength = 32) {
  const words = title.split(" ");
  const lines = [];
  let line = "";

  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function createSvg([eyebrow, title, description, accent]) {
  const lines = wrapTitle(title, title.length > 44 ? 29 : 32);
  const fontSize = lines.length > 2 ? 54 : 64;
  const lineHeight = Math.round(fontSize * 1.04);
  const titleSpans = lines
    .map(
      (line, index) =>
        `<tspan x="84" y="${300 + index * lineHeight}">${escapeXml(line)}</tspan>`
    )
    .join("");
  const descriptionY = 300 + lines.length * lineHeight + 28;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#06110d"/>
          <stop offset="0.55" stop-color="#0b1f17"/>
          <stop offset="1" stop-color="#10281d"/>
        </linearGradient>
        <radialGradient id="glow" cx="82%" cy="15%" r="45%">
          <stop offset="0" stop-color="#10b981" stop-opacity="0.28"/>
          <stop offset="1" stop-color="#10b981" stop-opacity="0"/>
        </radialGradient>
        <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" fill="none" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect width="1200" height="630" fill="url(#glow)"/>
      <rect x="30" y="54" width="1140" height="522" rx="32" fill="url(#grid)" stroke="#a7f3d0" stroke-opacity="0.2"/>
      <rect x="82" y="102" width="52" height="52" rx="13" fill="${accent}"/>
      <text x="108" y="139" text-anchor="middle" fill="#052e1d" font-family="Arial, sans-serif" font-size="28" font-weight="900">P</text>
      <text x="149" y="139" fill="#f8fafc" font-family="Arial, sans-serif" font-size="28" font-weight="800">Pakish.ORG</text>
      <text x="84" y="215" fill="${accent}" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="1.7">${escapeXml(eyebrow.toUpperCase())}</text>
      <text fill="#f8fafc" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="800" letter-spacing="-2">${titleSpans}</text>
      <text x="84" y="${descriptionY}" fill="#b8cfc4" font-family="Arial, sans-serif" font-size="27">${escapeXml(description)}</text>
      <rect x="788" y="471" width="270" height="56" rx="28" fill="none" stroke="${accent}" stroke-width="2"/>
      <text x="923" y="507" text-anchor="middle" fill="${accent}" font-family="Arial, sans-serif" font-size="19" font-weight="700">Learn skills. Build proof.</text>
    </svg>`;
}

const outputDirectory = path.resolve("public", "og");
await fs.mkdir(outputDirectory, { recursive: true });

for (const [key, card] of Object.entries(cards)) {
  const output = path.join(outputDirectory, `${key}.png`);
  await sharp(Buffer.from(createSvg(card)))
    .png({ compressionLevel: 9, palette: true })
    .toFile(output);
  console.log(`generated ${path.relative(process.cwd(), output)}`);
}
