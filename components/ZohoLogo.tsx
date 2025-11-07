
interface ZohoLogoProps {
  width?: number
  height?: number
  className?: string
  variant?: 'full' | 'icon' | 'wordmark'
}

export default function ZohoLogo({ 
  width = 120, 
  height = 40, 
  className = '',
  variant = 'full'
}: ZohoLogoProps) {
  // Full logo with 3D blocks
  if (variant === 'full' || variant === 'icon') {
    return (
      <svg 
        width={variant === 'icon' ? width : 160} 
        height={variant === 'icon' ? height : 50} 
        viewBox="0 0 160 50" 
        className={className}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Z Block - Red (tilted down-left) */}
        <g transform="translate(5, 5) rotate(-2)">
          {/* Top face */}
          <path d="M0 0 L25 0 L28 4 L3 4 Z" fill="#E31E24" />
          {/* Right face */}
          <path d="M25 0 L28 4 L28 28 L25 24 Z" fill="#B91C1C" />
          {/* Front face */}
          <path d="M0 0 L25 0 L25 20 L0 20 Z" fill="#FF4444" />
          <text x="12.5" y="12" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="middle">Z</text>
        </g>
        
        {/* O Block - Green (tilted up-right) */}
        <g transform="translate(40, 2) rotate(2)">
          {/* Top face */}
          <path d="M0 2 L25 2 L28 5 L3 5 Z" fill="#0FA36B" />
          {/* Right face */}
          <path d="M25 2 L28 5 L28 28 L25 25 Z" fill="#0D8A57" />
          {/* Front face */}
          <path d="M0 2 L25 2 L25 22 L0 22 Z" fill="#1DB779" />
          <text x="12.5" y="13" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="middle">O</text>
        </g>
        
        {/* H Block - Blue (tilted down-left) */}
        <g transform="translate(75, 5) rotate(-2)">
          {/* Top face */}
          <path d="M0 0 L25 0 L28 4 L3 4 Z" fill="#2856A3" />
          {/* Right face */}
          <path d="M25 0 L28 4 L28 28 L25 24 Z" fill="#1E4580" />
          {/* Front face */}
          <path d="M0 0 L25 0 L25 20 L0 20 Z" fill="#3A6BC4" />
          <text x="12.5" y="12" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="middle">H</text>
        </g>
        
        {/* O Block - Yellow (tilted up-right) */}
        <g transform="translate(110, 2) rotate(2)">
          {/* Top face */}
          <path d="M0 2 L25 2 L28 5 L3 5 Z" fill="#FFC107" />
          {/* Right face */}
          <path d="M25 2 L28 5 L28 28 L25 25 Z" fill="#FFB300" />
          {/* Front face */}
          <path d="M0 2 L25 2 L25 22 L0 22 Z" fill="#FFD54F" />
          <text x="12.5" y="13" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="middle">O</text>
        </g>
      </svg>
    )
  }
  
  // Wordmark variant
  return (
    <div className={`flex items-center ${className}`}>
      <span className="font-bold text-2xl text-gray-900 tracking-tight">ZOHO</span>
    </div>
  )
}
