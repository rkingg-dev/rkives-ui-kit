"use client"

import { useState, useCallback } from "react"
import { useDropzone, type FileRejection } from "react-dropzone"
import { Upload, File, X, CheckCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i]
}

interface DropzoneFile extends File {
  preview?: string
}

interface DropzoneProps {
  onUpload?: (files: File[]) => void
  accept?: Record<string, string[]>
  maxSize?: number
  uploading?: boolean
}

function Dropzone({
  onUpload,
  accept = { "image/*": [] },
  maxSize = 5 * 1024 * 1024,
  uploading = false,
}: DropzoneProps) {
  const [files, setFiles] = useState<DropzoneFile[]>([])
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      setError(null)
      if (rejected.length > 0) {
        const rejection = rejected[0]
        if (rejection.errors[0]?.code === "file-too-large") {
          setError(`File too large. Max size is ${formatBytes(maxSize)}.`)
        } else {
          setError(rejection.errors[0]?.message || "File not accepted.")
        }
        return
      }
      const mapped = accepted.map((file) =>
        Object.assign(file, {
          preview: file.type.startsWith("image/")
            ? URL.createObjectURL(file)
            : undefined,
        })
      )
      setFiles(mapped)
    },
    [maxSize]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
  })

  const removeFile = () => {
    if (files[0]?.preview) URL.revokeObjectURL(files[0].preview)
    setFiles([])
    setError(null)
  }

  const handleUpload = () => {
    onUpload?.(files)
  }

  const borderColor = error
    ? "border-red-500"
    : isDragActive
      ? "border-accent"
      : files.length > 0
        ? "border-green-500"
        : "border-border"

  return (
    <div className="w-full max-w-md space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors",
          isDragActive && "border-accent bg-selection",
          !isDragActive && !error && files.length === 0 && "hover:border-border-strong",
          borderColor
        )}
      >
        <input {...getInputProps()} />
        {files.length > 0 ? (
          <DropzoneContent file={files[0]} onRemove={removeFile} />
        ) : (
          <DropzoneEmptyState
            isDragActive={isDragActive}
            error={error}
            formatBytes={formatBytes}
            maxSize={maxSize}
          />
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {files.length > 0 && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
            "bg-accent text-accent-foreground hover:bg-accent-hover",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              Upload
            </>
          )}
        </button>
      )}
    </div>
  )
}

interface DropzoneContentProps {
  file: DropzoneFile
  onRemove: () => void
}

function DropzoneContent({ file, onRemove }: DropzoneContentProps) {
  const isImage = file.type.startsWith("image/")

  return (
    <div className="flex w-full items-center gap-4">
      {isImage && file.preview ? (
        <img
          src={file.preview}
          alt={file.name}
          className="h-16 w-16 rounded-lg object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-selection">
          <File className="h-6 w-6 text-foreground-muted" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {file.name}
        </p>
        <p className="text-xs text-foreground-muted">{formatBytes(file.size)}</p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onRemove()
        }}
        className="rounded-full p-1 text-foreground-muted transition-colors hover:bg-selection hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

interface DropzoneEmptyStateProps {
  isDragActive: boolean
  error: string | null
  formatBytes: (bytes: number) => string
  maxSize: number
}

function DropzoneEmptyState({
  isDragActive,
  error,
  formatBytes,
  maxSize,
}: DropzoneEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      {error ? (
        <div className="rounded-full bg-red-100 p-3">
          <X className="h-6 w-6 text-red-500" />
        </div>
      ) : isDragActive ? (
        <div className="rounded-full bg-selection p-3">
          <Upload className="h-6 w-6 text-accent" />
        </div>
      ) : (
        <div className="rounded-full bg-selection p-3">
          <Upload className="h-6 w-6 text-foreground-muted" />
        </div>
      )}
      {isDragActive ? (
        <p className="text-sm font-medium text-accent">Drop your file here</p>
      ) : (
        <>
          <p className="text-sm text-foreground-muted">
            <span className="font-medium text-foreground">Click to upload</span> or drag
            and drop
          </p>
          <p className="text-xs text-foreground-muted">
            Max {formatBytes(maxSize)}
          </p>
        </>
      )}
    </div>
  )
}

export { Dropzone, DropzoneContent, DropzoneEmptyState, formatBytes }
