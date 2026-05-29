'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Screenshot } from '@/lib/projects'

function ScreenshotItem({ shot }: { shot: Screenshot }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <div>
      <div className="relative w-full rounded-xl technical-border overflow-hidden bg-surface-container">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1200}
          height={675}
          className="w-full h-auto"
          onError={() => setFailed(true)}
        />
      </div>
      <p className="mt-2 font-label-mono text-[11px] text-outline text-center leading-relaxed px-4">
        {shot.caption}
      </p>
    </div>
  )
}

export default function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="space-y-5">
      {screenshots.map((shot, i) => (
        <ScreenshotItem key={i} shot={shot} />
      ))}
    </div>
  )
}
