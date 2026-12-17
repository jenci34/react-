export default function ChatIcon({ size = 32, bubbleColor = '#ffffff', dotColor = '#800020' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 5C12.95 5 4 12.6 4 22c0 4.7 2.2 8.9 5.8 11.9L8 42l8.4-4.3c2.5.8 5.2 1.3 7.6 1.3 11.05 0 20-7.6 20-17S35.05 5 24 5z"
        fill={bubbleColor}
      />
      <circle cx="15.5" cy="22" r="2.8" fill={dotColor} />
      <circle cx="24" cy="22" r="2.8" fill={dotColor} />
      <circle cx="32.5" cy="22" r="2.8" fill={dotColor} />
    </svg>
  )
}

export function CloseIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SendIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3.4 20.4l17.5-7.7c.8-.35.8-1.45 0-1.8L3.4 3.2c-.7-.3-1.4.4-1.1 1.1L4.9 11l8.6 1-8.6 1-2.6 6.7c-.3.7.4 1.4 1.1 1.1z"
        fill="currentColor"
      />
    </svg>
  )
}
