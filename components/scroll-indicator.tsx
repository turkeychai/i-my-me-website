"use client"

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-[fadeIn_1s_ease-out_1.2s_forwards]">
      <span className="font-serif text-xs text-muted-foreground tracking-widest">scroll</span>
      <div className="w-px h-8 bg-border relative overflow-hidden">
        <div className="absolute inset-x-0 h-1/2 bg-accent animate-[scrollLine_2s_ease-in-out_infinite]" />
      </div>
    </div>
  )
}
