"use client";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { PropsWithChildren } from "react";

export const Card: React.FC<PropsWithChildren> = ({ children }) => {
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: any) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  const maskImage = useMotionTemplate`radial-gradient(260px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div
      onMouseMove={onMouseMove}
      className="group relative h-full overflow-hidden rounded-2xl border border-sky-300/18 bg-[#06182b]/82 shadow-[0_24px_90px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(186,230,253,0.08)] ring-1 ring-white/[0.025] duration-500 hover:-translate-y-0.5 hover:border-sky-300/42 hover:bg-[#08213a]/90"
    >
      <div className="pointer-events-none">
        <div className="absolute inset-0 z-0 transition duration-1000 [mask-image:linear-gradient(black,transparent)]" />
        <motion.div className="absolute inset-0 z-10 bg-gradient-to-br from-sky-300/10 via-sky-100/12 to-blue-500/10 opacity-70 transition duration-1000 group-hover:opacity-100" style={style} />
        <motion.div className="absolute inset-0 z-10 opacity-0 mix-blend-overlay transition duration-1000 group-hover:opacity-100" style={style} />
      </div>
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
};
