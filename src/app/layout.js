"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import "./globals.css"; // global styles

export default function RootLayout({ children }) {
  // const [isDarkMode, setIsDarkMode] = useState(false);

  // // Load saved theme on mount
  // useEffect(() => {
  //   const savedTheme = localStorage.getItem("theme");
  //   if (savedTheme === "dark") {
  //     setIsDarkMode(true);
  //     document.documentElement.classList.add("dark");
  //   }
  // }, []);

  // const toggleTheme = () => {
  //   setIsDarkMode(!isDarkMode);
  //   if (!isDarkMode) {
  //     document.documentElement.classList.add("dark");
  //     localStorage.setItem("theme", "dark");
  //   } else {
  //     document.documentElement.classList.remove("dark");
  //     localStorage.setItem("theme", "light");
  //   }
  // };

  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        {/*  Dark Mode Toggle */}
        {/* <motion.div
          className="fixed top-4 right-4 z-50"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="bg-background/80 backdrop-blur-sm"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </motion.div> */}

        {/*  Layout wrapper (Navbar, Footer, etc.) */}
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
