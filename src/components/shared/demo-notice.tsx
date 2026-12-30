type DemoNoticeProps = {
  children: string
}

export function DemoNotice({ children }: DemoNoticeProps) {
  return (
    <p className="w-fit rounded-lg border border-dashed border-input px-2.5 py-1 text-sm text-muted-foreground">
      {children}
    </p>
  )
}
