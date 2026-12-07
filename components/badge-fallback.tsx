import Image from 'next/image'
import { BADGE_IDENTITY } from '@/lib/badge-config'

/** Static badge shown when WebGL is unavailable. */
export function BadgeFallback() {
  return (
    <div className="flex h-full flex-col items-center pt-0">
      <div className="h-1/4 w-6 bg-accent" aria-hidden="true" />
      <div className="flex w-64 -rotate-3 flex-col gap-4 rounded-2xl bg-foreground p-5 text-background shadow-2xl">
        <div className="mx-auto h-2 w-14 rounded-full bg-background/20" />
        <Image
          src={BADGE_IDENTITY.avatar}
          alt=""
          width={224}
          height={224}
          className="aspect-square w-full rounded-lg object-cover"
        />
        <div className="flex flex-col gap-1">
          <p className="text-xl font-bold leading-tight">{BADGE_IDENTITY.name}</p>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {BADGE_IDENTITY.role}
          </p>
        </div>
      </div>
    </div>
  )
}
