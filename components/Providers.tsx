"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { LightboxProvider } from "@/components/lightbox/Lightbox";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>{children}</LightboxProvider>
    </MotionConfig>
  );
}
