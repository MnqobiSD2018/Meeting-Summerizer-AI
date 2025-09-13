"use client";
import { useRef, useState } from "react";

interface Props {
  onUpload: (file: File) => void;
}

export default function FileUploader({ onUpload }: Props) {
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('audio/')) {
        setSelectedFile(file);
        onUpload(file);
      }
    }
  };

  const handleClick = () => {
    fileInput.current?.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full">
      <input
        type="file"
        accept="audio/*"
        ref={fileInput}
        onChange={handleFileChange}
        className="hidden"
      />
      
      {/* Main Upload Area */}
      <div
        className={`relative group cursor-pointer transition-all duration-300 ${
          isDragOver 
            ? 'scale-105 shadow-2xl' 
            : 'hover:scale-[1.02] hover:shadow-xl'
        }`}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className={`
          relative overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300
          ${isDragOver 
            ? 'border-purple-500 bg-purple-50/50' 
            : 'border-gray-300 hover:border-blue-400 bg-gradient-to-br from-gray-50 to-blue-50/30'
          }
        `}>
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.03)_1px,transparent_0)] bg-[length:20px_20px]"></div>
          
          <div className="relative p-12 text-center">
            {/* Icon */}
            <div className={`
              w-20 h-20 mx-auto mb-6 transition-all duration-300 group-hover:scale-110
              ${isDragOver 
                ? 'text-purple-600' 
                : 'text-gray-400 group-hover:text-blue-500'
              }
            `}>
              <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C13.1 2 14 2.9 14 4V6H16C17.1 6 18 6.9 18 8V19C18 20.1 17.1 21 16 21H8C6.9 21 6 20.1 6 19V8C6 6.9 6.9 6 8 6H10V4C10 2.9 10.9 2 12 2ZM12 4V6H8V8H16V19H8V8H12V4Z"/>
              </svg>
            </div>
            
            {/* Text Content */}
            <h3 className={`
              text-xl font-semibold mb-2 transition-colors duration-300
              ${isDragOver ? 'text-purple-700' : 'text-gray-700'}
            `}>
              {isDragOver ? 'Drop your audio file here' : 'Upload Audio File'}
            </h3>
            
            <p className={`
              text-sm mb-6 transition-colors duration-300
              ${isDragOver ? 'text-purple-600' : 'text-gray-500'}
            `}>
              Drag and drop your audio file here, or click to browse
            </p>
            
            {/* Supported Formats */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {['MP3', 'WAV', 'M4A', 'AAC', 'OGG'].map((format) => (
                <span key={format} className="px-3 py-1 bg-white/60 rounded-full text-xs font-medium text-gray-600 border border-gray-200">
                  {format}
                </span>
              ))}
            </div>
            
            {/* Upload Button */}
            <button className="
              inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 
              text-white font-medium rounded-xl shadow-lg hover:shadow-xl 
              transform hover:scale-105 transition-all duration-300
              focus:outline-none focus:ring-4 focus:ring-blue-500/25
            ">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Choose File
            </button>
          </div>
          
          {/* Drag Overlay */}
          {isDragOver && (
            <div className="absolute inset-0 bg-purple-500/10 rounded-2xl flex items-center justify-center">
              <div className="text-purple-600 text-2xl font-bold">📁</div>
            </div>
          )}
        </div>
      </div>
      
      {/* Selected File Display */}
      {selectedFile && (
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🎵</span>
            </div>
            <div className="flex-1">
              <p className="font-medium text-green-800">{selectedFile.name}</p>
              <p className="text-sm text-green-600">{formatFileSize(selectedFile.size)}</p>
            </div>
            <div className="text-green-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
