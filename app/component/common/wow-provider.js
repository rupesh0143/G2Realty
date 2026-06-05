"use client";

import { useEffect, useState } from "react";

export default function WOWProvider({ children }) {
  const [isWOWLoaded, setIsWOWLoaded] = useState(false);

  useEffect(() => {
    const loadWOW = async () => {
      try {
        // Load WOW.js script dynamically
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js";
        script.integrity =
          "sha512-Eak/29OTpb36LLo2r47IpVzPBLXnAMPAVypbSZiZ4Qkf8p/7S/XRG5xp7OKWPPYfJT6metI+IORkR5G8F900+g==";
        script.crossOrigin = "anonymous";
        script.referrerPolicy = "no-referrer";

        script.onload = () => {
          console.log("WOW.js script loaded");
          initializeWOW();
        };

        script.onerror = () => {
          console.error("Failed to load WOW.js script");
        };

        document.head.appendChild(script);

        return () => {
          if (document.head.contains(script)) {
            document.head.removeChild(script);
          }
        };
      } catch (error) {
        console.error("Error loading WOW.js:", error);
      }
    };

    const initializeWOW = () => {
      if (typeof window !== "undefined" && window.WOW) {
        try {
          const wow = new window.WOW({
            boxClass: "wow",
            animateClass: "animate__animated",
            offset: 0,
            mobile: true,
            live: true,
            callback: (box) => {
              console.log("WOW: animating " + box.tagName.toLowerCase());
            },
            scrollContainer: null,
            resetAnimation: true,
          });

          wow.init();
          setIsWOWLoaded(true);
          console.log("WOW.js initialized successfully!");

          // Debug: Log all elements with wow class
          const wowElements = document.querySelectorAll(".wow");
          console.log(`Found ${wowElements.length} elements with .wow class`);
        } catch (error) {
          console.error("Error initializing WOW.js:", error);
        }
      } else {
        console.error("WOW.js not available on window object");
      }
    };

    // Load WOW.js when component mounts
    loadWOW();
  }, []);

  return <>{children}</>;
}
