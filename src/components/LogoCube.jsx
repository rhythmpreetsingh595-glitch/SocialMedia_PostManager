import React from 'react';

/**
 * A small always-spinning 3D cube used as the app's brand mark. Each face
 * carries one platform's color, so the cube visually reads as "every
 * platform, unified" — literal enough to be the page's signature element
 * without leaning on anyone's actual logo artwork.
 */
export default function LogoCube() {
  return (
    <div className="logo-cube-wrap" aria-hidden="true">
      <div className="logo-cube">
        <span className="cube-face cube-face--front" />
        <span className="cube-face cube-face--back" />
        <span className="cube-face cube-face--right" />
        <span className="cube-face cube-face--left" />
        <span className="cube-face cube-face--top" />
        <span className="cube-face cube-face--bottom" />
      </div>
    </div>
  );
}
