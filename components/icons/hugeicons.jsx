"use client";

import React from "react";

// Standard Hugeicons stroke properties: 24x24 viewBox, stroke 1.5, round caps and joins
const defaultProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ShoppingBagIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M4 8.5C4 7.11929 5.11929 6 6.5 6H17.5C18.8807 6 20 7.11929 20 8.5V18C20 19.6569 18.6569 21 17 21H7C5.34315 21 4 19.6569 4 18V8.5Z" />
      <path d="M9 6V5C9 3.34315 10.3431 2 12 2C13.6569 2 15 3.34315 15 5V6" />
      <path d="M9 10V11" />
      <path d="M15 10V11" />
    </svg>
  );
}

export function SearchIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20L16 16" />
    </svg>
  );
}

export function MenuIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M4 7H20" />
      <path d="M4 12H20" />
      <path d="M4 17H20" />
    </svg>
  );
}

export function CloseIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M18 6L6 18" />
      <path d="M6 6L18 18" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M4 12H20" />
      <path d="M14 6L20 12L14 18" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M20 12H4" />
      <path d="M10 18L4 12L10 6" />
    </svg>
  );
}

export function EyeIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M2 12C2 12 5.5 5 12 5C18.5 5 22 12 22 12C22 12 18.5 19 12 19C5.5 19 2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function StarIcon({ className = "", size = 16, filled = false, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      {...defaultProps}
      fill={filled ? "currentColor" : "none"}
      {...props}
    >
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
    </svg>
  );
}

export function SparklesIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 3V6M12 18V21M3 12H6M18 12H21" />
      <path d="M12 6C12 9.31371 9.31371 12 6 12C9.31371 12 12 14.6863 12 18C12 14.6863 14.6863 12 18 12C14.6863 12 12 9.31371 12 6Z" />
      <path d="M19 4L19.5 5.5L21 6L19.5 6.5L19 8L18.5 6.5L17 6L18.5 5.5L19 4Z" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12L11 15L16 9" />
    </svg>
  );
}

export function HeartIcon({ className = "", size = 20, filled = false, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      {...defaultProps}
      fill={filled ? "currentColor" : "none"}
      {...props}
    >
      <path d="M19.5 12.572L12 20L4.5 12.572C3.54133 11.6133 3 10.3131 3 8.95701C3 6.21932 5.21932 4 7.95701 4C9.31308 4 10.6133 4.54133 11.572 5.5L12 5.928L12.428 5.5C13.3867 4.54133 14.6869 4 16.043 4C18.7807 4 21 6.21932 21 8.95701C21 10.3131 20.4587 11.6133 19.5 12.572Z" />
    </svg>
  );
}

export function FilterIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M4 6H20M7 12H17M10 18H14" />
    </svg>
  );
}

export function LayersIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 3L2 8.5L12 14L22 8.5L12 3Z" />
      <path d="M2 13.5L12 19L22 13.5" />
      <path d="M2 18.5L12 24L22 18.5" />
    </svg>
  );
}

export function SunIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5.636 5.636L7.05 7.05M16.95 16.95L18.364 18.364M5.636 18.364L7.05 16.95M16.95 7.05L18.364 5.636" />
    </svg>
  );
}

export function RulerIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M21 4L4 21" />
      <path d="M7 6L5 8" />
      <path d="M10 9L8 11" />
      <path d="M13 12L11 14" />
      <path d="M16 15L14 17" />
      <path d="M19 18L17 20" />
      <rect x="2" y="2" width="20" height="20" rx="3" />
    </svg>
  );
}

export function LeafIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 21C12 21 4 17 4 10C4 6.5 6.5 3 12 3C17.5 3 20 6.5 20 10C20 17 12 21 12 21Z" />
      <path d="M12 3V21" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 3L4 6V11C4 16.5 7.5 21 12 22C16.5 21 20 16.5 20 11V6L12 3Z" />
      <path d="M9 12L11 14L15 10" />
    </svg>
  );
}

export function TruckIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M2 5H14V17H2V5Z" />
      <path d="M14 8H18L21 12V17H14V8Z" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M6 9L12 15L18 9" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M9 18L15 12L9 6" />
    </svg>
  );
}

export function PlusIcon({ className = "", size = 16, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 5V19M5 12H19" />
    </svg>
  );
}

export function MinusIcon({ className = "", size = 16, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M5 12H19" />
    </svg>
  );
}

export function LampIcon({ className = "", size = 24, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M9 3H15L18 10H6L9 3Z" />
      <path d="M12 10V18" />
      <path d="M8 21H16" />
      <path d="M12 18H8" />
    </svg>
  );
}

export function InstagramIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export function PinterestIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12C16 13.9 14.8 15.5 13.1 15.9C12.8 15.3 13 14.3 13.2 13.5L13.7 11.5C13.4 10.9 13.9 9.9 14.5 10.2C15.2 10.5 14.4 12.3 14 13.1C13.7 13.8 14.2 14.4 14.9 14.4C16.3 14.4 17.3 12.7 17.3 10.7C17.3 8.7 15.6 7.2 13.1 7.2C10.2 7.2 8.5 9.3 8.5 11.6C8.5 12.5 8.8 13.4 9.3 13.9C9.4 14.1 9.4 14.2 9.4 14.4L9.1 15.5C9 15.7 8.9 15.8 8.7 15.7C7.3 15 6.6 13.4 6.6 11.5" />
    </svg>
  );
}

export function BehanceIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M3 7H8C9.5 7 10.5 7.8 10.5 9C10.5 9.8 10 10.4 9.2 10.7C10.2 11.1 10.8 11.9 10.8 13C10.8 14.4 9.6 15.5 8 15.5H3V7Z" />
      <path d="M3 11.5H7.5" />
      <path d="M14 12C14 10 15.5 8.5 17.5 8.5C19.5 8.5 21 10 21 12H14ZM14 12C14 14 15.5 15.5 17.5 15.5C19 15.5 20.2 14.6 20.7 13.5" />
      <path d="M15.5 6.5H19.5" />
    </svg>
  );
}

export function QuoteIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M10 11H6C4.9 11 4 10.1 4 9V7C4 5.9 4.9 5 6 5H8C9.1 5 10 5.9 10 7V15C10 17.2 8.2 19 6 19" />
      <path d="M20 11H16C14.9 11 14 10.1 14 9V7C14 5.9 14.9 5 16 5H18C19.1 5 20 5.9 20 7V15C20 17.2 18.2 19 16 19" />
    </svg>
  );
}

export function TrashIcon({ className = "", size = 16, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M19 6L18.3 18.5C18.2 19.9 17 21 15.6 21H8.4C7 21 5.8 19.9 5.7 18.5L5 6" />
      <path d="M3 6H21" />
      <path d="M8 6V4C8 3 9 2 10 2H14C15 2 16 3 16 4V6" />
      <path d="M10 11V16" />
      <path d="M14 11V16" />
    </svg>
  );
}

export function XIcon({ className = "", size = 18, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M4 4L10.5 12.5L4 20H6.5L11.8 14.2L16.5 20H20L13.2 11.2L19.4 4H17L12 9.5L7.5 4H4Z" />
    </svg>
  );
}

export function HomeIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H15V14H9V21H4C3.44772 21 3 20.5523 3 20V10.5Z" />
    </svg>
  );
}

export function MailIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M3 6.5C3 5.39543 3.89543 4.5 5 4.5H19C20.1046 4.5 21 5.39543 21 6.5V17.5C21 18.6046 20.1046 19.5 19 19.5H5C3.89543 19.5 3 18.6046 3 17.5V6.5Z" />
      <path d="M3 7L12 13L21 7" />
    </svg>
  );
}

export function DownloadIcon({ className = "", size = 20, ...props }) {
  return (
    <svg width={size} height={size} className={className} {...defaultProps} {...props}>
      <path d="M12 3V15" />
      <path d="M7 10L12 15L17 10" />
      <path d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "", size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

