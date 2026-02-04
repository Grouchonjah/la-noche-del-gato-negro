/**
 * GOOGLE MAPS FRONTEND INTEGRATION - ESSENTIAL GUIDE
 *
 * USAGE FROM PARENT COMPONENT:
 * ======
 *
 * const mapRef = useRef<google.maps.Map | null>(null);
 *
 * <MapView
 *   initialCenter={{ lat: 40.7128, lng: -74.0060 }}
 *   initialZoom={15}
 *   onMapReady={(map) => {
 *     mapRef.current = map; // Store to control map from parent anytime, google map itself is in charge of the re-rendering, not react state.
 * </MapView>
 *
 * ======
 * Available Libraries and Core Features:
 * -------------------------------
 * 📍 MARKER (from `marker` library)
 * - Attaches to map using { map, position }
 * new google.maps.marker.AdvancedMarkerElement({
 *   map,
 *   position: { lat: 37.7749, lng: -122.4194 },
 *   title: "San Francisco",
 * });
 *
 * -------------------------------
 * 🏢 PLACES (from `places` library)
 * - Does not attach directly to map; use data with your map manually.
 * const place = new google.maps.places.Place({ id: PLACE_ID });
 * await place.fetchFields({ fields: ["displayName", "location"] });
 * map.setCenter(place.location);
 * new google.maps.marker.AdvancedMarkerElement({ map, position: place.location });
 *
 * -------------------------------
 * 🧭 GEOCODER (from `geocoding` library)
 * - Standalone service; manually apply results to map.
 * const geocoder = new google.maps.Geocoder();
 * geocoder.geocode({ address: "New York" }, (results, status) => {
 *   if (status === "OK" && results[0]) {
 *     map.setCenter(results[0].geometry.location);
 *     new google.maps.marker.AdvancedMarkerElement({
 *       map,
 *       position: results[0].geometry.location,
 *     });
 *   }
 * });
 *
 * -------------------------------
 * 📐 GEOMETRY (from `geometry` library)
 * - Standalone service; use for distance calculations, etc.
 * const distance = google.maps.geometry.spherical.computeDistanceBetween(
 *   new google.maps.LatLng(37.7749, -122.4194),
 *   new google.maps.LatLng(40.7128, -74.0060)
 * );
 *
 * ======
 * Notes:
 * - All services are available on window.google.maps after script loads
 * - Map instance controls rendering; React does NOT re-render the map
 * - Use refs to store map instance for parent control
 * - Marker, Places, Geocoding, and Geometry are all available
 */

import { useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    google?: any;
  }
}

const API_KEY = import.meta.env.VITE_FRONTEND_FORGE_API_KEY;
const FORGE_BASE_URL =
  import.meta.env.VITE_FRONTEND_FORGE_API_URL ||
  "https://forge.butterfly-effect.dev";
const MAPS_PROXY_URL = `${FORGE_BASE_URL}/v1/maps/proxy`;

// Global flag to track if script is being loaded
let mapScriptLoading = false;
let mapScriptLoaded = false;

function loadMapScript(): Promise<void> {
  return new Promise<void>((resolve) => {
    // If already loaded, resolve immediately
    if (mapScriptLoaded && window.google?.maps) {
      resolve();
      return;
    }

    // If already loading, wait for it
    if (mapScriptLoading) {
      const checkInterval = setInterval(() => {
        if (mapScriptLoaded && window.google?.maps) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 50);
      return;
    }

    mapScriptLoading = true;

    const script = document.createElement("script");
    script.src = `${MAPS_PROXY_URL}/maps/api/js?key=${API_KEY}&v=weekly&libraries=marker,places,geocoding,geometry`;
    script.async = true;
    script.defer = true;
    script.crossOrigin = "anonymous";

    script.onload = () => {
      mapScriptLoaded = true;
      mapScriptLoading = false;
      resolve();
    };

    script.onerror = () => {
      console.error("Failed to load Google Maps script");
      mapScriptLoading = false;
    };

    document.head.appendChild(script);
  });
}

interface MapViewProps {
  className?: string;
  initialCenter?: { lat: number; lng: number };
  initialZoom?: number;
  onMapReady?: (map: any) => void;
}

export function MapView({
  className,
  initialCenter = { lat: 37.7749, lng: -122.4194 },
  initialZoom = 12,
  onMapReady,
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const initialized = useRef(false);

  const init = useCallback(async () => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      await loadMapScript();

      if (!mapContainer.current) {
        console.error("Map container not found");
        return;
      }

      if (!window.google?.maps) {
        console.error("Google Maps not loaded");
        return;
      }

      map.current = new window.google.maps.Map(mapContainer.current, {
        zoom: initialZoom,
        center: initialCenter,
        mapTypeControl: true,
        fullscreenControl: true,
        zoomControl: true,
        streetViewControl: true,
        mapId: "DEMO_MAP_ID",
      });

      if (onMapReady && map.current) {
        onMapReady(map.current);
      }
    } catch (error) {
      console.error("Error initializing map:", error);
    }
  }, [initialZoom, initialCenter, onMapReady]);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div
      ref={mapContainer}
      className={cn("w-full h-full min-h-96 rounded-lg", className)}
    />
  );
}
