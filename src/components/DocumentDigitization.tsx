import React, { useState, useRef } from 'react';
import { 
  Upload, 
  File, 
  Image, 
  CheckCircle, 
  AlertCircle, 
  Eye,
  Download,
  Trash2,
  ScanLine,
  Languages,
  Settings
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  status: 'processing' | 'completed' | 'error';
  ocrText?: string;
  confidence: number;
  language: string;
  uploadedAt: string;
}

export const DocumentDigitization: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'land_record_001.pdf',
      type: 'Land Record',
      size: '2.3 MB',
      status: 'completed',
      ocrText: 'राज्य सरकार भू-अभिलेख विभाग...',
      confidence: 92,
      language: 'Hindi',
      uploadedAt: '2024-01-15 10:30 AM'
    },
    {
      id: '2', 
      name: 'identity_proof.jpg',
      type: 'Identity Proof',
      size: '1.8 MB',
      status: 'completed',
      ocrText: 'GOVERNMENT OF INDIA...',
      confidence: 87,
      language: 'English',
      uploadedAt: '2024-01-15 10:32 AM'
    },
    {
      id: '3',
      name: 'genealogy_tree.png',
      type: 'Genealogy',
      size: '950 KB',
      status: 'processing',
      confidence: 0,
      language: 'Hindi',
      uploadedAt: '2024-01-15 10:35 AM'
    }
  ]);

  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file, index) => {
      const newDoc: Document = {
        id: Date.now().toString() + index,
        name: file.name,
        type: 'Pending Classification',
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        status: 'processing',
        confidence: 0,
        language: 'Auto-detect',
        uploadedAt: new Date().toLocaleString()
      };

      setDocuments(prev => [...prev, newDoc]);

      // Simulate OCR processing
      setTimeout(() => {
        setDocuments(prev => prev.map(doc => 
          doc.id === newDoc.id 
            ? { 
                ...doc, 
                status: 'completed' as const, 
                confidence: Math.floor(Math.random() * 20) + 80,
                ocrText: 'Sample extracted text from document...',
                type: getRandomDocumentType()
              }
            : doc
        ));
      }, 3000 + Math.random() * 2000);
    });
  };

  const getRandomDocumentType = () => {
    const types = ['Land Record', 'Identity Proof', 'Genealogy', 'Survey Report', 'Revenue Record'];
    return types[Math.floor(Math.random() * types.length)];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'processing': return 'text-yellow-600 bg-yellow-50';
      case 'error': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'processing': return <ScanLine className="h-4 w-4 animate-pulse" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      default: return <ScanLine className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Digitization</h1>
          <p className="text-gray-600">OCR processing and data extraction for FRA documents</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Settings className="h-4 w-4" />
            <span>OCR Settings</span>
          </button>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Documents</h3>
          <p className="text-gray-600 mb-4">
            Drag and drop files here, or click to browse. Supports PDF, JPG, PNG formats.
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Languages className="h-4 w-4" />
              <span>Multi-language OCR</span>
            </div>
            <div className="flex items-center space-x-1">
              <ScanLine className="h-4 w-4" />
              <span>Auto-classification</span>
            </div>
            <div className="flex items-center space-x-1">
              <CheckCircle className="h-4 w-4" />
              <span>Data validation</span>
            </div>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Processing Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <File className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{documents.length}</p>
              <p className="text-sm text-gray-600">Total Documents</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">
                {documents.filter(d => d.status === 'completed').length}
              </p>
              <p className="text-sm text-gray-600">Processed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <ScanLine className="h-8 w-8 text-yellow-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">
                {documents.filter(d => d.status === 'processing').length}
              </p>
              <p className="text-sm text-gray-600">Processing</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <AlertCircle className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">
                {documents.filter(d => d.status === 'error').length}
              </p>
              <p className="text-sm text-gray-600">Failed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Documents List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Document Processing Queue</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Document
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Confidence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Language
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Image className="h-8 w-8 text-gray-400 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                        <div className="text-sm text-gray-500">{doc.size} • {doc.uploadedAt}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{doc.type}</span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                      {getStatusIcon(doc.status)}
                      <span className="capitalize">{doc.status}</span>
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    {doc.status === 'completed' && (
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${doc.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-700">{doc.confidence}%</span>
                      </div>
                    )}
                    {doc.status === 'processing' && (
                      <span className="text-sm text-gray-500">Processing...</span>
                    )}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {doc.language}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => setSelectedDoc(doc)}
                      className="text-blue-600 hover:text-blue-900 inline-flex items-center"
                      disabled={doc.status !== 'completed'}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-900 inline-flex items-center">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </button>
                    <button className="text-red-600 hover:text-red-900 inline-flex items-center">
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* OCR Text View Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  OCR Results - {selectedDoc.name}
                </h3>
                <button
                  onClick={() => setSelectedDoc(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <AlertCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Confidence:</span>
                    <span className="ml-2 font-medium">{selectedDoc.confidence}%</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Language:</span>
                    <span className="ml-2 font-medium">{selectedDoc.language}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <span className="ml-2 font-medium">{selectedDoc.type}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Size:</span>
                    <span className="ml-2 font-medium">{selectedDoc.size}</span>
                  </div>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Extracted Text</h4>
                <div className="bg-gray-50 p-4 rounded-md max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-gray-800">
                    {selectedDoc.ocrText || 'No text extracted yet.'}
                  </pre>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4 border-t border-gray-200 mt-6">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  Export Data
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Validate & Save
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                  Reprocess
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};