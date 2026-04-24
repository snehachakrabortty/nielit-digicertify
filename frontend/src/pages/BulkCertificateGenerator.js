import React, { useState } from 'react';
import axios from 'axios';

const BulkCertificateGenerator = () => {
  const [excel, setExcel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleExcel = e => setExcel(e.target.files[0]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!excel) {
      setMessage('Please upload an Excel file.');
      return;
    }
    setLoading(true);
    setMessage('');
    const formData = new FormData();
    formData.append('excel', excel);
    try {
      const res = await axios.post('http://localhost:5000/generate-certificates', formData, {
        responseType: 'blob',
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'certificates.zip');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      setMessage('Certificates generated and downloaded!');
    } catch (err) {
      let errorMsg = 'Error generating certificates.';
      if (err.response && err.response.data) {
        if (err.response.data.error) errorMsg += `\n${err.response.data.error}`;
        if (err.response.data.details) errorMsg += `\n${err.response.data.details}`;
        if (err.response.data.headers) errorMsg += `\nHeaders: ${JSON.stringify(err.response.data.headers)}`;
      }
      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold text-accent mb-6 text-center">Bulk Certificate Generator</h2>
      <form className="bg-pastelWhite rounded-xl shadow-lg p-6 flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="text-accent font-medium">Upload Excel (.xlsx) file</label>
        <input type="file" accept=".xlsx" onChange={handleExcel} className="rounded px-3 py-2 border border-pastelBlue" required />
        <button type="submit" className="bg-accent text-white rounded-lg px-4 py-2 font-semibold shadow hover:bg-pastelBlue hover:text-accent transition" disabled={loading}>
          {loading ? 'Generating...' : 'Generate Bulk Certificates'}
        </button>
        {message && <div className="text-center text-accent mt-2">{message}</div>}
      </form>
    </div>
  );
};

export default BulkCertificateGenerator;
