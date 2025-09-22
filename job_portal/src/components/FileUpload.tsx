'use client';

import { useState, useCallback } from 'react';
import styles from './file-upload.module.css';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  maxSize?: number; // in MB
  className?: string;
}

interface UploadError {
  message: string;
  type: 'size' | 'type' | 'general';
}

export default function FileUpload({ 
  onFileSelect, 
  accept = '.pdf,.doc,.docx',
  maxSize = 5, // 5MB default
  className = ''
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [error, setError] = useState<UploadError | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const validateFile = (file: File): UploadError | null => {
    // Check file size (convert MB to bytes)
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return {
        message: `File size must be less than ${maxSize}MB`,
        type: 'size'
      };
    }

    // Check file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    const allowedExtensions = ['.pdf', '.doc', '.docx'];
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
      return {
        message: 'Only PDF and Word documents are allowed',
        type: 'type'
      };
    }

    return null;
  };

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    setIsUploading(true);

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setIsUploading(false);
      return;
    }

    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUploadedFile(file);
      onFileSelect(file);
    } catch (err) {
      setError({
        message: 'Failed to upload file. Please try again.',
        type: 'general'
      });
    } finally {
      setIsUploading(false);
    }
  }, [onFileSelect, maxSize]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const removeFile = () => {
    setUploadedFile(null);
    setError(null);
    onFileSelect(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return '📄';
      case 'doc':
      case 'docx':
        return '📝';
      default:
        return '📎';
    }
  };

  return (
    <div className={`${styles.fileUpload} ${className}`}>
      <div className={styles.uploadLabel}>
        <span className={styles.required}>*</span> Resume/CV
        <span className={styles.supportedFormats}>
          (PDF, Word documents - Max {maxSize}MB)
        </span>
      </div>

      {!uploadedFile ? (
        <div
          className={`${styles.dropZone} ${dragActive ? styles.dragActive : ''} ${error ? styles.error : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className={styles.fileInput}
            accept={accept}
            onChange={handleChange}
            disabled={isUploading}
          />
          
          {isUploading ? (
            <div className={styles.uploading}>
              <div className={styles.spinner}></div>
              <p>Uploading...</p>
            </div>
          ) : (
            <label htmlFor="file-upload" className={styles.uploadContent}>
              <div className={styles.uploadIcon}>📁</div>
              <div className={styles.uploadText}>
                <p><strong>Click to upload</strong> or drag and drop</p>
                <p className={styles.uploadSubtext}>PDF, DOC, DOCX (max {maxSize}MB)</p>
              </div>
            </label>
          )}
        </div>
      ) : (
        <div className={styles.filePreview}>
          <div className={styles.fileInfo}>
            <div className={styles.fileIcon}>
              {getFileIcon(uploadedFile.name)}
            </div>
            <div className={styles.fileDetails}>
              <div className={styles.fileName}>{uploadedFile.name}</div>
              <div className={styles.fileSize}>{formatFileSize(uploadedFile.size)}</div>
            </div>
          </div>
          <button
            type="button"
            className={styles.removeButton}
            onClick={removeFile}
            title="Remove file"
          >
            ×
          </button>
        </div>
      )}

      {error && (
        <div className={styles.errorMessage}>
          <span className={styles.errorIcon}>⚠️</span>
          {error.message}
        </div>
      )}

      <div className={styles.uploadHelp}>
        <h4>Upload Guidelines:</h4>
        <ul>
          <li>File formats: PDF, DOC, DOCX only</li>
          <li>Maximum file size: {maxSize}MB</li>
          <li>Ensure your resume is up-to-date and well-formatted</li>
          <li>Include relevant experience and skills for this position</li>
        </ul>
      </div>
    </div>
  );
}