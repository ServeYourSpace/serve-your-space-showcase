import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

/** QR code drawn as inline SVG (sharp on screen and in print). */
export default function QrCode({ value, size = 160, color = '#32106b', className }) {
  const [svg, setSvg] = useState('');

  useEffect(() => {
    let alive = true;
    QRCode.toString(value, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } })
      .then((s) => alive && setSvg(s))
      .catch(() => alive && setSvg(''));
    return () => {
      alive = false;
    };
  }, [value, color]);

  return (
    <div
      role="img"
      aria-label={value}
      className={className}
      style={{ width: size, height: size }}
      // generated locally by the qrcode library from our own URL
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
