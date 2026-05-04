"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  uploadMedicalFile,
  getPatientMedicalRecords,
  getFileDownloadUrl,
  deleteMedicalRecord,
} from "@/services/storage.service";
import { MedicalRecord } from "@/types";
import { formatDate } from "@/lib/utils";
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Loader2,
  ImageIcon,
} from "lucide-react";
import { toast } from "sonner";

interface MedicalRecordsProps {
  patientId: string;
  initialRecords?: MedicalRecord[];
}

const MedicalRecords = ({ patientId, initialRecords = [] }: MedicalRecordsProps) => {
  const [records, setRecords] = useState<MedicalRecord[]>(initialRecords);
  const [isUploading, setIsUploading] = useState(false);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF and image files are allowed");
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    setIsUploading(true);
    try {
      const record = await uploadMedicalFile(patientId, file, description);
      setRecords((prev) => [record as unknown as MedicalRecord, ...prev]);
      setDescription("");
      toast.success("File uploaded successfully");
    } catch {
      toast.error("Failed to upload file");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDownload = async (fileId: string, fileName: string) => {
    try {
      const url = await getFileDownloadUrl(fileId);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
    } catch {
      toast.error("Failed to download file");
    }
  };

  const handleDelete = async (recordId: string, fileId: string) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    try {
      await deleteMedicalRecord(recordId, fileId);
      setRecords((prev) => prev.filter((r) => r.$id !== recordId));
      toast.success("Record deleted");
    } catch {
      toast.error("Failed to delete record");
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return <ImageIcon className="h-5 w-5" />;
    return <FileText className="h-5 w-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="rounded-lg border border-dark-500 bg-dark-400 p-4 space-y-3">
        <h3 className="font-semibold text-white">Upload Medical Record</h3>
        <Input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-dark-300 border-dark-500"
        />
        <div className="flex gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,image/*"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload File
              </>
            )}
          </Button>
          <p className="text-xs text-dark-600 self-center">
            PDF or images, max 10MB
          </p>
        </div>
      </div>

      {/* Records List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-white">
          Medical Records ({records.length})
        </h3>

        {records.length === 0 ? (
          <div className="text-center py-8 text-dark-600 border border-dark-500 rounded-lg">
            No medical records uploaded yet
          </div>
        ) : (
          records.map((record) => (
            <div
              key={record.$id}
              className="flex items-center justify-between p-3 rounded-lg border border-dark-500 bg-dark-400 hover:bg-dark-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="text-green-500">
                  {getFileIcon(record.fileType)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    {record.fileName}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {formatFileSize(record.fileSize)}
                    </Badge>
                    <span className="text-xs text-dark-600">
                      {formatDate(record.uploadedAt)}
                    </span>
                  </div>
                  {record.description && (
                    <p className="text-xs text-dark-600 mt-1">
                      {record.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDownload(record.fileId, record.fileName)}
                  className="text-green-500 hover:text-green-400"
                  aria-label="Download file"
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(record.$id, record.fileId)}
                  className="text-red-500 hover:text-red-400"
                  aria-label="Delete record"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export const MedicalRecordsSkeleton = () => (
  <div className="space-y-3">
    {[1, 2, 3].map((i) => (
      <Skeleton key={i} className="h-16 w-full" />
    ))}
  </div>
);

export default MedicalRecords;
