"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  File,
  FileImage,
  FileText,
  FileVideo,
  Folder,
  Search,
  Upload,
  Grid3X3,
  List,
  MoreVertical,
  Download,
  Trash2,
} from "lucide-react"

interface FileItem {
  id: string
  name: string
  type: "file" | "folder"
  fileType?: "image" | "document" | "video" | "other"
  size?: string
  modified?: string
}

interface FileManagerProps {
  files: FileItem[]
  view?: "grid" | "list"
  onViewChange?: (view: "grid" | "list") => void
  onUpload?: () => void
  onDownload?: (file: FileItem) => void
  onDelete?: (file: FileItem) => void
}

const fileIcons: Record<string, React.ElementType> = {
  folder: Folder,
  image: FileImage,
  document: FileText,
  video: FileVideo,
  other: File,
}

function FileManager({
  files,
  view = "grid",
  onViewChange,
  onUpload,
  onDownload,
  onDelete,
}: FileManagerProps) {
  const [search, setSearch] = React.useState("")
  const [selected, setSelected] = React.useState<string | null>(null)

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Files</CardTitle>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              className="h-7 w-48 pl-8 text-xs"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="secondary" size="sm" onClick={() => onViewChange?.(view === "grid" ? "list" : "grid")}>
            {view === "grid" ? <List className="h-3.5 w-3.5" /> : <Grid3X3 className="h-3.5 w-3.5" />}
          </Button>
          <Button size="sm" onClick={onUpload}>
            <Upload className="h-3.5 w-3.5" />
            Upload
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Folder className="mb-3 h-10 w-10 text-muted-foreground" strokeWidth={1} />
            <p className="text-sm text-muted-foreground">No files found</p>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((file) => {
              const Icon = file.type === "folder" ? Folder : fileIcons[file.fileType || "other"]
              return (
                <button
                  key={file.id}
                  onClick={() => setSelected(file.id === selected ? null : file.id)}
                  className={cn(
                    "group flex flex-col items-center rounded-lg border p-3 text-center transition-colors",
                    selected === file.id
                      ? "border-accent bg-accent/5"
                      : "border-border hover:border-border-strong hover:bg-selection"
                  )}
                >
                  <Icon
                    className={cn(
                      "mb-2 h-8 w-8",
                      file.type === "folder" ? "text-accent" : "text-muted-foreground"
                    )}
                    strokeWidth={1.5}
                  />
                  <p className="w-full truncate text-[13px] font-medium text-foreground">{file.name}</p>
                  {file.size && (
                    <p className="text-[11px] text-muted-foreground">{file.size}</p>
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="space-y-px">
            <div className="grid grid-cols-[1fr_100px_100px_40px] gap-4 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
              <span>Name</span>
              <span>Size</span>
              <span>Modified</span>
              <span />
            </div>
            {filtered.map((file) => {
              const Icon = file.type === "folder" ? Folder : fileIcons[file.fileType || "other"]
              return (
                <div
                  key={file.id}
                  className={cn(
                    "group grid grid-cols-[1fr_100px_100px_40px] items-center gap-4 rounded-md px-3 py-2 text-[13px] transition-colors",
                    selected === file.id ? "bg-accent/5" : "hover:bg-selection"
                  )}
                  onClick={() => setSelected(file.id === selected ? null : file.id)}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        file.type === "folder" ? "text-accent" : "text-muted-foreground"
                      )}
                      strokeWidth={1.5}
                    />
                    <span className="truncate font-medium text-foreground">{file.name}</span>
                  </div>
                  <span className="font-mono text-muted-foreground">{file.size || "—"}</span>
                  <span className="font-mono text-muted-foreground">{file.modified || "—"}</span>
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); onDownload?.(file) }}
                      className="rounded p-1 text-muted-foreground hover:bg-selection hover:text-foreground"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDelete?.(file) }}
                      className="rounded p-1 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { FileManager, type FileItem }
