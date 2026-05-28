import React, { useRef } from 'react';
import { Award, Download, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

interface CertificateGeneratorProps {
  studentName: string;
  courseTitle: string;
  instructorName: string;
}

export default function CertificateGenerator({
  studentName,
  courseTitle,
  instructorName,
}: CertificateGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dateStr = new Date().toLocaleDateString('kh-KH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set resolution (academic certificate size: 1920x1080)
    canvas.width = 1920;
    canvas.height = 1080;

    // Background color gradient
    const gradient = ctx.createRadialGradient(960, 540, 50, 960, 540, 1100);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(1, '#f8fafc');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1920, 1080);

    // Dynamic borders
    ctx.lineWidth = 15;
    ctx.strokeStyle = '#2563eb'; // blue-600
    ctx.strokeRect(40, 40, 1840, 1000);

    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1d4ed8'; // blue-800
    ctx.strokeRect(60, 60, 1800, 960);

    // Decorative corner markers
    const corners = [
      [60, 60],
      [1860, 60],
      [60, 1020],
      [1860, 1020],
    ];
    ctx.fillStyle = '#1d4ed8'; // blue-800
    corners.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
    });

    // Content Styling
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Subheader Org
    ctx.fillStyle = '#64748b'; // slate-500
    ctx.font = 'bold 24px var(--font-display, Arial)';
    ctx.fillText('សាលាអនឡាញ - SALA ACADEMY OF TECHNOLOGY', 960, 180);

    // Certificate Title in English & Khmer
    ctx.fillStyle = '#0f172a'; // slate-900
    ctx.font = 'bold 56px var(--font-sans, "Kantumruy Pro", sans-serif)';
    ctx.fillText('វិញ្ញាបនបត្របញ្ចប់ការសិក្សា', 960, 260);

    ctx.fillStyle = '#64748b';
    ctx.font = 'italic 22px var(--font-display, Arial)';
    ctx.fillText('CERTIFICATE OF COURSE COMPLETION', 960, 315);

    // Presented to statement Khmer
    ctx.fillStyle = '#64748b';
    ctx.font = '24px var(--font-sans, sans-serif)';
    ctx.fillText('វិញ្ញាបនបត្រនេះត្រូវបានផ្តល់ជូនជាមោទនភាពចំពោះ៖', 960, 410);

    // Student Name (Main)
    ctx.fillStyle = '#1d4ed8'; // blue-800
    ctx.font = 'bold 64px var(--font-sans, sans-serif)';
    ctx.fillText(studentName, 960, 490);

    // Line under student name
    ctx.beginPath();
    ctx.moveTo(700, 545);
    ctx.lineTo(1220, 545);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();

    // Body Completion statement
    ctx.fillStyle = '#334155'; // slate-700
    ctx.font = '24px var(--font-sans, sans-serif)';
    ctx.fillText('សម្រាប់ការបញ្ចប់វគ្គសិក្សាដោយជោគជ័យ និងទទួលបានពិន្ទុពេញលេញលើ៖', 960, 610);

    // Course Title
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 36px var(--font-sans, sans-serif)';
    ctx.fillText(`« ${courseTitle} »`, 960, 680);

    // Bottom info signatures design
    // 1. Instructor Signature Line
    ctx.beginPath();
    ctx.moveTo(350, 890);
    ctx.lineTo(650, 890);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 20px var(--font-sans, sans-serif)';
    ctx.fillText(instructorName, 500, 920);
    ctx.fillStyle = '#64748b';
    ctx.font = '18px var(--font-sans, sans-serif)';
    ctx.fillText('គ្រូបង្គោល (Instructor)', 500, 950);

    // 2. Date Signature Line
    ctx.beginPath();
    ctx.moveTo(1270, 890);
    ctx.lineTo(1570, 890);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 20px var(--font-sans, sans-serif)';
    ctx.fillText(dateStr, 1420, 920);
    ctx.fillStyle = '#64748b';
    ctx.font = '18px var(--font-sans, sans-serif)';
    ctx.fillText('កាលបរិច្ឆេទ (Award Date)', 1420, 950);

    // Academic Golden Seal Simulation Mock Circle (at center bottom)
    ctx.fillStyle = '#b45309'; // amber-700
    ctx.beginPath();
    ctx.arc(960, 870, 60, 0, Math.PI * 2);
    ctx.fill();

    // Seal inner pattern
    ctx.fillStyle = '#f59e0b'; // amber-500
    ctx.beginPath();
    ctx.arc(960, 870, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('SEAL', 960, 860);
    ctx.font = 'bold 11px Arial';
    ctx.fillText('APPROVED', 960, 885);

    // Convert canvas to image and trigger download
    const link = document.createElement('a');
    link.download = `Certificate_${studentName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-100">
      {/* Visual Live CSS Certificate preview */}
      <div className="relative border-8 border-blue-500 bg-slate-50 p-8 text-center shadow-inner rounded-xl">
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-blue-100 px-2 py-0.5 rounded text-[10px] font-bold text-blue-800">
          <ShieldCheck className="h-3 w-3" />
          <span>ORIGINAL SECURE</span>
        </div>

        {/* Certificate Title Header */}
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          សាលាអនឡាញ - SALA ACADEMY OF TECHNOLOGY
        </span>
        <h3 className="mt-3 font-display text-lg font-black text-slate-900 sm:text-2xl tracking-normal">
          វិញ្ញាបនបត្របញ្ចប់ការសិក្សា
        </h3>
        <span className="text-[9px] text-slate-400 font-mono tracking-wider block mt-1 uppercase">
          CERTIFICATE OF COURSE COMPLETION
        </span>

        {/* Presented to */}
        <p className="mt-6 text-xs text-slate-500 italic max-w-sm mx-auto">
          វិញ្ញាបនបត្រនេះត្រូវបានផ្តល់ជូនជាមោទនភាពចំពោះ៖
        </p>
        <span className="mt-2 block font-display text-xl sm:text-2xl font-black text-blue-700">
          {studentName}
        </span>

        {/* Dividers */}
        <div className="my-4 mx-auto w-24 h-0.5 bg-slate-200"></div>

        {/* Completion details */}
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          សម្រាប់ការបញ្ចប់វគ្គសិក្សាដោយជោគជ័យ និងទទួលបានពិន្ទុពេញលេញលើ៖
        </p>
        <h4 className="mt-2 font-display text-xs sm:text-sm font-bold text-slate-900 leading-snug px-4">
          « {courseTitle} »
        </h4>

        {/* Signatures visual */}
        <div className="mt-8 flex justify-between items-end border-t border-slate-100 pt-6 px-4">
          <div className="text-left">
            <span className="font-mono text-[9px] text-blue-700 block italic leading-none mb-1">
              {instructorName}
            </span>
            <div className="h-px w-24 bg-slate-300 mb-1"></div>
            <span className="text-[10px] font-semibold text-slate-700 block">គ្រូបង្រៀន</span>
          </div>

          {/* Gold seal visual */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-white shadow-xs select-none">
            <Award className="h-6 w-6" />
          </div>

          <div className="text-right">
            <span className="font-mono text-[9px] text-slate-800 block leading-none mb-1">
              {dateStr}
            </span>
            <div className="h-px w-24 bg-slate-300 mb-1"></div>
            <span className="text-[10px] font-semibold text-slate-700 block">កាលបរិច្ឆេទ</span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="mt-6 flex flex-wrap gap-2.5 justify-center">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition shadow-xs cursor-pointer select-none"
        >
          <Download className="h-4 w-4" />
          <span>ទាញយកវិញ្ញាបនបត្រខ្ពស់ (Download PNG)</span>
        </button>
      </div>

      {/* Hidden canvas used exclusively to draw high-definition output */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
