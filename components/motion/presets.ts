import type { Variants } from "framer-motion";

export const signatureEase = [0.22, 1, 0.36, 1] as const;
export const cardStagger = 0.064;
export const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: signatureEase } },
};
