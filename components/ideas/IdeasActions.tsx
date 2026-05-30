"use client";

import { jsPDF } from "jspdf";
import { useIdeas } from "@/context/IdeasContext";

export default function IdeasActions() {
  const { ideas } = useIdeas();
  console.log(ideas[0]);


  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text(
      "KALYAN DJ SOUNDS & EVENTS",
      20,
      20
    );

    doc.setFontSize(12);
    doc.text(
      "Your Saved Decoration Ideas",
      20,
      30
    );

    let y = 50;

    ideas.forEach((idea) => {
      doc.text(
        `${idea.id} - ${idea.title}`,
        20,
        y
      );

      doc.text(
        `Category: ${idea.category}`,
        20,
        y + 8
      );

      doc.text(
        idea.description,
        20,
        y + 16
      );

      y += 35;
    });

    doc.save("Kalyan-Ideas.pdf");
  };

  const ideaList = ideas
    .map(
      (idea) =>
        `${idea.id} - ${idea.title}`
    )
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