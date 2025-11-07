
// Component for displaying Zoho product visual representations

interface ZohoProductImageProps {
  productName: string
  width?: number
  height?: number
  className?: string
  variant?: 'dashboard' | 'mobile' | 'icon'
}

export default function ZohoProductImage({ 
  productName,
  width = 400,
  height = 250,
  className = '',
  variant = 'dashboard'
}: ZohoProductImageProps) {
  
  // Product color mappings
  const productColors: Record<string, { primary: string; secondary: string; accent: string }> = {
    'CRM': { primary: '#E31E24', secondary: '#FF4444', accent: '#B91C1C' },
    'Books': { primary: '#0FA36B', secondary: '#1DB779', accent: '#0D8A57' },
    'People': { primary: '#2856A3', secondary: '#3A6BC4', accent: '#1E4580' },
    'Projects': { primary: '#B14FCF', secondary: '#C767E8', accent: '#9A3DB8' },
    'Analytics': { primary: '#FF6F1F', secondary: '#FF8A4C', accent: '#E55A0C' },
    'Desk': { primary: '#0FA36B', secondary: '#1DB779', accent: '#0D8A57' },
    'Bigin': { primary: '#2856A3', secondary: '#3A6BC4', accent: '#1E4580' },
  }

  const colors = productColors[productName] || { primary: '#2856A3', secondary: '#3A6BC4', accent: '#1E4580' }

  if (variant === 'icon') {
    return (
      <div 
        className={`bg-gradient-to-br ${className}`}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        <span className="text-white font-bold text-lg">{productName}</span>
      </div>
    )
  }

  if (variant === 'mobile') {
    return (
      <div 
        className={`relative overflow-hidden ${className}`}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: '24px',
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 0 4px rgba(255,255,255,0.1)',
          border: '4px solid rgba(255,255,255,0.2)'
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl"></div>
        
        {/* Status bar */}
        <div className="absolute top-8 left-4 right-4 flex items-center justify-between text-white/80 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 border border-white/50 rounded-sm">
              <div className="w-full h-full bg-white/80 rounded-sm"></div>
            </div>
            <span className="ml-1">Signal</span>
          </div>
          <span className="font-semibold">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-6 h-3 border border-white/50 rounded-sm relative">
              <div className="absolute left-0.5 top-0.5 w-4 h-2 bg-white/80 rounded-sm"></div>
            </div>
            <div className="w-1 h-1 bg-white/80 rounded-full"></div>
          </div>
        </div>

        {/* App content */}
        <div className="absolute top-16 left-0 right-0 bottom-0 p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-2">
              <div className="h-3 bg-white/30 rounded w-24"></div>
              <div className="h-2 bg-white/20 rounded w-16"></div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20"></div>
          </div>

          {/* Search bar */}
          <div className="h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center px-4">
            <div className="w-5 h-5 rounded-full bg-white/30 mr-3"></div>
            <div className="h-3 bg-white/30 rounded flex-1"></div>
          </div>

          {/* Cards */}
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white/15 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-xl bg-white/20"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-white/30 rounded w-full"></div>
                    <div className="h-2 bg-white/20 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="h-20 rounded-lg bg-white/10 mt-2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom home indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
      </div>
    )
  }

  // Dashboard variant - default - Enhanced realistic design
  return (
    <div 
      className={`relative overflow-hidden bg-white ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
        border: `1px solid ${colors.primary}15`,
        background: 'linear-gradient(to bottom, #ffffff, #fafbfc)'
      }}
    >
      {/* Header bar with gradient */}
      <div 
        className="h-14 flex items-center px-5 relative"
        style={{ 
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        {/* Window controls */}
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-white/40 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-white/40 shadow-inner"></div>
          <div className="w-3 h-3 rounded-full bg-white/40 shadow-inner"></div>
        </div>
        
        {/* Search bar */}
        <div className="ml-6 flex-1 max-w-md">
          <div className="h-8 bg-white/20 backdrop-blur-sm rounded-lg flex items-center px-3">
            <div className="w-4 h-4 rounded-full bg-white/30 mr-2"></div>
            <div className="h-2 bg-white/30 rounded flex-1"></div>
          </div>
        </div>

        {/* User avatar */}
        <div className="ml-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/30"></div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="absolute left-0 top-14 bottom-0 w-16 bg-gray-50 border-r border-gray-200 flex flex-col items-center py-4 gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-10 h-10 rounded-lg" style={{ background: i === 1 ? colors.primary : `${colors.primary}20` }}></div>
        ))}
      </div>

      {/* Dashboard content */}
      <div className="pl-20 pr-4 py-5 space-y-4">
        {/* Top stats bar */}
        <div className="grid grid-cols-4 gap-3">
          {[colors.primary, colors.secondary, colors.accent, colors.primary].map((color, i) => (
            <div key={i} className="bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
              <div className="h-2 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-6 rounded" style={{ background: `${color}20`, width: '60%' }}></div>
              <div className="h-3 bg-gray-100 rounded w-16 mt-2"></div>
            </div>
          ))}
        </div>

        {/* Main chart area */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
              <div className="h-3 bg-gray-100 rounded w-24"></div>
            </div>
            <div className="flex gap-2">
              <div className="h-6 w-16 rounded" style={{ background: `${colors.primary}15` }}></div>
              <div className="h-6 w-16 rounded bg-gray-100"></div>
            </div>
          </div>
          
          {/* Chart bars */}
          <div className="grid grid-cols-8 gap-2 h-40 items-end">
            {[65, 75, 55, 85, 70, 90, 60, 80].map((height, i) => (
              <div key={i} className="relative group">
                <div 
                  className="rounded-t transition-all duration-300 hover:opacity-80"
                  style={{ 
                    height: `${height}%`,
                    background: `linear-gradient(to top, ${colors.primary}, ${colors.secondary})`,
                    boxShadow: `0 -2px 8px ${colors.primary}30`
                  }}
                >
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-b-2 border-transparent" style={{ borderBottomColor: colors.primary }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom cards grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg" style={{ background: `${colors.primary}20` }}></div>
              <div className="flex-1 space-y-1">
                <div className="h-2 bg-gray-200 rounded w-full"></div>
                <div className="h-2 bg-gray-100 rounded w-3/4"></div>
              </div>
            </div>
            <div className="h-16 rounded" style={{ background: `linear-gradient(135deg, ${colors.primary}10, ${colors.secondary}10)` }}></div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg" style={{ background: `${colors.secondary}20` }}></div>
              <div className="flex-1 space-y-1">
                <div className="h-2 bg-gray-200 rounded w-full"></div>
                <div className="h-2 bg-gray-100 rounded w-2/3"></div>
              </div>
            </div>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-3 rounded" style={{ background: `${colors.secondary}15`, width: `${80 - i * 10}%` }}></div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg" style={{ background: `${colors.accent}20` }}></div>
              <div className="flex-1 space-y-1">
                <div className="h-2 bg-gray-200 rounded w-full"></div>
                <div className="h-2 bg-gray-100 rounded w-4/5"></div>
              </div>
            </div>
            <div className="flex items-end gap-2 h-16">
              <div className="flex-1 h-full rounded-t" style={{ background: `linear-gradient(to top, ${colors.accent}, ${colors.accent}80)`, height: '60%' }}></div>
              <div className="flex-1 h-full rounded-t" style={{ background: `linear-gradient(to top, ${colors.primary}, ${colors.primary}80)`, height: '80%' }}></div>
              <div className="flex-1 h-full rounded-t" style={{ background: `linear-gradient(to top, ${colors.secondary}, ${colors.secondary}80)`, height: '45%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at top right, ${colors.primary}, transparent)`,
        }}
      ></div>
      
      {/* Shine effect */}
      <div 
        className="absolute top-0 left-0 right-0 h-1/2 opacity-30 pointer-events-none"
        style={{ 
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)',
        }}
      ></div>
    </div>
  )
}

