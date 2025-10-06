import 'leaflet';
import { ImageOverlay, TileLayer } from 'react-leaflet';

declare module 'react-leaflet' {
  interface TileLayerProps {
    attribution?: string;
  }

  interface ImageOverlayProps {
    opacity?: number;
  }
}
