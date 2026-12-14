import React from 'react';

interface ConOpsMarkProps {
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Signature split-ring mark from ConOps Logo Build.ai
 */
export const ConOpsMark: React.FC<ConOpsMarkProps> = ({
  size = 28,
  color = '#cabe9e',
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 10C72.0914 10 90 27.9086 90 50C90 72.0914 72.0914 90 50 90C31.119 90 15.2943 76.9154 11.1066 59.3333H32.6815C35.9866 65.6761 42.4959 70 50 70C61.0457 70 70 61.0457 70 50C70 38.9543 61.0457 30 50 30C42.4959 30 35.9866 34.3239 32.6815 40.6667H11.1066C15.2943 23.0846 31.119 10 50 10Z"
      fill={color}
    />
  </svg>
);

export const ConOpsWordmark: React.FC<{ className?: string; height?: number }> = ({
  className = '',
  height = 28,
}) => (
  <img
    src="./assets/conops-wordmark.webp"
    alt="ConOps"
    className={className}
    style={{
      height: `${height}px`,
      width: 'auto',
      display: 'block',
      objectFit: 'contain',
      objectPosition: 'left center',
    }}
  />
);
