import React from "react";
import jsPDF from "jspdf";

export default function CertificateButton({ eventId, userId }) {

  const handleDownload = async () => {
    const res = await fetch(`http://localhost:8000/api/certificate-data/${eventId}/${userId}`);
    const data = await res.json();

    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("Certificate of Participation", 105, 30, null, null, "center");
    doc.setFontSize(16);
    doc.text(`This certificate is proudly presented to`, 105, 50, null, null, "center");
    doc.setFontSize(20);
    doc.text(data.user.name, 105, 65, null, null, "center");
    doc.setFontSize(16);
    doc.text(`for participating in the event`, 105, 80, null, null, "center");
    doc.setFontSize(18);
    doc.text(data.event.title, 105, 95, null, null, "center");
    doc.text(`Date: ${data.event.date}`, 105, 110, null, null, "center");

    // Logo (optional)
    const img = new Image();
    img.src = data.logo_url;
    img.onload = () => {
      doc.addImage(img, "PNG", 80, 120, 50, 50);
      doc.save(`certificate_${data.user.name}.pdf`);
    };
  };

  return <button onClick={handleDownload}>Download Certificate</button>;
}
