import { PageHeader } from "@/components/common/page-header";
import { QrScanner } from "@/components/scan/qr-scanner";

export default function ScanPage() {
  return (
    <>
      <PageHeader
        title="Scan Product QR Code"
        description="Use your device's camera to quickly look up product details or add new items."
      />
      <div className="flex justify-center">
        <QrScanner />
      </div>
    </>
  );
}
