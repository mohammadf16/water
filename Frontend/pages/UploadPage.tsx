
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Setup, Upload } from '../types';
import Spinner from '../components/common/Spinner';
import { ArrowLeftIcon, FileIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from '../components/common/Icons';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

type ValidationResult = Omit<Upload, 'id' | 'setupId' | 'setupName' | 'date' | 'uploadedBy'>;

const UploadPage: React.FC = () => {
    const { setupId } = useParams<{ setupId: string }>();
    const navigate = useNavigate();
    const { getSetupById, uploadFile } = useData();
    const { user } = useAuth();

    const [setup, setSetup] = useState<Setup | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [notes, setNotes] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

    useEffect(() => {
        const foundSetup = getSetupById(parseInt(setupId || '', 10));
        setSetup(foundSetup || null);
        setIsLoading(false);
    }, [setupId, getSetupById]);

    const handleFileSelect = (files: FileList | null) => {
        if (files && files.length > 0) {
            setFile(files[0]);
            setValidationResult(null);
        }
    };
    
    const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileSelect(e.dataTransfer.files);
    }, []);

    const handleUpload = async () => {
        if (!file || !setup) return;
        setIsUploading(true);
        setValidationResult(null);

        try {
            const result = await uploadFile(setup.id, file, notes, user?.email || 'unknown@local');
            setValidationResult({
                filename: result.filename,
                status: result.status,
                size: result.size,
                totalRows: result.totalRows,
                validRows: result.validRows,
                invalidRows: result.invalidRows,
                warningsCount: result.warningsCount,
                errorsCount: result.errorsCount,
                timeline: result.timeline,
                errors: result.errors,
                warnings: result.warnings,
                notes: result.notes,
            });
        } finally {
            setIsUploading(false);
        }
    };

    if (isLoading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    if (!setup) return <div className="text-center text-red-500">Setup not found.</div>;

    const renderResult = () => {
        if (!validationResult) return null;
        const isSuccess = validationResult.status === 'Valid';

        return (
            <div className="mt-8">
                <div className={`text-2xl font-bold flex items-center space-x-3 ${isSuccess ? 'text-success' : 'text-danger'}`}>
                    {isSuccess ? <CheckCircleIcon className="h-8 w-8" /> : <XCircleIcon className="h-8 w-8" />}
                    <h2>{isSuccess ? 'Validation Complete!' : 'Validation Failed'}</h2>
                </div>
                <div className="mt-4 bg-white dark:bg-gray-800 p-4 rounded-card border border-gray-200 dark:border-gray-700">
                    <h3 className="font-bold mb-2">Validation Results</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div className="text-center"><p className="text-sm text-gray-500">Status</p><p className={`font-bold ${isSuccess ? 'text-success' : 'text-danger'}`}>{validationResult.status}</p></div>
                        <div className="text-center"><p className="text-sm text-gray-500">Total Rows</p><p className="font-bold">{validationResult.totalRows}</p></div>
                        <div className="text-center"><p className="text-sm text-gray-500">Valid Rows</p><p className="font-bold text-success">{validationResult.validRows}</p></div>
                        <div className="text-center"><p className="text-sm text-gray-500">Invalid Rows</p><p className="font-bold text-danger">{validationResult.invalidRows}</p></div>
                        <div className="text-center"><p className="text-sm text-gray-500">Warnings</p><p className="font-bold text-yellow-600">{validationResult.warningsCount}</p></div>
                    </div>
                </div>

                {validationResult.errors.length > 0 && (
                    <div className="mt-6">
                        <h3 className="font-bold text-danger flex items-center"><XCircleIcon className="h-5 w-5 mr-2" /> Errors ({validationResult.errors.length}):</h3>
                        <ul className="mt-2 space-y-1 text-sm bg-white dark:bg-gray-800 p-3 rounded-card border border-gray-200 dark:border-gray-700">
                            {validationResult.errors.map((e, i) => <li key={i}><strong>Row {e.row}:</strong> {e.message} (value: "{e.value}")</li>)}
                        </ul>
                    </div>
                )}
                
                {validationResult.warnings.length > 0 && (
                    <div className="mt-6">
                        <h3 className="font-bold text-yellow-600 dark:text-yellow-400 flex items-center"><ExclamationTriangleIcon className="h-5 w-5 mr-2" /> Warnings ({validationResult.warnings.length}):</h3>
                        <ul className="mt-2 space-y-1 text-sm bg-white dark:bg-gray-800 p-3 rounded-card border border-gray-200 dark:border-gray-700">
                            {validationResult.warnings.map((w, i) => <li key={i}><strong>Row {w.row}:</strong> {w.message} (value: "{w.value}")</li>)}
                        </ul>
                    </div>
                )}
                
                <p className="mt-6 text-sm">{isSuccess ? 'Your data has been accepted and will be processed.' : 'Please fix the errors and upload again.'}</p>
                <div className="mt-6 flex flex-wrap gap-4">
                    <button onClick={() => { setFile(null); setValidationResult(null); }} className="px-4 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">{isSuccess ? 'Upload Another File' : 'Upload Corrected File'}</button>
                    <button onClick={() => navigate('/history')} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">View Upload History</button>
                    {isSuccess && <button onClick={() => navigate('/dashboard')} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">Dashboard</button>}
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
             <div>
                <Link to={`/setup/${setup.id}`} className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary mb-4">
                    <ArrowLeftIcon className="h-4 w-4 mr-2" />
                    Back to Setup Details
                </Link>
                <h1 className="text-h1">Upload Data for:</h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">📍 {setup.supersite} - {setup.sensorLabel}</p>
             </div>

            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-h3 mb-2">Expected Format</h3>
                <div className="text-sm text-gray-500 dark:text-gray-400 grid grid-cols-1 md:grid-cols-2 gap-2">
                    <p><strong>File:</strong> {setup.format}</p>
                    <p><strong>Columns:</strong> timestamp, {setup.parameters.map(p => p.name).join(', ')}</p>
                    <p><strong>Resolution:</strong> {setup.resolution}</p>
                </div>
            </div>

            {!validationResult && (
                <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
                    <div
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${isDragging ? 'border-primary bg-primary-50 dark:bg-primary-900/30' : 'border-gray-300 dark:border-gray-600'}`}
                    >
                        <FileIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                            📁 Drag & Drop CSV File Here
                        </p>
                         <p className="text-sm text-gray-600 dark:text-gray-300">or</p>
                        <label htmlFor="file-upload" className="cursor-pointer font-medium text-primary hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500">
                            <span>[Browse Files]</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".csv" onChange={(e) => handleFileSelect(e.target.files)} />
                        </label>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Accepted: .csv (max 100 MB)</p>
                    </div>

                    {file && (
                        <div className="mt-6">
                            <p className="font-medium">Selected File: {file.name} ({(file.size / 1024).toFixed(0)} KB)</p>
                             <div className="mt-4">
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Notes (optional):</label>
                                <textarea
                                    id="notes"
                                    rows={3}
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="mt-1 block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400"
                                    placeholder="Data collected on..."
                                ></textarea>
                            </div>
                            <button onClick={handleUpload} disabled={isUploading} className="mt-6 w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform disabled:opacity-50">
                                {isUploading ? <><Spinner size="sm" /> <span className="ml-2">Uploading...</span></> : '📤 Upload & Validate'}
                            </button>
                        </div>
                    )}
                </div>
            )}
            
            {renderResult()}

        </div>
    );
};

export default UploadPage;
