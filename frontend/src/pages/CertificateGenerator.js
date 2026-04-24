import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const defaultData = {
  name: '',
  course: '',
  duration: '',
  startDate: '',
  endDate: '',
  issueDate: '',
};

const CertificateGenerator = () => {
  const [form, setForm] = useState(defaultData);
  const certRef = useRef();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDownload = async () => {
    const canvas = await html2canvas(certRef.current);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${form.name || 'certificate'}.pdf`);
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto py-10 px-4">
      {/* Left: Form */}
      <form className="flex-1 bg-pastelWhite rounded-xl shadow-lg p-4 flex flex-col gap-2 max-w-lg">
        <h2 className="text-xl font-bold text-accent mb-2">Certificate Details</h2>
        <label className="text-accent font-medium">Name</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" required />
        <label className="text-accent font-medium">Course</label>
        <input name="course" value={form.course} onChange={handleChange} placeholder="Course" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" required />
        <label className="text-accent font-medium">Duration</label>
        <input name="duration" value={form.duration} onChange={handleChange} placeholder="Duration (e.g. 3 months)" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" />
        <label className="text-accent font-medium">Start Date</label>
        <input name="startDate" value={form.startDate} onChange={handleChange} placeholder="Start Date" type="date" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" />
        <label className="text-accent font-medium">End Date</label>
        <input name="endDate" value={form.endDate} onChange={handleChange} placeholder="End Date" type="date" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" />
        <label className="text-accent font-medium">Issue Date</label>
        <input name="issueDate" value={form.issueDate} onChange={handleChange} placeholder="Issue Date" type="date" className="rounded px-2 py-1 border border-pastelBlue focus:outline-none focus:ring-2 focus:ring-accent text-base" />
      </form>
      {/* Right: Certificate Preview */}
      <div className="flex-1 flex flex-col items-center">
        <div ref={certRef} className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-6 border-4 border-blue-300 text-center relative animate-fadeIn font-serif flex flex-col justify-between" style={{ minHeight: '420px', minWidth: '800px', position: 'relative' }}>
          {/* Certificate ID top right */}
          <div className="absolute top-6 right-8 text-xs text-gray-500 font-mono">Certificate ID: CERT-{form.name ? form.name.replace(/\s/g, '').toUpperCase().slice(0,6) : 'XXXXXX'}</div>
          {/* NIELIT logo centered and big */}
          <div className="w-full flex justify-center items-center mb-2 mt-2">
            <img src="/nielit_logo.png" alt="NIELIT Logo" style={{ height: '70px', width: '200px', objectFit: 'contain', background: 'transparent' }} />
          </div>
          {/* Certificate Title */}
          <h1 className="text-1xl font-bold text-blue-900 mt-2 text-center tracking-wide">National Institute of Electronics and Information Technology</h1>
          <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-2 text-center tracking-wide">NIELIT Ranchi</h2>
          <h3 className="text-2xl font-bold text-accent mb-6 text-center">Certificate of Completion</h3>
          {/* Certificate Body */}
          <div className="text-lg text-gray-700 mb-8 px-4">
            This is to certify that <span className="font-semibold text-blue-800">{form.name || 'Name'}</span> has successfully completed the <span className="font-semibold text-blue-800">{form.course || 'Course'}</span> course.
          </div>
          {/* Dates and Duration in a table, styled to match backend template */}
          <div className="w-full flex justify-center mb-8">
            <table className="w-full text-base text-gray-700" style={{ borderCollapse: 'separate', borderSpacing: '48px 0', fontSize: '1rem', marginBottom: '24px' }}>
              <tbody>
                <tr>
                  <td><strong style={{ color: '#040f89' }}>Duration:</strong></td>
                  <td>{form.duration || '-'}</td>
                  <td><strong style={{ color: '#040f89' }}>Start Date:</strong></td>
                  <td>{form.startDate || '-'}</td>
                </tr>
                <tr>
                  <td><strong style={{ color: '#040f89' }}>End Date:</strong></td>
                  <td>{form.endDate || '-'}</td>
                  <td><strong style={{ color: '#040f89' }}>Issued on:</strong></td>
                  <td>{form.issueDate || '-'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Director Incharge further bottom right, not overlapped */}
          <div style={{ position: 'absolute', bottom: 4, right: 20, textAlign: 'right', background: 'white', padding: '4px 12px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <span className="block text-base font-bold text-blue-900">Executive Director</span>
            <span className="block text-xs text-gray-500">NIELIT Ranchi</span>
          </div>
        </div>
        <button onClick={handleDownload} className="mt-6 bg-accent text-white rounded-lg px-4 py-2 font-semibold shadow hover:bg-pastelBlue hover:text-accent transition">Download as PDF</button>
      </div>
    </div>
  );
};

export default CertificateGenerator;
