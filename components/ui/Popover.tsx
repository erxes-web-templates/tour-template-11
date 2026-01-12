"use client"

import React, { useEffect, useRef } from "react"

export function Popover({
  open,
  onClose,
  anchorClassName,
  panelClassName,
  anchor,
  children,
  onAnchorEnter,
  onAnchorLeave,
  onPanelEnter,
  onPanelLeave,
}: {
  open: boolean
  onClose: () => void
  anchorClassName?: string
  panelClassName?: string
  anchor: React.ReactNode
  children: React.ReactNode
  onAnchorEnter?: () => void
  onAnchorLeave?: () => void
  onPanelEnter?: () => void
  onPanelLeave?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!open) return
      const target = e.target as Node
      if (ref.current && !ref.current.contains(target)) onClose()
    }
    function onEsc(e: KeyboardEvent) {
      if (!open) return
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("mousedown", onDocClick)
    document.addEventListener("keydown", onEsc)
    return () => {
      document.removeEventListener("mousedown", onDocClick)
      document.removeEventListener("keydown", onEsc)
    }
  }, [open, onClose])

  return (
    <div ref={ref} className="relative">
      <div className={anchorClassName} onMouseEnter={onAnchorEnter} onMouseLeave={onAnchorLeave}>
        {anchor}
      </div>

      {open && (
        <div
          onMouseEnter={onPanelEnter}
          onMouseLeave={onPanelLeave}
          className={
            panelClassName ??
            "absolute left-0 top-[calc(100%+10px)] z-50 w-[min(520px,90vw)] rounded-2xl bg-white shadow-lg ring-1 ring-slate-200"
          }
        >
          {children}
        </div>
      )}
    </div>
  )
}
