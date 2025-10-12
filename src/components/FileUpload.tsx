import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Upload, File, X, Link as LinkIcon, CheckCircle, AlertCircle } from 'lucide-react';
import { storage } from '../firebaseConfig';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';

interface FileUploadProps {
  onUploadComplete: (url: string, fileName: string, fileType: string) => void;
  accept?: string;
  maxSizeMB?: number;
  folder?: string;
  allowGoogleDrive?: boolean;
}

export function FileUpload({
  onUploadComplete,
  accept = '*',
  maxSizeMB = 100,
  folder = 'uploads',
  allowGoogleDrive = true
}: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [googleDriveUrl, setGoogleDriveUrl] = useState('');
  const [uploadMode, setUploadMode] = useState<'file' | 'drive'>('file');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      setError(`File size exceeds ${maxSizeMB}MB limit`);
      return;
    }

    setSelectedFile(file);
    setError('');
  };

  const handleFileUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setError('');
    setProgress(0);

    try {
      // Create a unique filename
      const timestamp = Date.now();
      const sanitizedName = selectedFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const fileName = `${timestamp}_${sanitizedName}`;
      const storageRef = ref(storage, `${folder}/${fileName}`);

      // Upload file
      const uploadTask = uploadBytesResumable(storageRef, selectedFile);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          // Track progress
          const progressPercent = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(progressPercent);
        },
        (error) => {
          console.error('Upload error:', error);
          setError('Failed to upload file: ' + error.message);
          setUploading(false);
        },
        async () => {
          // Upload completed successfully
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            onUploadComplete(downloadURL, selectedFile.name, selectedFile.type);
            setSelectedFile(null);
            setProgress(0);
          } catch (error: any) {
            setError('Failed to get download URL: ' + error.message);
          } finally {
            setUploading(false);
          }
        }
      );
    } catch (error: any) {
      console.error('Upload error:', error);
      setError('Failed to upload file: ' + error.message);
      setUploading(false);
    }
  };

  const handleGoogleDriveSubmit = () => {
    if (!googleDriveUrl.trim()) {
      setError('Please enter a Google Drive URL');
      return;
    }

    // Convert Google Drive sharing URL to direct download/view URL if needed
    let processedUrl = googleDriveUrl;

    // Extract file ID from various Google Drive URL formats
    const fileIdMatch = googleDriveUrl.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (fileIdMatch) {
      const fileId = fileIdMatch[1];
      // Use direct preview URL
      processedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
    }

    onUploadComplete(processedUrl, 'Google Drive File', 'application/google-drive');
    setGoogleDriveUrl('');
    setError('');
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setGoogleDriveUrl('');
    setError('');
    setProgress(0);
  };

  return (
    <div className="space-y-4">
      {/* Upload Mode Selector */}
      {allowGoogleDrive && (
        <div className="flex gap-2">
          <Button
            type="button"
            variant={uploadMode === 'file' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setUploadMode('file')}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload File
          </Button>
          <Button
            type="button"
            variant={uploadMode === 'drive' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setUploadMode('drive')}
          >
            <LinkIcon className="h-4 w-4 mr-2" />
            Google Drive Link
          </Button>
        </div>
      )}

      {/* File Upload Mode */}
      {uploadMode === 'file' && (
        <div className="space-y-3">
          <div className="border-2 border-dashed rounded-lg p-6 text-center">
            <Input
              type="file"
              accept={accept}
              onChange={handleFileSelect}
              disabled={uploading}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
              <p className="text-sm font-medium">
                {selectedFile ? selectedFile.name : 'Click to select a file'}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Maximum size: {maxSizeMB}MB
              </p>
            </label>
          </div>

          {selectedFile && !uploading && (
            <div className="flex items-center justify-between p-3 bg-secondary rounded">
              <div className="flex items-center gap-2">
                <File className="h-5 w-5" />
                <div>
                  <p className="text-sm font-medium">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={handleFileUpload}>
                  <Upload className="h-4 w-4 mr-1" />
                  Upload
                </Button>
                <Button size="sm" variant="outline" onClick={clearSelection}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {uploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Uploading...</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
            </div>
          )}
        </div>
      )}

      {/* Google Drive Link Mode */}
      {uploadMode === 'drive' && allowGoogleDrive && (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="drive-url">Google Drive Sharing URL</Label>
            <Input
              id="drive-url"
              type="url"
              placeholder="https://drive.google.com/file/d/..."
              value={googleDriveUrl}
              onChange={(e) => setGoogleDriveUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Paste the sharing link from Google Drive
            </p>
          </div>
          <Button
            type="button"
            onClick={handleGoogleDriveSubmit}
            disabled={!googleDriveUrl.trim()}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Add Google Drive Link
          </Button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-2">
          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}
    </div>
  );
}
