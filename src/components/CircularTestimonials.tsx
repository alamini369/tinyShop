"use client";

/**
 * Customer reviews, one at a time.
 *
 * Adapted from the owner's supplied circular-testimonials component:
 * - Big photo circles are replaced by initials circles (the shop has no
 *   customer photos; the reviews are sample text in src/lib/products.ts).
 * - No autoplay by owner choice: the review changes only on arrow clicks.
 * - Colors come from the theme variables in globals.css (.circ-*), not
 *   from props, and there is no styled-jsx block.
 * - Arrow keys work only while focus is inside this section (the supplied
 *   component listened on the whole window, which hijacked page scrolling).
 * - Reduced-motion users get instant swaps instead of animation.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Testimonial } from "@/lib/products";

/* "Maya R." -> "MR" */
function initialsOf(name: string): string {
  return name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function calculateGap(width: number) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) {
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  }
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export function CircularTestimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  // State
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const testimonialsLength = testimonials.length;
  const activeTestimonial = testimonials[activeIndex];

  // Responsive gap calculation
  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Navigation handlers (arrows only — no autoplay, by owner choice)
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
  }, [testimonialsLength]);
  const handlePrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonialsLength) % testimonialsLength
    );
  }, [testimonialsLength]);

  // Keyboard navigation: left/right arrows, handled on the wrapper element
  // below via onKeyDown. That way it works whenever focus is on anything
  // inside this section (the arrow buttons), and page scrolling elsewhere
  // is untouched. (The supplied component listened on the whole window,
  // which hijacked arrow-key scrolling for the entire page.)

  // Compute transforms for each circle (always show 3: left, center, right)
  function getCircleStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft =
      (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight =
      (activeIndex + 1) % testimonialsLength === index;
    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    // Hide all other circles
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  if (!activeTestimonial) return null;

  const quoteVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };
  const swapDuration = reduceMotion ? 0 : 0.3;

  return (
    <div
      className="circ-wrap"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") handlePrev();
        else if (event.key === "ArrowRight") handleNext();
      }}
    >
      <div className="circ-grid">
        {/* Initials circles */}
        <div className="circ-avatars" ref={imageContainerRef}>
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="circ-avatar"
              aria-hidden={index !== activeIndex}
              style={getCircleStyle(index)}
            >
              <span className="circ-initials" aria-hidden="true">
                {initialsOf(testimonial.name)}
              </span>
            </div>
          ))}
        </div>

        {/* Review text */}
        <div className="circ-content">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeIndex}
              className="circ-quote"
              variants={quoteVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: swapDuration, ease: "easeInOut" }}
            >
              <div className="circ-stars" aria-hidden="true">
                ★★★★★
              </div>
              <h3 className="circ-name">{activeTestimonial.name}</h3>
              <p className="circ-note">{activeTestimonial.note}</p>
              <motion.p className="circ-text">
                {activeTestimonial.quote.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={
                      reduceMotion
                        ? false
                        : { filter: "blur(10px)", opacity: 0, y: 5 }
                    }
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.22,
                      ease: "easeInOut",
                      delay: reduceMotion ? 0 : 0.025 * i,
                    }}
                    style={{ display: "inline-block" }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </motion.blockquote>
          </AnimatePresence>

          <div className="circ-arrows">
            <button
              type="button"
              className="circ-arrow"
              onClick={handlePrev}
              aria-label="Previous review"
            >
              <FaArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="circ-arrow"
              onClick={handleNext}
              aria-label="Next review"
            >
              <FaArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Announced to screen readers when the review changes */}
      <p className="circ-status" role="status">
        Review {activeIndex + 1} of {testimonialsLength}:{" "}
        {activeTestimonial.name}
      </p>
    </div>
  );
}
