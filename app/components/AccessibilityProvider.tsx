"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "light" | "dark";
type Contrast = "normal" | "high";
type FontSize = "normal" | "large" | "extra-large";

interface AccessibilityContextProps {
  theme: Theme;
  contrast: Contrast;
  fontSize: FontSize;
  toggleTheme: () => void;
  toggleContrast: () => void;
  cycleFontSize: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextProps | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [contrast, setContrast] = useState<Contrast>("normal");
  const [fontSize, setFontSize] = useState<FontSize>("normal");
  const [mounted, setMounted] = useState<boolean>(false);

  // Sync state with localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("aa-theme") as Theme;
    const savedContrast = localStorage.getItem("aa-contrast") as Contrast;
    const savedFontSize = localStorage.getItem("aa-font-size") as FontSize;

    if (savedTheme) setTheme(savedTheme);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");

    if (savedContrast) setContrast(savedContrast);
    if (savedFontSize) setFontSize(savedFontSize);

    setMounted(true);
  }, []);

  // Update classes on documentElement when settings change
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;

    // Handle Theme
    if (theme === "dark" && contrast === "normal") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }

    // Handle Contrast
    if (contrast === "high") {
      root.classList.add("high-contrast");
      root.classList.remove("dark"); // high-contrast overrides dark mode styling for extreme clarity
    } else {
      root.classList.remove("high-contrast");
    }

    // Handle Font Size
    root.classList.remove("text-size-normal", "text-size-large", "text-size-xlarge");
    if (fontSize === "large") {
      root.classList.add("text-size-large");
    } else if (fontSize === "extra-large") {
      root.classList.add("text-size-xlarge");
    } else {
      root.classList.add("text-size-normal");
    }

    // Save preferences
    localStorage.setItem("aa-theme", theme);
    localStorage.setItem("aa-contrast", contrast);
    localStorage.setItem("aa-font-size", fontSize);
  }, [theme, contrast, fontSize, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleContrast = () => {
    setContrast((prev) => (prev === "normal" ? "high" : "normal"));
  };

  const cycleFontSize = () => {
    setFontSize((prev) => {
      if (prev === "normal") return "large";
      if (prev === "large") return "extra-large";
      return "normal";
    });
  };

  // Avoid hydration mismatch by waiting until mounted to render content fully
  // or providing a fallback. We will render children directly but without classes on root
  // until mounted, which is perfectly safe.
  return (
    <AccessibilityContext.Provider
      value={{
        theme,
        contrast,
        fontSize,
        toggleTheme,
        toggleContrast,
        cycleFontSize,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
};
