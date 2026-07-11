"use client";

import { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function QRScanner({
  onScanSuccess,
}: {
  onScanSuccess: (decodedText: string) => void;
}) {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    if (!scannerRef.current || !isScanning) return;

    // Initialize scanner
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    );

    scanner.render(
      (decodedText) => {
        setIsScanning(false);
        scanner.clear();
        onScanSuccess(decodedText);
      },
      (error) => {
        // Handle scan errors silently
      }
    );

    return () => {
      scanner.clear().catch(console.error);
    };
  }, [isScanning, onScanSuccess]);

  if (!isScanning) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg border border-dashed">
        <p className="text-sm text-muted-foreground mb-4">Scanner dijeda.</p>
        <button 
          onClick={() => setIsScanning(true)}
          className="text-primary font-medium hover:underline"
        >
          Mulai Scan Ulang
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <div id="qr-reader" ref={scannerRef} className="w-full" />
    </div>
  );
}
