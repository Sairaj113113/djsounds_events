"use client";

import { jsPDF } from "jspdf";
import { useIdeas } from "@/context/IdeasContext";

export default function IdeasActions() {
  const { ideas } = useIdeas();
  console.log(ideas[0]);

  const generatePDF = async () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const PW = 210; // page width mm
    const PH = 297; // page height mm
    const GOLD = "#D4AF37";
    const IVORY = "#FAF7F2";
    const BLACK = "#1A1A1A";
    const GRAY = "#6B6B6B";

    // ── Helper: load any URL → base64 dataURL ──────────────────────────────
    const toBase64 = (url: string): Promise<string> =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext("2d")!;
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/jpeg", 0.85));
        };
        img.onerror = () => reject(new Error(`Failed to load: ${url}`));
        img.src = url;
      });

    // ── Helper: fill page background ──────────────────────────────────────
    const fillBackground = () => {
      doc.setFillColor(250, 247, 242); // #FAF7F2
      doc.rect(0, 0, PW, PH, "F");
    };

    // ── Helper: draw gold horizontal rule ─────────────────────────────────
    const goldRule = (y: number, x1 = 20, x2 = PW - 20, thickness = 0.4) => {
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(thickness);
      doc.line(x1, y, x2, y);
    };

    // ── Helper: draw gold rectangle border ────────────────────────────────
    const goldBorder = (x: number, y: number, w: number, h: number, lw = 0.5) => {
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(lw);
      doc.rect(x, y, w, h, "S");
    };

    // ── Helper: wrap text and return lines ────────────────────────────────
    const wrapText = (text: string, maxWidth: number, fontSize: number): string[] => {
      doc.setFontSize(fontSize);
      return doc.splitTextToSize(text, maxWidth);
    };

    // ══════════════════════════════════════════════════════════════════════
    // PAGE 1 — COVER
    // ══════════════════════════════════════════════════════════════════════
    fillBackground();

    // Outer gold border
    goldBorder(8, 8, PW - 16, PH - 16, 0.8);
    goldBorder(11, 11, PW - 22, PH - 22, 0.3);

    // Logo
    try {
      const logoBase64 = await toBase64("/logo.png");
      // Centre logo: 40mm wide
      const logoW = 40;
      const logoH = 40;
      const logoX = (PW - logoW) / 2;
      doc.addImage(logoBase64, "PNG", logoX, 28, logoW, logoH);
    } catch {
      // fallback: circle placeholder
      doc.setFillColor(212, 175, 55);
      doc.circle(PW / 2, 48, 18, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text("LOGO", PW / 2, 50, { align: "center" });
    }

    // Gold rule under logo
    goldRule(76, 55, PW - 55, 0.6);

    // Company name
    doc.setTextColor(212, 175, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("KALYAN DJ SOUNDS & EVENTS", PW / 2, 88, { align: "center" });

    // Subtitle
    doc.setTextColor(26, 26, 26);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.text("Premium Decoration Shortlist", PW / 2, 100, { align: "center" });

    // Gold divider
    goldRule(108, 40, PW - 40, 0.5);

    // Prepared for
    doc.setTextColor(107, 107, 107);
    doc.setFontSize(10);
    doc.text("PREPARED FOR", PW / 2, 118, { align: "center" });

    doc.setTextColor(26, 26, 26);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Valued Customer", PW / 2, 127, { align: "center" });

    // Date
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(107, 107, 107);
    const dateStr = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    doc.text(dateStr, PW / 2, 136, { align: "center" });

    // Gold rule
    goldRule(144, 40, PW - 40, 0.5);

    // Total count badge
    doc.setFillColor(212, 175, 55);
    doc.roundedRect(PW / 2 - 38, 150, 76, 18, 4, 4, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(
      `${ideas.length} Decoration${ideas.length !== 1 ? "s" : ""} Selected`,
      PW / 2,
      161,
      { align: "center" }
    );

    // Bottom tagline
    goldRule(PH - 42, 40, PW - 40, 0.5);
    doc.setTextColor(212, 175, 55);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    doc.text(
      "\u201CCreating Unforgettable Celebrations\u201D",
      PW / 2,
      PH - 30,
      { align: "center" }
    );
    goldRule(PH - 24, 40, PW - 40, 0.5);

    // ══════════════════════════════════════════════════════════════════════
    // INTERIOR PAGES — 2 decorations per page
    // ══════════════════════════════════════════════════════════════════════
    const CARD_H = 72; // height each card occupies
    const CARD_X = 18;
    const CARD_W = PW - 36;
    const IMG_W = 60;
    const IMG_H = 50;
    const TEXT_X = CARD_X + IMG_W + 10;
    const TEXT_W = CARD_W - IMG_W - 14;

  for (let i = 0; i < ideas.length; i += 3) {
      doc.addPage();
      fillBackground();
      goldBorder(8, 8, PW - 16, PH - 16, 0.8);
      goldBorder(11, 11, PW - 22, PH - 22, 0.3);

      // Page header
      doc.setTextColor(212, 175, 55);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text("KALYAN DJ SOUNDS & EVENTS", PW / 2, 20, { align: "center" });
      goldRule(24, 18, PW - 18, 0.4);

      const pageDecorations = ideas.slice(i, i + 3);

      for (let j = 0; j < pageDecorations.length; j++) {
        const idea = pageDecorations[j];
       const cardY = 30 + j * (CARD_H + 8);

        // Card background
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(CARD_X, cardY, CARD_W, CARD_H, 4, 4, "F");
        goldBorder(CARD_X, cardY, CARD_W, CARD_H, 0.5);

        // Image
        try {
          const imgBase64 = await toBase64(idea.image);
          doc.addImage(
            imgBase64,
            "JPEG",
            CARD_X + 5,
            cardY + 5,
            IMG_W,
            IMG_H
          );
          goldBorder(CARD_X + 5, cardY + 5, IMG_W, IMG_H, 0.3);
        } catch {
          doc.setFillColor(240, 235, 220);
          doc.rect(CARD_X + 5, cardY + 5, IMG_W, IMG_H, "F");
          doc.setTextColor(212, 175, 55);
          doc.setFontSize(8);
          doc.text("Image", CARD_X + 5 + IMG_W / 2, cardY + 5 + IMG_H / 2, {
            align: "center",
          });
        }

        // Gold left accent bar
        doc.setFillColor(212, 175, 55);
        doc.rect(TEXT_X - 4, cardY + 10, 1.5, 40, "F");

        // Decoration ID
        doc.setTextColor(212, 175, 55);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text(idea.id.toUpperCase(), TEXT_X, cardY + 16);

        // Title
        doc.setTextColor(26, 26, 26);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        const titleLines = wrapText(idea.title, TEXT_W, 13);
        doc.text(titleLines, TEXT_X, cardY + 25);

        // Category badge
        const catY = cardY + 25 + titleLines.length * 6;
        doc.setFillColor(255, 247, 224);
        doc.roundedRect(TEXT_X, catY, 40, 7, 2, 2, "F");
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.3);
        doc.roundedRect(TEXT_X, catY, 40, 7, 2, 2, "S");
        doc.setTextColor(180, 140, 20);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.text(idea.category.toUpperCase(), TEXT_X + 20, catY + 5, {
          align: "center",
        });

        // Description
        doc.setTextColor(107, 107, 107);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        const descLines = wrapText(idea.description, TEXT_W, 8.5).slice(0, 5);
        doc.text(descLines, TEXT_X, catY + 14);

        // Bottom rule inside card
        goldRule(cardY + CARD_H - 6, CARD_X + 5, CARD_X + CARD_W - 5, 0.3);
      }

      // Page footer
      goldRule(PH - 22, 18, PW - 18, 0.4);
      doc.setTextColor(212, 175, 55);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7.5);
      doc.text(
        "\u201CCreating Unforgettable Celebrations\u201D",
        PW / 2,
        PH - 15,
        { align: "center" }
      );
      doc.setFont("helvetica", "normal");
      doc.setTextColor(107, 107, 107);
      doc.setFontSize(7);
      doc.text(
  `Page ${Math.floor(i / 3) + 2}`,
  PW - 20,
  PH - 15,
  { align: "right" }
);
    }

    // ══════════════════════════════════════════════════════════════════════
    // FINAL PAGE — Thank You / Contact
    // ══════════════════════════════════════════════════════════════════════
    doc.addPage();
    fillBackground();
    goldBorder(8, 8, PW - 16, PH - 16, 0.8);
    goldBorder(11, 11, PW - 22, PH - 22, 0.3);

    // Gold top band
    doc.setFillColor(212, 175, 55);
    doc.rect(8, 8, PW - 16, 28, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("THANK YOU", PW / 2, 27, { align: "center" });

    // Company
    doc.setTextColor(212, 175, 55);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("KALYAN DJ SOUNDS & EVENTS", PW / 2, 58, { align: "center" });

    goldRule(65, 40, PW - 40, 0.5);

    // Contact block
   const contacts = [
  { label: "Phone", value: "+91 81251 13113" },
  { label: "WhatsApp", value: "+91 81251 13113" },
  { label: "Location", value: "Hyderabad, Telangana, India" },
];

    contacts.forEach((c, idx) => {
      const rowY = 82 + idx * 26;

      doc.setFillColor(255, 255, 255);
      doc.roundedRect(30, rowY, PW - 60, 18, 3, 3, "F");
      goldBorder(30, rowY, PW - 60, 18, 0.4);

      doc.setTextColor(212, 175, 55);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
     doc.text(c.label, 42, rowY + 11);

      doc.setTextColor(26, 26, 26);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(c.value, PW - 38, rowY + 11, { align: "right" });
    });

    goldRule(168, 40, PW - 40, 0.5);

    // Closing message
    doc.setTextColor(107, 107, 107);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(
      "Thank you for considering us for your special celebration.",
      PW / 2,
      180,
      { align: "center" }
    );
    doc.text(
      "We look forward to creating magical moments with you.",
      PW / 2,
      190,
      { align: "center" }
    );

    // Bottom tagline
    goldRule(PH - 42, 40, PW - 40, 0.5);
    doc.setTextColor(212, 175, 55);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(12);
    doc.text(
      "\u201CCreating Unforgettable Celebrations\u201D",
      PW / 2,
      PH - 28,
      { align: "center" }
    );
    goldRule(PH - 22, 40, PW - 40, 0.5);

    // ── Save ───────────────────────────────────────────────────────────────
    doc.save("Kalyan-Decoration-Proposal.pdf");
  };

  // ── WhatsApp — UNCHANGED ─────────────────────────────────────────────────
  const ideaList = ideas
    .map((idea) => `${idea.id} - ${idea.title}`)
    .join("\n");

  const whatsappUrl =
    `https://wa.me/918125113113?text=${encodeURIComponent(
      `Hi Kalyan DJ Sounds & Events,

I have shortlisted the following decoration ideas:

${ideaList}

Please share pricing and more details.`
    )}`;

  return (
    <div className="flex flex-col md:flex-row gap-4 justify-center">

      <button
        onClick={generatePDF}
        className="
          bg-[#D4AF37]
          text-white
          px-8
          py-4
          rounded-xl
        "
      >
        📄 Download Proposal PDF
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        className="
          bg-green-600
          text-white
          px-8
          py-4
          rounded-xl
          text-center
        "
      >
        📲 Send WhatsApp Enquiry
      </a>

    </div>
  );
}