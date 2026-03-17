"use client";

import { useState, useCallback } from "react";

interface UploadOptions {
  onProgress?: (progress: number) => void;
}

export function useUpload(options: UploadOptions = {}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const uploadFile = useCallback(
    async (file: File): Promise<{ success: boolean; url?: string; error?: string }> => {
      try {
        setUploading(true);
        setProgress(0);

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        setProgress(100);
        return { success: true, url: result.data.url };
      } catch (err) {
        return {
          success: false,
          error: err instanceof Error ? err.message : "Upload failed",
        };
      } finally {
        setUploading(false);
      }
    },
    []
  );

  const uploadMultiple = useCallback(
    async (files: File[]): Promise<{ success: boolean; urls?: string[]; error?: string }> => {
      try {
        setUploading(true);
        setProgress(0);

        const formData = new FormData();
        files.forEach((file) => {
          formData.append("files", file);
        });

        const response = await fetch("/api/upload", {
          method: "PUT",
          body: formData,
        });

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        setProgress(100);
        return {
          success: true,
          urls: result.data.map((file: any) => file.url),
        };
      } catch (err) {
        return {
          success: false,
          error: err instanceof Error ? err.message : "Upload failed",
        };
      } finally {
        setUploading(false);
      }
    },
    []
  );

  return {
    uploadFile,
    uploadMultiple,
    uploading,
    progress,
  };
}
