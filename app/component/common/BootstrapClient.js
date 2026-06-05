// app/BootstrapClient.js
"use client"; // Mark as a Client Component

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // Dynamically import Bootstrap's JavaScript
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null; // This component renders nothing
}