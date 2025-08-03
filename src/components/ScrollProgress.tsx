'use client'

import { useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        setProgress(self.progress * 100);
      },
    });
  });

  return (
    <div className="fixed top-0 left-0 z-[60] w-full h-1">
      <div 
        className="h-full bg-primary"
        style={{ width: `${progress}%`}}
      />
    </div>
  )
}
