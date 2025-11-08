import React from 'react';

export const AceLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}>
    <g fill="#A63A3A">
      {/* Define one diamond shape */}
      <defs>
        <path id="diamond" d="M 50 20 L 65 35 L 50 50 L 35 35 Z" />
      </defs>

      {/* Use the diamond shape and rotate it */}
      <use href="#diamond" />
      <use href="#diamond" transform="rotate(45 50 50)" />
      <use href="#diamond" transform="rotate(90 50 50)" />
      <use href="#diamond" transform="rotate(135 50 50)" />
      <use href="#diamond" transform="rotate(180 50 50)" />
      <use href="#diamond" transform="rotate(225 50 50)" />
      <use href="#diamond" transform="rotate(270 50 50)" />
      <use href="#diamond" transform="rotate(315 50 50)" />
    </g>
  </svg>
);
