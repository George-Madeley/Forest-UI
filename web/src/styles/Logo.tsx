"use client";

import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Logo() {
  const theme = useTheme();
  const [colorScheme, setColorScheme] = useState<"dark" | "light">(
    theme.palette.mode
  );

  useEffect(() => {
    const rootElement = document.documentElement;

    // Create a MutationObserver to observe changes to the attribute
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-toolpad-color-scheme"
        ) {
          const newScheme = rootElement.getAttribute(
            "data-toolpad-color-scheme"
          );
          setColorScheme(newScheme === "dark" ? "dark" : "light");
        }
      }
    });

    // Start observing the root HTML element for attribute changes
    observer.observe(rootElement, { attributes: true });

    // Cleanup when the component unmounts
    return () => observer.disconnect();
  }, []);

  return (
    <Image
      alt="logo"
      height={24}
      src={`/images/forest-ui-${colorScheme}.svg`}
      width={24}
    />
  );
}
