import React from 'react';
import QRCode from 'qrcode.react';

export default function QRViewer({ value, size = 160 }) {
  if (!value) return null;
  return (
    <div className="p-2 bg-white rounded shadow inline-block">
      <QRCode value={value} size={size} />
    </div>
  );
}
