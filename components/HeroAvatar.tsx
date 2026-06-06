'use client'

import { motion } from 'framer-motion'

export function HeroAvatar() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-sm lg:max-w-none"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/*
        Spline embed — replace this placeholder when your scene is ready:

        import Spline from '@splinetool/react-spline/next'

        <Spline scene="https://prod.spline.design/YOUR-SCENE-ID/scene.splinecode" />
      */}
      <div
        role="img"
        aria-label="3D avatar — coming soon"
        className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-border bg-surface"
      >
        <div className="text-center px-6">
          <p className="font-serif text-lg text-foreground">3D avatar</p>
          <p className="mt-2 text-sm text-muted">Spline embed goes here</p>
        </div>
      </div>
    </motion.div>
  )
}
