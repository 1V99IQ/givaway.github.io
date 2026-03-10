import { generateQRCode } from "../utils/qrGenerator";
import type { Role } from "../types";

interface QRCodeDisplayProps {
  data: { name: string; email?: string; password?: string };
  size?: number;
  viewerRole: Role;
  className?: string;
}

export function QRCodeDisplay({ data, size = 200, viewerRole, className = "" }: QRCodeDisplayProps) {
  // Rule: Only Owner sees password in QR. Admins/Reviewers see Name + Email only.
  const qrData = viewerRole === "owner" 
    ? JSON.stringify({ name: data.name, email: data.email, password: data.password })
    : JSON.stringify({ name: data.name, email: data.email });

  const qr = generateQRCode(qrData, 10, "M");
  const moduleCount = qr.getModuleCount();
  const cellSize = size / moduleCount;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${moduleCount * cellSize} ${moduleCount * cellSize}`}
      className={className}
    >
      {Array.from({ length: moduleCount }).map((_, row) =>
        Array.from({ length: moduleCount }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={col * cellSize}
            y={row * cellSize}
            width={cellSize}
            height={cellSize}
            fill={qr.isDark(row, col) ? "#818cf8" : "white"}
          />
        ))
      )}
    </svg>
  );
}