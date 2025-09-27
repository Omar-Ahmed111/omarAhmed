import jsPDF from "jspdf"
import "jspdf-autotable"

export default function ExportPdfButton({ members }) {
  const exportToPdf = () => {
    const doc = new jsPDF()
    doc.setFont("arabic")

    doc.text("تقرير أفراد عائلة العرب", 105, 18, { align: "center" })
    doc.autoTable({
      head: [
        [
          "الاسم",
          "تاريخ الميلاد",
          "النوع",
          "الهاتف",
          "البريد",
          "القرابة",
          "ملاحظات"
        ]
      ],
      body: members.map(m => [
        m.name,
        m.birthdate ? m.birthdate.substring(0, 10) : "",
        m.gender || "",
        m.phone || "",
        m.email || "",
        m.relation || "",
        m.notes || ""
      ]),
      startY: 28,
      styles: { font: "arabic", fontStyle: "normal", halign: "center" },
      headStyles: { fillColor: [255, 215, 0], textColor: 139, fontStyle: "bold", halign: "center" },
    })

    doc.save("عائلة_العرب.pdf")
  }

  return (
    <button
      onClick={exportToPdf}
      style={{
        margin: "18px auto 30px auto",
        display: "block",
        background: "#ffd700",
        color: "#8b0000",
        border: "none",
        borderRadius: 18,
        padding: "12px 40px",
        fontWeight: "bold",
        fontSize: 18,
        cursor: "pointer",
        boxShadow: "0 2px 8px #0001"
      }}
    >
      تصدير إلى PDF
    </button>
  )
}