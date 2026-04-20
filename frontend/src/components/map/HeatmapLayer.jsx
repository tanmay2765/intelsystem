import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

const HeatmapLayer = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return;

    let heatLayer = null;

    // Only run on client
    if (typeof window !== 'undefined') {
      window.L = L;
      // Dynamically import leaflet.heat to prevent SSR / strict mode crashes
      import('leaflet.heat').then(() => {
        if (!map) return;
        
        // Ensure points are valid before feeding into heatLayer
        const validPoints = points.filter(p => Array.isArray(p) && p.length >= 2);
        
        heatLayer = L.heatLayer(validPoints, {
          radius: 25,
          blur: 15,
          maxZoom: 10,
          max: 100,
          gradient: { 0.4: 'cyan', 0.6: 'lime', 0.8: 'yellow', 1.0: 'red' }
        });

        heatLayer.addTo(map);
      }).catch(err => console.error("Failed to load leaflet.heat", err));
    }

    return () => {
      if (heatLayer && map) {
        map.removeLayer(heatLayer);
      }
    };
  }, [map, points]);

  return null;
};

export default HeatmapLayer;
