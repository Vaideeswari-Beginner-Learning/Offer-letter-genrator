import { jsPDF } from "jspdf";

import { logoBase64 } from './logoData';

export const generatePDF = async (data) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Helper function for centered text
    const centerText = (text, y) => {
        const textWidth = doc.getStringUnitWidth(text) * doc.internal.getFontSize() / doc.internal.scaleFactor;
        const x = (pageWidth - textWidth) / 2;
        doc.text(text, x, y);
    };

    // Helper to get image dimensions from base64 string
    const getImageDimensions = (base64) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve({ width: img.width, height: img.height });
            img.onerror = (e) => reject(new Error(`Image load error: ${base64 ? base64.substring(0, 30) + '...' : 'Empty data'}`));
            img.src = base64;
        });
    };

    // --- Watermark ---
    try {
        const dimensions = await getImageDimensions(logoBase64);
        try {
            doc.saveGraphicsState();
            doc.setGState(new doc.GState({ opacity: 0.15 })); // More subtle opacity

            const wmWidth = 120; // Reduced size
            const wmHeight = (dimensions.height / dimensions.width) * wmWidth;
            const x = (pageWidth - wmWidth) / 2;
            const y = (pageHeight - wmHeight) / 2;

            doc.addImage(logoBase64, 'PNG', x, y, wmWidth, wmHeight, undefined, 'FAST');
        } finally {
            doc.restoreGraphicsState();
        }
    } catch (e) {
        console.warn("Watermark image failed to load", e);
    }

    // --- Header ---
    try {
        const dimensions = await getImageDimensions(logoBase64);
        const logoWidth = 50; // Smaller logo for header
        const logoHeight = (dimensions.height / dimensions.width) * logoWidth;

        // Draw Logo
        doc.addImage(logoBase64, 'PNG', 20, 10, logoWidth, logoHeight);
    } catch (error) {
        console.error("Error loading logo for header:", error);
        // Fallback text if logo fails
        doc.setFontSize(24);
        doc.setTextColor(40, 53, 147); // Dark Blue
        doc.setFont("helvetica", "bold");
        doc.text("Forge India Connect", 20, 25);
    }

    // Company Details (Right aligned)
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0); // Black for better visibility
    doc.setFont("helvetica", "bold");

    // Always render company name and address
    doc.text("Forge India Connect", pageWidth - 20, 20, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("RK Towers, Opposite to HP Petrol Bunk,", pageWidth - 20, 26, { align: "right" });
    doc.text("Rayakottai Rd., Wahab Nagar, Krishnagiri, Tamilnadu.", pageWidth - 20, 32, { align: "right" });


    doc.setDrawColor(200);
    doc.line(20, 55, pageWidth - 20, 55); // Horizontal line moved down slightly

    // --- Letter Body ---
    let y = 65; // Safe start position below logo

    // Date and Ref
    const currentDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Date: ${currentDate}`, 20, y);
    doc.text(`Ref: ${data.refNumber || 'FIC/OFF/2026/001'}`, pageWidth - 25, y, { align: "right" });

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
    const p2 = `You participated in the campus recruitment drive conducted at ${data.collegeName || "National College, Trichy"}, facilitated by Forge India Connect. Based on your performance in the selection process, you have been selected by our client company through Forge India Hiring.`;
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
    // Signatures
    const signY = pageHeight - 40;

    doc.setFont("helvetica", "bold");
    doc.text("For Forge India Connect", 20, signY - 20);

    doc.setFont("helvetica", "normal");
    doc.text("(Authorized Signatory)", 20, signY - 14);

    doc.setFont("helvetica", "bold");
    doc.text("V.Sandeep", 20, signY - 5); // Moved up to reduce gap (was signY)

    // Candidate side
    doc.setFont("helvetica", "bold");
    doc.text("Accepted By", pageWidth - 60, signY - 20);

    doc.setFont("helvetica", "normal");
    doc.text(`(${data.candidateName || "Candidate Name"})`, pageWidth - 60, signY - 10);

    // Save PDF
    doc.save(`${data.candidateName || "Offer_Letter"}_Offer.pdf`);
};
