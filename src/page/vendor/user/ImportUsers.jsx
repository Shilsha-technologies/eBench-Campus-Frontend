import { useState } from "react";
import { motion } from 'framer-motion'

export default function ImportUsers({ onClose, onSubmit, isVendorImporting }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.type !== "text/csv") {
      setError("Only CSV files are allowed.");
      setFile(null);
    } else {
      setError("");
      setFile(selectedFile);
    }
  };
  
  const handleImport = () => {
    if (!file) return;
    onSubmit(file, true)
  };

  const handleDownloadReference = async () => {
    setIsDownloading(true);
    try {
      // API call to download reference CSV
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/campus/sample-csv`);
      if (!response.ok) {
        throw new Error('Failed to download reference file');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'candidate_reference_template.csv';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      setError('Failed to download reference file. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <motion.div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-2 sm:p-4">
      <motion.div className="bg-white p-4 sm:p-6 rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">
          Import Candidate (CSV)
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-2">
          Please select a CSV file containing candidate data. Only CSV files are allowed.
        </p>
        
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3 sm:mb-4">
          <span className="text-xs sm:text-sm text-gray-600">Need a sample file?</span>
          <button
            onClick={handleDownloadReference}
            disabled={isDownloading}
            className="text-xs sm:text-sm cursor-pointer text-blue-600 hover:text-blue-700 underline disabled:text-gray-400 disabled:no-underline transition text-left"
          >
            {isDownloading ? 'Downloading...' : 'Download reference CSV'}
          </button>
        </div>

        <label
          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition text-center"
        >
          <span className="text-xs sm:text-sm text-gray-500 break-all px-2">
            {file ? file.name : "Click or drag a CSV file here"}
          </span>
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {error && <p className="text-red-500 text-xs sm:text-sm mt-2">{error}</p>}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3 mt-5 sm:mt-6">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 cursor-pointer border rounded hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={!file}
            className={`w-full sm:w-auto px-4 py-2 text-white rounded ${file ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-300 cursor-not-allowed"
              } transition`}
          >
            {isVendorImporting ? 'Importing' : 'Import'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}