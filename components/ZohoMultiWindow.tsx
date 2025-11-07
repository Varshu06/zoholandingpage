// Component for displaying overlapping Zoho product windows (like the style shown)

interface ZohoMultiWindowProps {
  width?: number
  height?: number
  className?: string
  variant?: 'dashboard' | 'products' | 'integrated'
}

export default function ZohoMultiWindow({ 
  width = 600,
  height = 400,
  className = '',
  variant = 'dashboard'
}: ZohoMultiWindowProps) {
  
  if (variant === 'products') {
    return (
      <div className={`relative ${className}`} style={{ width: `${width}px`, height: `${height}px` }}>
        {/* Main CRM Window - Red */}
        <div 
          className="absolute top-0 left-0 bg-white rounded-lg shadow-2xl border border-gray-200"
          style={{ 
            width: '70%', 
            height: '75%',
            zIndex: 1
          }}
        >
          {/* Header */}
          <div className="h-12 bg-gradient-to-r from-red-600 to-red-500 rounded-t-lg flex items-center px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            </div>
            <div className="ml-4 h-6 bg-white/30 rounded flex-1 max-w-xs"></div>
          </div>
          
          {/* Content */}
          <div className="p-4 flex h-[calc(100%-3rem)]">
            {/* Sidebar */}
            <div className="w-16 bg-gray-50 rounded-lg mr-4 flex flex-col items-center py-4 gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg"></div>
              <div className="w-10 h-10 bg-red-200 rounded-lg"></div>
              <div className="w-10 h-10 bg-red-200 rounded-lg"></div>
              <div className="w-10 h-10 bg-red-200 rounded-lg"></div>
            </div>
            
            {/* Main */}
            <div className="flex-1 space-y-4">
              {/* Cards */}
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                    <div className="h-2 bg-gray-200 rounded w-20 mb-2"></div>
                    <div className="h-4 bg-red-100 rounded w-full mb-1"></div>
                    <div className="h-3 bg-gray-100 rounded w-16"></div>
                  </div>
                ))}
              </div>
              
              {/* Content area */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="h-2 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-2 bg-gray-100 rounded w-24 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-full"></div>
                  <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                  <div className="h-3 bg-gray-100 rounded w-4/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Green Window - Books */}
        <div 
          className="absolute top-8 right-0 bg-white rounded-lg shadow-2xl border border-gray-200"
          style={{ 
            width: '50%', 
            height: '50%',
            zIndex: 2
          }}
        >
          <div className="h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-t-lg flex items-center px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            </div>
            <div className="ml-4 flex gap-2">
              <div className="w-8 h-6 bg-white/30 rounded"></div>
              <div className="w-8 h-8 rounded-full bg-white/30"></div>
            </div>
          </div>
          
          <div className="p-4 flex h-[calc(100%-3rem)]">
            <div className="w-1/2 space-y-3">
              <div className="h-3 bg-green-200 rounded"></div>
              <div className="h-3 bg-green-200 rounded"></div>
              <div className="h-3 bg-green-200 rounded"></div>
            </div>
            <div className="w-1/2 space-y-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-8 bg-gray-200 rounded flex items-center px-2">
                  <div className="w-1 h-6 bg-green-500 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orange Window - Analytics */}
        <div 
          className="absolute bottom-0 left-8 bg-white rounded-lg shadow-2xl border border-gray-200"
          style={{ 
            width: '45%', 
            height: '45%',
            zIndex: 2
          }}
        >
          <div className="h-12 bg-gradient-to-r from-orange-500 to-orange-400 rounded-t-lg flex items-center px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            </div>
            <div className="ml-4 flex gap-2">
              <div className="w-8 h-6 bg-white/30 rounded"></div>
              <div className="w-8 h-8 rounded-full bg-white/30"></div>
            </div>
          </div>
          
          <div className="p-4 flex h-[calc(100%-3rem)]">
            <div className="w-1/2 space-y-3">
              <div className="h-3 bg-orange-200 rounded"></div>
              <div className="h-3 bg-orange-200 rounded"></div>
              <div className="h-3 bg-orange-200 rounded"></div>
            </div>
            <div className="w-1/2 space-y-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-8 bg-gray-200 rounded flex items-center px-2">
                  <div className="w-1 h-6 bg-orange-500 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Default dashboard variant
  return (
    <div className={`relative ${className}`} style={{ width: `${width}px`, height: `${height}px` }}>
      {/* Main Window - Red CRM */}
      <div 
        className="absolute top-0 left-0 bg-white rounded-lg shadow-2xl"
        style={{ 
          width: '75%', 
          height: '80%',
          zIndex: 1,
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
        }}
      >
        <div className="h-14 bg-gradient-to-r from-red-600 to-red-500 rounded-t-lg flex items-center px-5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
          </div>
          <div className="ml-6 h-8 bg-white/25 rounded-lg flex-1 max-w-md flex items-center px-3">
            <div className="w-4 h-4 rounded-full bg-white/40 mr-2"></div>
            <div className="h-2 bg-white/40 rounded flex-1"></div>
          </div>
          <div className="ml-4 w-8 h-8 rounded-full bg-white/30"></div>
        </div>
        
        <div className="p-5 flex h-[calc(100%-3.5rem)]">
          <div className="w-20 bg-gray-50 rounded-lg mr-4 flex flex-col items-center py-4 gap-3 border-r border-gray-200">
            <div className="w-12 h-12 bg-red-600 rounded-lg"></div>
            <div className="w-12 h-12 bg-red-200 rounded-lg"></div>
            <div className="w-12 h-12 bg-red-200 rounded-lg"></div>
            <div className="w-12 h-12 bg-red-200 rounded-lg"></div>
          </div>
          
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="h-2 bg-gray-200 rounded w-16 mb-2"></div>
                  <div className="h-5 bg-red-100 rounded w-3/4 mb-1"></div>
                  <div className="h-3 bg-gray-100 rounded w-12"></div>
                </div>
              ))}
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
              <div className="h-4 bg-gray-200 rounded w-40 mb-2"></div>
              <div className="h-3 bg-gray-100 rounded w-28 mb-4"></div>
              <div className="grid grid-cols-8 gap-2 h-32 items-end">
                {[65, 75, 55, 85, 70, 90, 60, 80].map((h, i) => (
                  <div key={i} className="rounded-t" style={{ 
                    height: `${h}%`,
                    background: 'linear-gradient(to top, #E31E24, #FF4444)'
                  }}></div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                  <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
                  <div className="h-16 bg-gradient-to-br from-red-50 to-red-100 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Green Window - Books (Top Right) */}
      <div 
        className="absolute top-4 right-0 bg-white rounded-lg shadow-2xl"
        style={{ 
          width: '50%', 
          height: '55%',
          zIndex: 2,
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
        }}
      >
        <div className="h-12 bg-gradient-to-r from-green-600 to-green-500 rounded-t-lg flex items-center px-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
          </div>
          <div className="ml-4 flex gap-2">
            <div className="w-8 h-6 bg-white/30 rounded"></div>
            <div className="w-8 h-8 rounded-full bg-white/30"></div>
          </div>
        </div>
        
        <div className="p-4 flex h-[calc(100%-3rem)]">
          <div className="w-1/2 space-y-3 pr-3">
            <div className="h-3 bg-green-200 rounded w-full"></div>
            <div className="h-3 bg-green-200 rounded w-5/6"></div>
            <div className="h-3 bg-green-200 rounded w-4/5"></div>
            <div className="h-3 bg-green-200 rounded w-full"></div>
          </div>
          <div className="w-1/2 space-y-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-10 bg-gray-100 rounded flex items-center px-3">
                <div className="w-2 h-7 bg-green-500 rounded" style={{ width: `${60 + i * 10}%` }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orange Window - Analytics (Bottom Left) */}
      <div 
        className="absolute bottom-0 left-4 bg-white rounded-lg shadow-2xl"
        style={{ 
          width: '48%', 
          height: '50%',
          zIndex: 2,
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
        }}
      >
        <div className="h-12 bg-gradient-to-r from-orange-500 to-orange-400 rounded-t-lg flex items-center px-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
          </div>
          <div className="ml-4 flex gap-2">
            <div className="w-8 h-6 bg-white/30 rounded"></div>
            <div className="w-8 h-8 rounded-full bg-white/30"></div>
          </div>
        </div>
        
        <div className="p-4 flex h-[calc(100%-3rem)]">
          <div className="w-1/2 space-y-3 pr-3">
            <div className="h-3 bg-orange-200 rounded w-full"></div>
            <div className="h-3 bg-orange-200 rounded w-5/6"></div>
            <div className="h-3 bg-orange-200 rounded w-4/5"></div>
            <div className="h-3 bg-orange-200 rounded w-full"></div>
          </div>
          <div className="w-1/2 space-y-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-10 bg-gray-100 rounded flex items-center px-3">
                <div className="w-2 h-7 bg-orange-500 rounded" style={{ width: `${50 + i * 12}%` }}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}



