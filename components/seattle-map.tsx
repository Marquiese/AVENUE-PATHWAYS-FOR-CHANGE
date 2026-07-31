"use client"

import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Seattle zipcode boundaries with approximate polygon coordinates
const seattleZipcodeGeoData: Record<string, { center: [number, number]; polygon: [number, number][] }> = {
  "98101": {
    center: [47.6062, -122.3321],
    polygon: [
      [47.6120, -122.3420], [47.6120, -122.3220], [47.6000, -122.3220], [47.6000, -122.3420]
    ]
  },
  "98102": {
    center: [47.6297, -122.3219],
    polygon: [
      [47.6400, -122.3320], [47.6400, -122.3120], [47.6200, -122.3120], [47.6200, -122.3320]
    ]
  },
  "98103": {
    center: [47.6715, -122.3430],
    polygon: [
      [47.6850, -122.3580], [47.6850, -122.3280], [47.6580, -122.3280], [47.6580, -122.3580]
    ]
  },
  "98104": {
    center: [47.5995, -122.3267],
    polygon: [
      [47.6060, -122.3370], [47.6060, -122.3170], [47.5930, -122.3170], [47.5930, -122.3370]
    ]
  },
  "98105": {
    center: [47.6637, -122.2831],
    polygon: [
      [47.6800, -122.3000], [47.6800, -122.2660], [47.6470, -122.2660], [47.6470, -122.3000]
    ]
  },
  "98106": {
    center: [47.5265, -122.3547],
    polygon: [
      [47.5500, -122.3750], [47.5500, -122.3340], [47.5030, -122.3340], [47.5030, -122.3750]
    ]
  },
  "98107": {
    center: [47.6700, -122.3773],
    polygon: [
      [47.6850, -122.3950], [47.6850, -122.3600], [47.6550, -122.3600], [47.6550, -122.3950]
    ]
  },
  "98108": {
    center: [47.5407, -122.3158],
    polygon: [
      [47.5650, -122.3350], [47.5650, -122.2960], [47.5170, -122.2960], [47.5170, -122.3350]
    ]
  },
  "98115": {
    center: [47.6855, -122.2822],
    polygon: [
      [47.7050, -122.3000], [47.7050, -122.2640], [47.6660, -122.2640], [47.6660, -122.3000]
    ]
  },
  "98118": {
    center: [47.5412, -122.2678],
    polygon: [
      [47.5700, -122.2900], [47.5700, -122.2450], [47.5120, -122.2450], [47.5120, -122.2900]
    ]
  },
  "98122": {
    center: [47.6102, -122.3048],
    polygon: [
      [47.6250, -122.3200], [47.6250, -122.2900], [47.5950, -122.2900], [47.5950, -122.3200]
    ]
  },
  "98144": {
    center: [47.5826, -122.3016],
    polygon: [
      [47.6000, -122.3200], [47.6000, -122.2830], [47.5650, -122.2830], [47.5650, -122.3200]
    ]
  },
}

interface ZipcodeData {
  zipcode: string
  name: string
  totalUsers: number
  needs: { category: string; label: string; count: number; percentage: number }[]
  trend: string
  change: number
}

interface SeattleMapProps {
  zipcodes: ZipcodeData[]
  selectedZipcode: string | null
  onSelectZipcode: (zipcode: string | null) => void
  onHoverZipcode: (zipcode: string | null) => void
}

function getIntensityColor(totalUsers: number): string {
  if (totalUsers > 1800) return "#ef4444" // red-500
  if (totalUsers > 1400) return "#f97316" // orange-500
  if (totalUsers > 1000) return "#f59e0b" // amber-500
  if (totalUsers > 600) return "#eab308" // yellow-500
  return "#22c55e" // green-500
}

function getOpacity(totalUsers: number): number {
  if (totalUsers > 1800) return 0.7
  if (totalUsers > 1400) return 0.6
  if (totalUsers > 1000) return 0.5
  if (totalUsers > 600) return 0.45
  return 0.4
}

export function SeattleMap({ zipcodes, selectedZipcode, onSelectZipcode, onHoverZipcode }: SeattleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const layersRef = useRef<Map<string, L.Polygon>>(new Map())
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const [isMapReady, setIsMapReady] = useState(false)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Initialize map centered on Seattle
    const map = L.map(mapRef.current, {
      center: [47.6062, -122.3321],
      zoom: 11,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    // Add tile layer with a clean, modern style
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map)

    mapInstanceRef.current = map

    // Add zipcode polygons
    zipcodes.forEach((zone) => {
      const geoData = seattleZipcodeGeoData[zone.zipcode]
      if (!geoData) return

      const color = getIntensityColor(zone.totalUsers)
      const opacity = getOpacity(zone.totalUsers)

      // Create polygon
      const polygon = L.polygon(geoData.polygon, {
        color: color,
        weight: 2,
        opacity: 0.8,
        fillColor: color,
        fillOpacity: opacity,
      }).addTo(map)

      // Tooltip
      polygon.bindTooltip(`
        <div style="text-align: center; padding: 4px;">
          <div style="font-weight: 700; font-size: 14px;">${zone.name}</div>
          <div style="font-size: 12px; color: #666;">${zone.zipcode}</div>
          <div style="font-size: 16px; font-weight: 700; color: ${color}; margin-top: 4px;">
            ${zone.totalUsers.toLocaleString()} users
          </div>
          <div style="font-size: 11px; color: #888; margin-top: 2px;">
            Top need: ${zone.needs[0]?.label || 'N/A'}
          </div>
        </div>
      `, {
        permanent: false,
        direction: 'top',
        className: 'custom-tooltip'
      })

      // Events
      polygon.on('click', () => {
        onSelectZipcode(selectedZipcode === zone.zipcode ? null : zone.zipcode)
      })

      polygon.on('mouseover', () => {
        onHoverZipcode(zone.zipcode)
        polygon.setStyle({ weight: 4, fillOpacity: opacity + 0.15 })
      })

      polygon.on('mouseout', () => {
        onHoverZipcode(null)
        polygon.setStyle({ weight: 2, fillOpacity: opacity })
      })

      layersRef.current.set(zone.zipcode, polygon)

      // Add marker with user count
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            width: 44px;
            height: 44px;
            background: ${color};
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            color: white;
            font-weight: 700;
            font-size: 11px;
            text-shadow: 0 1px 2px rgba(0,0,0,0.3);
          ">
            ${(zone.totalUsers / 1000).toFixed(1)}k
          </div>
        `,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      })

      const marker = L.marker(geoData.center, { icon }).addTo(map)
      
      marker.on('click', () => {
        onSelectZipcode(selectedZipcode === zone.zipcode ? null : zone.zipcode)
      })

      markersRef.current.set(zone.zipcode, marker)
    })

    setIsMapReady(true)

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  // Update selected state
  useEffect(() => {
    if (!isMapReady) return

    layersRef.current.forEach((polygon, zipcode) => {
      const zone = zipcodes.find(z => z.zipcode === zipcode)
      if (!zone) return

      const color = getIntensityColor(zone.totalUsers)
      const opacity = getOpacity(zone.totalUsers)

      if (selectedZipcode === zipcode) {
        polygon.setStyle({
          weight: 5,
          color: '#000',
          fillOpacity: opacity + 0.2
        })
        // Fly to selected
        const geoData = seattleZipcodeGeoData[zipcode]
        if (geoData && mapInstanceRef.current) {
          mapInstanceRef.current.flyTo(geoData.center, 13, { duration: 0.5 })
        }
      } else {
        polygon.setStyle({
          weight: 2,
          color: color,
          fillOpacity: opacity
        })
      }
    })

    // Reset view if nothing selected
    if (!selectedZipcode && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([47.6062, -122.3321], 11, { duration: 0.5 })
    }
  }, [selectedZipcode, isMapReady])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg">
      <div ref={mapRef} className="h-full w-full" />
      
      {/* Custom tooltip styles */}
      <style jsx global>{`
        .custom-tooltip {
          background: white !important;
          border: none !important;
          border-radius: 12px !important;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15) !important;
          padding: 8px 12px !important;
        }
        .custom-tooltip::before {
          border-top-color: white !important;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 12px !important;
        }
        .custom-marker {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-control-zoom {
          border: none !important;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1) !important;
        }
        .leaflet-control-zoom a {
          border-radius: 8px !important;
          background: white !important;
          color: #333 !important;
          width: 36px !important;
          height: 36px !important;
          line-height: 36px !important;
          font-size: 18px !important;
        }
        .leaflet-control-zoom a:hover {
          background: #f5f5f5 !important;
        }
        .leaflet-control-zoom-in {
          border-radius: 8px 8px 0 0 !important;
          border-bottom: 1px solid #eee !important;
        }
        .leaflet-control-zoom-out {
          border-radius: 0 0 8px 8px !important;
        }
      `}</style>
    </div>
  )
}
