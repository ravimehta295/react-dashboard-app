
import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportCSV = (data)=>{
  if(!data.length) return;
  const csv=[Object.keys(data[0]).join(",")]
    .concat(data.map(r=>Object.values(r).join(","))).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv]));
  a.download="data.csv"; a.click();
};

export const exportPDF = (data)=>{
  if(!data.length) return;
  const doc=new jsPDF();
  doc.autoTable({head:[Object.keys(data[0])], body:data.map(r=>Object.values(r))});
  doc.save("data.pdf");
};
