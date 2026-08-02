import React from 'react';
import { getPlatformMeta } from '../utils/platformMeta';

export default function PlatformBadge({ name, size = 'md' }) {
  const meta = getPlatformMeta(name);
  const Icon = meta.icon;
  return (
    <span className={`platform-badge platform-badge--${size}`}>
      <span
        className="platform-badge__icon"
        style={{ background: meta.bg, color: meta.color }}
      >
        <Icon size={size === 'sm' ? 12 : 14} strokeWidth={2.4} />
      </span>
      {name || 'Unknown platform'}
    </span>
  );
}
