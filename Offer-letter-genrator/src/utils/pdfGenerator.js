import { jsPDF } from "jspdf";

export const generatePDF = (data) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Helper function for centered text
    const centerText = (text, y) => {
        const textWidth = doc.getStringUnitWidth(text) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const x = (pageWidth - textWidth) / 2;
        doc.text(text, x, y);
    };

    // --- Watermark ---
    doc.saveGraphicsState();
    doc.setTextColor(230, 230, 230); // Very light gray
    doc.setFontSize(60);
    doc.setFont("helvetica", "bold");

    // Rotate context for watermark
    // Center of page
    const cx = pageWidth / 2;
    const cy = pageHeight / 2;

    doc.text("Forge India", cx, cy, { align: "center", angle: 45 });
    doc.restoreGraphicsState();

    // --- Header ---
    // Try to use image if available in DOM (tricky in pure jsPDF without async loading)
    // We will assume a logo place holder or text. 
    // *Ideally* we fetch the image. For now, text:
    doc.setFontSize(22);
    doc.setTextColor(40, 53, 147); // Dark Blue
    doc.setFont("helvetica", "bold");
    doc.text("Forge India", 20, 20); // Fallback if image not loaded

    // Company Details (Right aligned or center)
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.setFont("helvetica", "normal");
    doc.text("Forge India Connect", pageWidth - 20, 20, { align: "right" });
    doc.text("123 Business Park, Trichy, Tamil Nadu", pageWidth - 20, 25, { align: "right" });
    doc.text("Ph: +91 12345 67890 | Email: contact@forgeindia.com", pageWidth - 20, 30, { align: "right" });

    doc.setDrawColor(200);
    doc.line(20, 35, pageWidth - 20, 35); // Horizontal line

    // --- Letter Body ---
    let y = 50;

    // Date and Ref
    const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Date: ${currentDate}`, 20, y);
    doc.text("Ref: FIC/OFF/2026/001", pageWidth - 20, y, { align: "right" });

    y += 15;

    // Title
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("OFFER OF EMPLOYMENT", pageWidth / 2, y, { align: "center" });
    doc.setLineWidth(0.5);
    doc.line((pageWidth / 2) - 30, y + 2, (pageWidth / 2) + 30, y + 2); // Underline title

    y += 20;

    // Salutation
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Dear ${data.candidateName || "Candidate"},`, 20, y);

    y += 10;

    // Paragraph 1
    const p1 = `We are pleased to inform you that you have been SELECTED for employment with ${data.companyName || "[Company Name]"}, located at ${data.location || "[Location]"}.`;

    const splitP1 = doc.splitTextToSize(p1, pageWidth - 40);
    doc.text(splitP1, 20, y);
    y += splitP1.length * 5 + 5;

    // Paragraph 2
    const p2 = `You participated in the campus recruitment drive conducted at National College, Trichy, facilitated by Forge India Connect. Based on your performance in the selection process, you have been selected by our client company through Forge India Hiring.`;
    const splitP2 = doc.splitTextToSize(p2, pageWidth - 40);
    doc.text(splitP2, 20, y);
    y += splitP2.length * 5 + 10;

    y += 10;

    // Terms
    doc.setFont("helvetica", "bold");
    doc.text("Terms & Conditions:", 20, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    const terms = [
        "1. The employment is subject to verification of your documents.",
        "2. You will be on a probation period of 6 months.",
        "3. This offer is valid for 7 days from the date of issue.",
        "4. Detailed appointment letter will be issued upon joining."
    ];

    terms.forEach(term => {
        doc.text(term, 20, y);
        y += 6;
    });

    y += 20;

    // Signatures
    const signY = pageHeight - 50;

    doc.setFont("helvetica", "bold");
    doc.text("For Forge India Connect", 20, signY);
    doc.text("Accepted By", pageWidth - 60, signY);

    doc.setFont("helvetica", "normal");
    doc.text("(Authorized Signatory)", 20, signY + 25);
    doc.text(data.authorizedSignatory || "Forge India Connect", 20, signY + 15); // Dynamic Signatory

    doc.text(`(${data.candidateName || "Candidate Name"})`, pageWidth - 60, signY + 25);

    // Save PDF
    doc.save(`${data.candidateName || "Offer_Letter"}_Offer.pdf`);
};
