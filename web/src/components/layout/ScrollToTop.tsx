"use client";

import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import IconButton from "@mui/material/IconButton";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function ScrollToTop() {
  const [show, setShow] = useState<boolean>(false);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Get reference to the main element
    mainRef.current = document.querySelector("section");

    const handleScroll = () => {
      if (mainRef.current && mainRef.current.scrollTop > 200) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    const mainElement = mainRef.current;
    if (mainElement) {
      mainElement.addEventListener("scroll", handleScroll);
    }

    // Cleanup
    return () => {
      if (mainElement) {
        mainElement.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const handleClick = () => {
    if (mainRef.current) {
      mainRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <IconButton
            aria-label="Scroll to top"
            onClick={handleClick}
            sx={{
              position: "fixed",
              bottom: 0,
              right: 0,
              mb: 3,
              mr: 3,
              zIndex: 10,
              backgroundColor: (theme) => theme.vars?.palette.primary.dark,
              color: (theme) => theme.vars?.palette.primary.contrastText,
              "&:hover": {
                backgroundColor: (theme) => theme.vars?.palette.primary.main,
              },
            }}
          >
            <ArrowUpwardIcon />
          </IconButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
