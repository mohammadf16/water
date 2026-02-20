
import React, { useState, useCallback } from 'react';
import { DocumentChartBarIcon, CheckCircleIcon, XCircleIcon } from '../components/common/Icons';
import Spinner from '../components/common/Spinner';
import { useNavigate } from 'react-router-dom';
import AdminNav from '../components/admin/AdminNav';
import { useData } from '../contexts/DataContext';

const AdminTemplateImportPage: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [override, setOverride] = useState(false);
    const [importResult, setImportResult] = useState<{success: boolean; imported: number; updated: number; skipped: number; errors: string[]} | null>(null);
    const navigate = useNavigate();
    const { importTemplate } = useData();

    const handleFileSelect = (files: FileList | null) => {
        if (files && files.length > 0) {
            setFile(files[0]);
            setImportResult(null);
        }
    };
    
    const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); }, []);
    const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); }, []);
    const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); handleFileSelect(e.dataTransfer.files); }, []);
    
    const handleImport = async () => {
        if (!file) return;
        setIsUploading(true);
        setImportResult(null);
        try {
            const result = await importTemplate(file, override);
            setImportResult(result);
        } finally {
            setIsUploading(false);
        }
    };

    const renderUploadForm = () => (
         <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-h3 mb-2">Instructions</h3>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-2">
                    <li>Upload template.xlsx to import data setup configurations.</li>
                    <li>The template should contain one row per data collection setup with 35 columns of metadata.</li>
                    <li>The system will create new data setups and auto-create user accounts for new contact persons.</li>
                </ul>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
                <div
                    onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
                    className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${isDragging ? 'border-primary bg-primary-50 dark:bg-primary-900/30' : 'border-gray-300 dark:border-gray-600'}`}
                >
                    <DocumentChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">📁 Drag & Drop template.xlsx Here</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">or</p>
                    <label htmlFor="file-upload" className="cursor-pointer font-medium text-primary hover:text-primary-500"><span>[Browse Files]</span><input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".xlsx,.xls" onChange={(e) => handleFileSelect(e.target.files)} /></label>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Accepted: .xlsx, .xls (max 10 MB)</p>
                </div>
                {file && (
                    <div className="mt-6">
                        <p className="font-medium text-center">Selected: {file.name} ({(file.size / 1024).toFixed(0)} KB)</p>
                        <div className="mt-4 flex items-center justify-center">
                            <input type="checkbox" id="override" name="override" checked={override} onChange={(e) => setOverride(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"/>
                            <label htmlFor="override" className="ml-2 block text-sm">Override existing setups (update if already exist)</label>
                        </div>
                        <div className="text-center">
                        <button onClick={handleImport} disabled={isUploading} className="mt-4 inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                            {isUploading ? <><Spinner size="sm" /> <span className="ml-2">Importing...</span></> : <>[Import Template]</>}
                        </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const renderResult = () => (
        <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 text-2xl font-bold">
                {importResult?.success ? <CheckCircleIcon className="h-8 w-8 text-success" /> : <XCircleIcon className="h-8 w-8 text-danger" />}
                <h2>{importResult?.success ? 'Import Complete!' : 'Import Failed'}</h2>
            </div>
             <div className="mt-4 border-t pt-4">
                <h3 className="font-bold mb-2">Import Results</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div><p className="text-sm text-gray-500">Total Rows</p><p className="font-bold text-lg">{(importResult?.imported || 0) + (importResult?.updated || 0) + (importResult?.skipped || 0)}</p></div>
                    <div><p className="text-sm text-gray-500">Imported</p><p className="font-bold text-lg text-success">{importResult.imported}</p></div>
                    <div><p className="text-sm text-gray-500">Updated</p><p className="font-bold text-lg text-blue-500">{importResult.updated}</p></div>
                    <div><p className="text-sm text-gray-500">Skipped</p><p className="font-bold text-lg text-danger">{importResult.skipped}</p></div>
                </div>
            </div>
             {importResult.errors.length > 0 && (
                <div className="mt-6 border-t pt-4">
                    <h3 className="font-bold text-danger flex items-center mb-2"><XCircleIcon className="h-5 w-5 mr-2"/> Errors ({importResult.errors.length}):</h3>
                    <ul className="list-disc list-inside bg-red-50 dark:bg-red-900/20 p-3 rounded-lg text-sm text-red-800 dark:text-red-200 space-y-1">
                        {importResult.errors.map((err, i) => <li key={i}>{err}</li>)}
                    </ul>
                </div>
             )}
            <div className="mt-6 flex space-x-4">
                <button onClick={() => { setFile(null); setImportResult(null); }} className="px-4 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg">Import Another Template</button>
                <button onClick={() => navigate('/admin/setups')} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">View All Setups</button>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <AdminNav />
            <div className="max-w-2xl mx-auto">
                <h1 className="text-h1">Import Data Setup Template</h1>
                <div className="mt-6">
                {importResult ? renderResult() : renderUploadForm()}
                </div>
            </div>
        </div>
    );
};

export default AdminTemplateImportPage;
