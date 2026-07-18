import { DocsSidebar } from "@/components/docs-sidebar"

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto flex max-w-[1440px] gap-6 px-4 py-8">
      <DocsSidebar />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
