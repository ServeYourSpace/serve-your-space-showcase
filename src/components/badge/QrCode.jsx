import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

/** QR code drawn as inline SVG (sharp on screen and in print). */
export default function QrCode({ value, size = 160, color = '#32106b', className }) {
  const [svg, setSvg] = useState('');

  useEffect(() => {
    let alive = true;
    QRCode.toString(value, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } })
      .then((s) => alive && setSvg(s.replace('<svg ', '<svg width="100%" height="100%" ')))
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
      style={typeof size === 'number' ? { width: size, height: size } : undefined}
      // generated locally by the qrcode library from our own URL
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
