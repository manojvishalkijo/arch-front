"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
} from "motion/react";
import { useRef, useState } from "react";

// ================= FloatingDock =================
export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: { title: string; icon: React.ElementType; href: string }[];
  desktopClassName?: string;
  mobileClassName?: string;
}) => (
  <>
    <FloatingDockDesktop items={items} className={desktopClassName} />
  </>
);

// ================= Desktop Dock =================
type FloatingDockDesktopProps = {
  items: { title: string; icon: React.ElementType; href: string }[];
  className?: string;
};

const FloatingDockDesktop: React.FC<FloatingDockDesktopProps> = ({
  items,
  className,
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden h-16 items-end gap-3 rounded-2xl px-12 pb-0 md:flex",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer key={item.title} mouseX={mouseX} {...item} />
      ))}
    </motion.div>
  );
};

// ================= Icon with Animation =================
function IconContainer({
  mouseX,
  title,
  icon: Icon,
  href,
}: {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ElementType;
  href: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // distance from cursor → size transform
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const size = useSpring(
    useTransform(distance, [-150, 0, 150], [40, 80, 40]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );
  const iconSize = useSpring(
    useTransform(distance, [-150, 0, 150], [20, 40, 20]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );

  const [hovered, setHovered] = useState(false);

  return (
    <a href={href} className="flex flex-col items-center gap-2">
      <motion.div
        ref={ref}
        style={{ width: size, height: size }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center justify-center rounded-full bg-white transition-colors duration-200 hover:bg-black group"
      >
        <motion.div
          style={{ width: iconSize, height: iconSize }}
          className="flex items-center justify-center"
        >
          {/* ✅ Direct component usage (no cloneElement) */}
          <Icon className="w-full h-full text-black group-hover:text-white" />
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            className="text-xs font-medium text-white"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
}
