"use client";

import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner, Html5QrcodeError, Html5QrcodeResult } from 'html5-qrcode';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle, PackageSearch, VideoOff } from 'lucide-react';
import Link from 'next/link';

export function QrScanner() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    const onScanSuccess = (decodedText: string, decodedResult: Html5QrcodeResult) => {
      scanner.clear();
      setScanResult(decodedText);
      setError(null);
    };

    const onScanFailure = (errorMessage: string, error: Html5QrcodeError) => {
      // Ignore "QR code not found" errors
      if (!errorMessage.includes("NotFound")) {
        // console.error(`QR error = ${errorMessage}`);
        // setError("Could not scan QR code. Please try again.");
      }
    };
    
    scanner.render(onScanSuccess, onScanFailure);

    return () => {
      // This check is to prevent errors on unmount if scanner is already cleared.
      if (scanner && scanner.getState()) {
        scanner.clear().catch(err => console.error("Failed to clear scanner", err));
      }
    };
  }, [isClient]);

  const renderResult = () => {
    if (!scanResult) return null;

    try {
        const data = JSON.parse(scanResult);
        if(data.productId && data.expiryDate) {
            return (
                <div className='space-y-4 text-center'>
                    <CheckCircle className='w-16 h-16 text-green-500 mx-auto' />
                    <h3 className='text-xl font-semibold'>Product Found</h3>
                    <p>Product ID: <span className='font-mono bg-muted px-2 py-1 rounded'>{data.productId}</span></p>
                    <p>Expiry Date: <span className='font-mono bg-muted px-2 py-1 rounded'>{new Date(data.expiryDate).toLocaleDateString()}</span></p>
                    <Button asChild className='mt-4'>
                        <Link href={`/products/${data.productId}`}>View Product Details</Link>
                    </Button>
                </div>
            )
        }
    } catch (e) {
        // Not a valid JSON, just display the raw text
    }

    return (
        <div className='space-y-4 text-center'>
            <PackageSearch className='w-16 h-16 text-primary mx-auto' />
            <h3 className='text-xl font-semibold'>Scan Result</h3>
            <p className='text-muted-foreground break-all'>{scanResult}</p>
        </div>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Scan QR Code</CardTitle>
        <CardDescription>Position the QR code within the frame to scan it.</CardDescription>
      </CardHeader>
      <CardContent>
        {isClient ? (
          scanResult ? renderResult() : <div id="qr-reader" className="w-full"></div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center bg-muted rounded-md">
            <VideoOff className="w-12 h-12 text-muted-foreground"/>
            <p className="mt-4 text-muted-foreground">Initializing camera...</p>
          </div>
        )}
        {error && (
            <div className='mt-4 flex items-center justify-center gap-2 text-sm text-destructive'>
                <AlertCircle className='w-4 h-4' />
                <p>{error}</p>
            </div>
        )}
      </CardContent>
      {scanResult && (
        <CardFooter>
            <Button variant="outline" onClick={() => setScanResult(null)} className='w-full'>
                Scan Another Code
            </Button>
        </CardFooter>
      )}
    </Card>
  );
}
