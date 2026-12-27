import React from 'react';

// Keep in sync with packages/bruno-electron/resources/icons/restbee.svg
const RestBeeLogo = ({ width }) => {
  return (
    <svg width={width} viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M36 6 62 21v30L36 66 10 51V21Z" fill="#FFC22E" stroke="#FFC22E" strokeWidth="8" strokeLinejoin="round" />
      <ellipse cx="22" cy="34" rx="7" ry="13" transform="rotate(-50 22 34)" fill="#FFFFFF" />
      <ellipse cx="50" cy="34" rx="7" ry="13" transform="rotate(50 50 34)" fill="#FFFFFF" />
      <path d="M33 18 28 11M39 18 44 11" fill="none" stroke="#2B2118" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="36" cy="23" r="8" fill="#2B2118" />
      <ellipse cx="36" cy="44" rx="12" ry="16" fill="#2B2118" />
      <path d="M24 41H48M25 50H47" fill="none" stroke="#FFC22E" strokeWidth="4" />
      <circle cx="33" cy="22" r="1.6" fill="#FFFFFF" />
      <circle cx="39" cy="22" r="1.6" fill="#FFFFFF" />
    </svg>
  );
};

export default RestBeeLogo;
