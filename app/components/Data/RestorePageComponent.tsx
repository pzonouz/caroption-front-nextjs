"use client";

import { Box, Button } from "@mui/material";
import { useState } from "react";
import UploadFileIcon from "@mui/icons-material/UploadFile";

export const RestorePageComponent = () => {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<string>("");
  const [isRestoring, setIsRestoring] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please choose a backup file first.");
      return;
    }

    setIsRestoring(true);
    setProgress("");

    const controller = new AbortController();
    const url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/restore-backup?force=true`;

    try {
      const response = await fetch(url, {
        method: "POST",
        body: file,
        signal: controller.signal,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Failed to start restore");
      }

      const reader = response.body?.getReader();
      if (!reader) {
        alert("No output received.");
        return;
      }

      const decoder = new TextDecoder("utf-8");

      // Stream output as it arrives
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        setProgress((prev) => prev + chunk);
      }

      setProgress((prev) => prev + "\n✅ Restore completed successfully!");
    } catch (err: any) {
      setProgress((prev) => prev + `\n❌ Error: ${err.message}`);
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <Box className="h-screen grid items-center justify-items-center">
      <Box className="flex flex-col items-center gap-2">
        <h2>بازیابی بکآپ</h2>

        <Button
          fullWidth
          variant="contained"
          component="label"
          startIcon={<UploadFileIcon />}
        >
          انتخاب فایل
          <input
            hidden
            disabled={isRestoring}
            type="file"
            accept=".tar.gz"
            onChange={(e) => setFile(e.target?.files?.[0] || null)}
          />
        </Button>

        <Button
          fullWidth
          color="primary"
          variant="contained"
          onClick={handleUpload}
          disabled={!file || isRestoring}
        >
          {isRestoring ? "... درحال بازیابی" : "بازیابی"}
        </Button>

        {progress && (
          <pre
            style={{
              marginTop: "1.5rem",
              whiteSpace: "pre-wrap",
              background: "#111",
              color: "#0f0",
              padding: "1rem",
              borderRadius: "6px",
              height: "300px",
              overflowY: "auto",
              fontSize: "0.9rem",
            }}
          >
            {progress}
          </pre>
        )}
      </Box>
    </Box>
  );
};
