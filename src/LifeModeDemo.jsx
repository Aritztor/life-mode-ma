import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  Bell,
  Calendar,
  CheckCircle2,
  Crosshair,
  Map as MapIcon,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Star,
  Target,
  Trash2,
  User,
  Users,
  X,
  Zap,
} from 'lucide-react';

// ============================================================================
// CONSTANTES Y CONFIGURACIÓN (DONOSTIA / SAN SEBASTIÁN)
// ============================================================================
const DONOSTIA_CENTER = { lat: 43.3183, lng: -1.9812 };
const STORAGE_KEY = 'life_mode_couple_donostia_clean_v1';

// ============================================================================
// 28 ICONOS GTA-STYLE (SVG INLINE VÁLIDOS)
// ============================================================================
const ICON_SVG_PATHS = {
  restaurante: `<path d="M7 3v7a2 2 0 0 0 2 2v9M9 3v7M11 3v7a2 2 0 0 1-2 2" stroke="#27272A" stroke-width="2.1" stroke-linecap="round" fill="none"/><path d="M16 3v18M16 3c2.5 1.5 2.5 6 0 7.5" stroke="#27272A" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  ropa: `<path d="M8 5l4 2 4-2 4 3-2.5 3.5-1.5-1V19H8v-8.5l-1.5 1L4 8l4-3z" fill="#27272A"/>`,
  chaqueta: `<path d="M7 4l5 3 5-3 3 3-2 4-1.5-.8V19h-3.5v-7h-2v7H7.5v-8.8L6 11 4 7l3-3z" fill="none" stroke="#27272A" stroke-width="2" stroke-linejoin="round"/><circle cx="9.5" cy="14" r="1" fill="#27272A"/><circle cx="14.5" cy="14" r="1" fill="#27272A"/>`,
  musica: `<path d="M5 14v-2a7 7 0 0 1 14 0v2" stroke="#27272A" stroke-width="2.2" fill="none" stroke-linecap="round"/><rect x="4" y="13" width="3.5" height="6" rx="1.5" fill="#27272A"/><rect x="16.5" y="13" width="3.5" height="6" rx="1.5" fill="#27272A"/>`,
  peluqueria: `<circle cx="7" cy="7" r="2.5" stroke="#27272A" stroke-width="2" fill="none"/><circle cx="7" cy="17" r="2.5" stroke="#27272A" stroke-width="2" fill="none"/><path d="M9 8.5L19 18M9 15.5L19 6" stroke="#27272A" stroke-width="2.2" stroke-linecap="round"/>`,
  super: `<path d="M4 10h16l-1.6 8.5H5.6L4 10z" fill="#27272A"/><path d="M8.5 10l3.5-5 3.5 5" stroke="#27272A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  deporte: `<path d="M4 15.5l2-5.5 3.5 1.5c1.5 1.5 3 2 5 2h3.5a2 2 0 0 1 2 2v1.5H4v-1.5z" fill="#27272A"/><path d="M4 17.5h16" stroke="#27272A" stroke-width="2" stroke-linecap="round"/>`,
  gym: `<rect x="3" y="8.5" width="3" height="7" rx="1" fill="#27272A"/><rect x="6.5" y="6.5" width="2.5" height="11" rx="1" fill="#27272A"/><rect x="15" y="6.5" width="2.5" height="11" rx="1" fill="#27272A"/><rect x="18" y="8.5" width="3" height="7" rx="1" fill="#27272A"/><rect x="9" y="10.7" width="6" height="2.6" fill="#27272A"/>`,
  coctel: `<path d="M5 6h14l-7 8-7-8z" fill="#27272A"/><path d="M12 14v5M8.5 19h7" stroke="#27272A" stroke-width="2.2" stroke-linecap="round"/>`,
  especial: `<path d="M12 4v16M5.1 8l13.8 8M18.9 8L5.1 16" stroke="#27272A" stroke-width="3" stroke-linecap="round"/>`,
  burger: `<path d="M5 11a7 5.5 0 0 1 14 0H5z" fill="#27272A"/><rect x="4" y="12.5" width="16" height="2.3" rx="1" fill="#27272A"/><path d="M5 16h14v1.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17.5V16z" fill="#27272A"/>`,
  puerto: `<circle cx="12" cy="6" r="2" stroke="#27272A" stroke-width="2" fill="none"/><path d="M12 8v11M7.5 11h9M6 14.5c0 3 2.7 5 6 5s6-2 6-5" stroke="#27272A" stroke-width="2.2" stroke-linecap="round" fill="none"/>`,
  smoothie: `<path d="M7.5 9h9l-1.5 10h-6L7.5 9z" fill="#27272A"/><path d="M13 9l2-4h2.5" stroke="#27272A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="7.5" cy="9" r="2.1" fill="none" stroke="#27272A" stroke-width="1.8"/>`,
  destino: `<circle cx="12" cy="12" r="7" stroke="#27272A" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="2.6" fill="#27272A"/>`,
  altavoz: `<rect x="6" y="4" width="12" height="16" rx="2.5" fill="none" stroke="#27272A" stroke-width="2.1"/><circle cx="12" cy="9" r="1.6" fill="#27272A"/><circle cx="12" cy="15" r="3" fill="#27272A"/>`,
  amor: `<path d="M12 19.5s-7-4.4-7-9.5a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.1-7 9.5-7 9.5z" fill="#27272A"/>`,
  botella: `<path d="M10 4h4v3.5l2.5 3.5V19a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-8l2.5-3.5V4z" fill="none" stroke="#27272A" stroke-width="2.1" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.4" fill="#27272A"/>`,
  ocio: `<circle cx="12" cy="12" r="7.5" fill="#27272A"/><circle cx="12" cy="12" r="3.4" fill="#F4F4F6"/><text x="12" y="14.2" text-anchor="middle" font-size="6.2" font-weight="900" fill="#18181B" font-family="sans-serif">8</text>`,
  gasolinera: `<rect x="5.5" y="5" width="9" height="14" rx="1.2" fill="#27272A"/><rect x="7.5" y="7" width="5" height="3.5" rx="0.6" fill="#B8F2E6"/><path d="M14.5 9.5h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-3 0V13" stroke="#27272A" stroke-width="1.9" fill="none" stroke-linecap="round"/>`,
  casa: `<path d="M4 11.5L12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1v-7.5z" fill="#27272A"/>`,
  tenis: `<ellipse cx="10.5" cy="9.5" rx="4.2" ry="5.2" transform="rotate(-38 10.5 9.5)" stroke="#27272A" stroke-width="2" fill="none"/><path d="M13.8 13.8L18.5 18.5" stroke="#27272A" stroke-width="2.3" stroke-linecap="round"/><circle cx="17.5" cy="6.5" r="1.5" fill="#27272A"/>`,
  golf: `<path d="M8 4.5v14.5" stroke="#27272A" stroke-width="2.1" stroke-linecap="round"/><path d="M8 5l7 2.5L8 10V5z" fill="#27272A"/><circle cx="15.5" cy="17.5" r="1.8" fill="#27272A"/>`,
  avion: `<path d="M12 4l2 5.5 6 2.5v2l-6-1v4l2 1.5V20l-4-1-4 1v-1.5l2-1.5v-4l-6 1v-2l6-2.5L12 4z" fill="#27272A"/>`,
  jet: `<path d="M12 3l1.8 6.2L20 13v1.8l-6.2-1.4V18l2 1.5v1.3l-3.8-1-3.8 1v-1.3l2-1.5v-4.6L4 14.8V13l6.2-3.8L12 3z" fill="#27272A"/>`,
  dirigible: `<ellipse cx="12" cy="11.5" rx="7.5" ry="4" fill="#27272A"/><path d="M4.5 11.5L2.5 9v5l2-2.5z" fill="#27272A"/><rect x="9.5" y="15.5" width="5" height="2" rx="0.8" fill="#27272A"/>`,
  banco: `<path d="M4 9l8-4.5L20 9H4z" fill="#27272A"/><path d="M6 10.5v6M10 10.5v6M14 10.5v6M18 10.5v6" stroke="#27272A" stroke-width="2" stroke-linecap="round"/><path d="M4 18.5h16" stroke="#27272A" stroke-width="2.2" stroke-linecap="round"/>`,
  globo: `<circle cx="12" cy="12" r="7.5" stroke="#27272A" stroke-width="2" fill="none"/><ellipse cx="12" cy="12" rx="3.3" ry="7.5" stroke="#27272A" stroke-width="1.6" fill="none"/><path d="M4.5 12h15" stroke="#27272A" stroke-width="1.6"/>`,
  coche: `<path d="M5 12l2-4.5h10L19 12v5h-2v-1.5H7V17H5v-5z" fill="#27272A"/><rect x="7.5" y="9" width="9" height="3" rx="0.8" fill="#F4F4F6"/><circle cx="8" cy="14" r="1.1" fill="#F4F4F6"/><circle cx="16" cy="14" r="1.1" fill="#F4F4F6"/>`,
};

const LOCATION_CATEGORIES = {
  restaurante: { id: 'restaurante', label: 'Restaurante', fill: '#F4F4F6', border: '#18181B' },
  ropa: { id: 'ropa', label: 'Ropa', fill: '#FFD6E7', border: '#18181B' },
  chaqueta: { id: 'chaqueta', label: 'Chaqueta', fill: '#D9D2FF', border: '#18181B' },
  musica: { id: 'musica', label: 'Música', fill: '#1C1C24', border: '#18181B', iconColor: '#F4F4F6' },
  peluqueria: { id: 'peluqueria', label: 'Peluquería', fill: '#FFD6E7', border: '#18181B' },
  super: { id: 'super', label: 'Súper', fill: '#B8F2E6', border: '#18181B' },
  deporte: { id: 'deporte', label: 'Deporte', fill: '#F4F4F6', border: '#18181B' },
  gym: { id: 'gym', label: 'Gym', fill: '#1C1C24', border: '#18181B', iconColor: '#F4F4F6' },
  coctel: { id: 'coctel', label: 'Cóctel', fill: '#D9D2FF', border: '#18181B' },
  especial: { id: 'especial', label: 'Especial', fill: '#FFD6E7', border: '#18181B' },
  burger: { id: 'burger', label: 'Burger', fill: '#F4F4F6', border: '#18181B' },
  puerto: { id: 'puerto', label: 'Puerto', fill: '#B8F2E6', border: '#18181B' },
  smoothie: { id: 'smoothie', label: 'Smoothie', fill: '#B8F2E6', border: '#18181B' },
  destino: { id: 'destino', label: 'Destino', fill: '#1C1C24', border: '#18181B', iconColor: '#00F5D4' },
  altavoz: { id: 'altavoz', label: 'Altavoz', fill: '#D9D2FF', border: '#18181B' },
  amor: { id: 'amor', label: 'Cita', fill: '#FFD6E7', border: '#18181B' },
  botella: { id: 'botella', label: 'Botella', fill: '#D9D2FF', border: '#18181B' },
  ocio: { id: 'ocio', label: 'Billar', fill: '#1C1C24', border: '#18181B', iconColor: '#F4F4F6' },
  gasolinera: { id: 'gasolinera', label: 'Gasolinera', fill: '#B8F2E6', border: '#18181B' },
  casa: { id: 'casa', label: 'Casa', fill: '#FFD6E7', border: '#18181B' },
  tenis: { id: 'tenis', label: 'Tenis', fill: '#B8F2E6', border: '#18181B' },
  golf: { id: 'golf', label: 'Golf', fill: '#B8F2E6', border: '#18181B' },
  avion: { id: 'avion', label: 'Avión', fill: '#F4F4F6', border: '#18181B' },
  jet: { id: 'jet', label: 'Jet', fill: '#1C1C24', border: '#18181B', iconColor: '#FF4D8D' },
  dirigible: { id: 'dirigible', label: 'Dirigible', fill: '#D9D2FF', border: '#18181B' },
  banco: { id: 'banco', label: 'Banco', fill: '#B8F2E6', border: '#18181B' },
  globo: { id: 'globo', label: 'Globo', fill: '#D9D2FF', border: '#18181B' },
  coche: { id: 'coche', label: 'Coche', fill: '#1C1C24', border: '#18181B', iconColor: '#F4F4F6' },
};

const QUICK_MAP_FILTERS = [
  { id: 'all', label: 'Todo' },
  { id: 'missions', label: 'Misiones' },
  { id: 'restaurante', label: 'Comer' },
  { id: 'banco', label: 'Banco' },
  { id: 'super', label: 'Súper' },
  { id: 'casa', label: 'Casa' },
];

function getColoredSvgBody(iconId, iconColor) {
  const raw = ICON_SVG_PATHS[iconId] || ICON_SVG_PATHS.especial;
  if (!iconColor) return raw;
  return raw.replace(/#27272A/g, iconColor);
}

function buildGtaBadgeHtml(iconId, size = 34, isSelected = false) {
  const meta = LOCATION_CATEGORIES[iconId] || LOCATION_CATEGORIES.especial;
  const svgBody = getColoredSvgBody(iconId, meta.iconColor);
  const scale = isSelected ? 'scale(1.16)' : 'scale(1)';
  const shadow = isSelected
    ? '0 6px 16px rgba(9,9,11,0.52)'
    : '0 3px 9px rgba(9,9,11,0.34)';

  return `<div style="width:${size}px;height:${size}px;border-radius:9px;background:${meta.fill};border:2px solid #18181B;box-shadow:${shadow};display:flex;align-items:center;justify-content:center;transform:${scale};transition:transform 0.15s ease;"><svg viewBox="0 0 24 24" width="${Math.round(size * 0.62)}" height="${Math.round(size * 0.62)}" xmlns="http://www.w3.org/2000/svg">${svgBody}</svg></div>`;
}

function buildMissionPinHtml(mission, isSelected = false) {
  const initial = (mission.title || mission.assignedTo || 'M')
    .trim()
    .charAt(0)
    .toUpperCase();
  const scale = isSelected ? 'scale(1.18)' : 'scale(1)';
  const haloOpacity = isSelected ? 0.52 : 0.28;
  const ringBorder = isSelected ? 'rgba(255,46,147,0.92)' : 'rgba(255,77,141,0.68)';

  return `<div style="position:relative;width:46px;height:52px;display:flex;align-items:center;justify-content:center;transform:${scale};transition:transform 0.16s ease;filter:drop-shadow(0 5px 10px rgba(9,9,11,0.55));">
    <div style="position:absolute;top:5px;width:40px;height:40px;border-radius:999px;background:rgba(255,46,147,${haloOpacity});border:1.5px solid ${ringBorder};"></div>
    <svg viewBox="0 0 40 48" width="38" height="46" xmlns="http://www.w3.org/2000/svg" style="position:relative;z-index:2;">
      <path d="M20 3C11.716 3 5 9.716 5 18c0 10.65 13.06 24.42 14.12 25.51a1.25 1.25 0 0 0 1.76 0C21.94 42.42 35 28.65 35 18c0-8.284-6.716-15-15-15z" fill="#FF4D8D" stroke="#18181B" stroke-width="2.2" />
      <circle cx="20" cy="18" r="10.2" fill="#FF2E93" stroke="#18181B" stroke-width="1.2" opacity="0.95" />
      <text x="20" y="22.8" text-anchor="middle" font-size="13.5" font-weight="900" fill="#09090B" font-family="system-ui, -apple-system, sans-serif">${initial}</text>
    </svg>
  </div>`;
}

function GtaIconBadge({ iconId, size = 34, className = '' }) {
  const meta = LOCATION_CATEGORIES[iconId] || LOCATION_CATEGORIES.especial;
  const svgBody = getColoredSvgBody(iconId, meta.iconColor);
  return (
    <div
      className={`shrink-0 flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: 9,
        backgroundColor: meta.fill,
        border: '2px solid #18181B',
        boxShadow: '0 2px 7px rgba(9,9,11,0.28)',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        dangerouslySetInnerHTML={{ __html: svgBody }}
      />
    </div>
  );
}

// ============================================================================
// DATOS INICIALES
// ============================================================================
const INITIAL_LOCATIONS = [
  {
    id: 'loc-1',
    name: 'Restaurante La Concha',
    category: 'restaurante',
    lat: 43.3191,
    lng: -1.9838,
    notes: 'Cenas especiales frente a la bahía.',
  },
  {
    id: 'loc-2',
    name: 'Smoothie Bahía',
    category: 'smoothie',
    lat: 43.3174,
    lng: -1.9825,
    notes: 'Nuestro sitio favorito para desayunar los domingos.',
  },
  {
    id: 'loc-3',
    name: 'Banco Central',
    category: 'banco',
    lat: 43.3198,
    lng: -1.9801,
    notes: 'Sucursal de referencia en el centro.',
  },
  {
    id: 'loc-4',
    name: 'Mercado San Martín',
    category: 'super',
    lat: 43.3178,
    lng: -1.9794,
    notes: 'Fruta fresca y recados rápidos.',
  },
  {
    id: 'loc-5',
    name: 'Nuestra Casa',
    category: 'casa',
    lat: 43.3168,
    lng: -1.9806,
    notes: 'Base de operaciones de Maialen & Aritz.',
  },
];

const INITIAL_MISSIONS = [
  {
    id: 'mis-1',
    title: 'Paseo al atardecer por La Concha',
    description: 'Caminar desde el Ayuntamiento hasta el Peine del Viento.',
    place: 'Paseo de La Concha',
    day: 'Viernes',
    date: '2027-01-01',
    icon: 'amor',
    assignedTo: 'ambos',
    xp: 150,
    status: 'pending',
    lat: 43.3186,
    lng: -1.9845,
  },
  {
    id: 'mis-2',
    title: 'Recoger zapatillas en el Centro',
    description: 'Pasar por la tienda antes de las 20:00.',
    place: 'Calle San Marcial',
    day: 'Sábado',
    date: '2027-01-02',
    icon: 'deporte',
    assignedTo: 'aritz',
    xp: 80,
    status: 'pending',
    lat: 43.3175,
    lng: -1.9788,
  },
  {
    id: 'mis-3',
    title: 'Reservar mesa para el viernes',
    description: 'Cena especial de aniversario en el casco viejo.',
    place: 'Parte Vieja',
    day: 'Jueves',
    date: '2026-12-31',
    icon: 'restaurante',
    assignedTo: 'maialen',
    xp: 100,
    status: 'completed',
    lat: 43.3218,
    lng: -1.9842,
  },
];

const WEEKLY_PROPOSALS_POOL = [
  {
    id: 'wp-urgull',
    title: 'Atardecer en Monte Urgull',
    description: 'Subir caminando con vistas panorámicas a toda la bahía de La Concha.',
    category: 'Aventura',
    xp: 180,
    icon: 'destino',
    defaultPlace: 'Monte Urgull',
    lat: 43.3249,
    lng: -1.9888,
  },
  {
    id: 'wp-gros',
    title: 'Ruta de pintxos por Gros',
    description: 'Elegir 3 bares nuevos y puntuar vuestro pintxo favorito de la noche.',
    category: 'Gastro',
    xp: 150,
    icon: 'restaurante',
    defaultPlace: 'Barrio de Gros',
    lat: 43.3238,
    lng: -1.9736,
  },
  {
    id: 'wp-cine',
    title: 'Noche de cine en versión original',
    description: 'Sesión nocturna y comentario post-peli tomando algo cerca.',
    category: 'Ocio',
    xp: 130,
    icon: 'especial',
    defaultPlace: 'Cines Príncipe / Trueba',
    lat: 43.3212,
    lng: -1.9835,
  },
  {
    id: 'wp-concha',
    title: 'Café y paseo por La Concha',
    description: 'Desayuno tranquilo y caminata hasta el Peine del Viento.',
    category: 'Relax',
    xp: 120,
    icon: 'smoothie',
    defaultPlace: 'Paseo de La Concha',
    lat: 43.3186,
    lng: -1.9845,
  },
  {
    id: 'wp-juegos',
    title: 'Juegos de mesa y cena casera',
    description: 'Revancha oficial en casa con música y algo rico para cenar.',
    category: 'Pareja',
    xp: 110,
    icon: 'casa',
    defaultPlace: 'Nuestra Casa',
    lat: 43.3168,
    lng: -1.9806,
  },
  {
    id: 'wp-zarautz',
    title: 'Escapada rápida a Zarautz',
    description: 'Tarde de playa, helado y vuelta al anochecer.',
    category: 'Escapada',
    xp: 220,
    icon: 'amor',
    defaultPlace: 'Playa de Zarautz',
    lat: 43.2856,
    lng: -2.1672,
  },
  {
    id: 'wp-cristina',
    title: 'Picnic en Cristina Enea',
    description: 'Manta, fruta fresca y desconexión total entre pavos reales.',
    category: 'Naturaleza',
    xp: 140,
    icon: 'deporte',
    defaultPlace: 'Parque de Cristina Enea',
    lat: 43.3145,
    lng: -1.9718,
  },
  {
    id: 'wp-coctel',
    title: 'Noche de cócteles y música',
    description: 'Brindis de fin de semana en una terraza del centro.',
    category: 'Noche',
    xp: 160,
    icon: 'coctel',
    defaultPlace: 'Centro Donostia',
    lat: 43.3181,
    lng: -1.9818,
  },
];

function buildWeeklyProposals(seedOffset = 0) {
  const count = 3;
  const start = (seedOffset * count) % WEEKLY_PROPOSALS_POOL.length;
  const picked = [];
  for (let i = 0; i < count; i += 1) {
    const item = WEEKLY_PROPOSALS_POOL[(start + i) % WEEKLY_PROPOSALS_POOL.length];
    picked.push({
      ...item,
      instanceId: `${item.id}-w${seedOffset}`,
      acceptedByMaialen: false,
      acceptedByAritz: false,
      dismissed: false,
      addedToMap: false,
    });
  }
  return picked;
}

function readInitialStorage() {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ============================================================================
// CARGADOR DINÁMICO DE LEAFLET (cdnjs)
// ============================================================================
let leafletPromise = null;

function loadLeaflet() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window environment'));
  }
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;

  leafletPromise = new Promise((resolve, reject) => {
    try {
      if (!document.querySelector('link[data-leaflet-css="true"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
        link.setAttribute('data-leaflet-css', 'true');
        document.head.appendChild(link);
      }

      const existingScript = document.querySelector('script[data-leaflet-js="true"]');
      if (existingScript) {
        existingScript.addEventListener('load', () => resolve(window.L));
        existingScript.addEventListener('error', () => reject(new Error('Leaflet load error')));
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      script.async = true;
      script.setAttribute('data-leaflet-js', 'true');
      script.onload = () => {
        if (window.L) resolve(window.L);
        else reject(new Error('window.L missing'));
      };
      script.onerror = () => {
        leafletPromise = null;
        reject(new Error('No se pudo cargar Leaflet desde cdnjs.'));
      };
      document.body.appendChild(script);
    } catch (err) {
      leafletPromise = null;
      reject(err);
    }
  });

  return leafletPromise;
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  const initialRef = useRef(readInitialStorage());
  const stored = initialRef.current;

  const [activeTab, setActiveTab] = useState('map');
  const [activePlayer, setActivePlayer] = useState(stored?.activePlayer || 'maialen');
  const [locations, setLocations] = useState(stored?.locations || INITIAL_LOCATIONS);
  const [missions, setMissions] = useState(stored?.missions || INITIAL_MISSIONS);
  const [weekNumber, setWeekNumber] = useState(
    typeof stored?.weekNumber === 'number' ? stored.weekNumber : 1
  );
  const [weeklyProposals, setWeeklyProposals] = useState(
    Array.isArray(stored?.weeklyProposals) && stored.weeklyProposals.length > 0
      ? stored.weeklyProposals
      : buildWeeklyProposals(0)
  );
  const [sharedXp, setSharedXp] = useState(
    typeof stored?.sharedXp === 'number' ? stored.sharedXp : 640
  );

  // Modal de detalles para plan semanal aceptado por ambos
  const [proposalModal, setProposalModal] = useState(null);
  const [pPlace, setPPlace] = useState('');
  const [pDay, setPDay] = useState('Sábado');
  const [pDate, setPDate] = useState('2027-01-02');
  const [pAssigned, setPAssigned] = useState('ambos');
  const [pIcon, setPIcon] = useState('especial');
  const [pLat, setPLat] = useState(DONOSTIA_CENTER.lat.toFixed(5));
  const [pLng, setPLng] = useState(DONOSTIA_CENTER.lng.toFixed(5));

  // GPS y mapa
  const [userPos, setUserPos] = useState(DONOSTIA_CENTER);
  const [gpsStatus, setGpsStatus] = useState('searching');
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(null);
  const [pinMode, setPinMode] = useState(false);
  const [droppedPin, setDroppedPin] = useState(null);
  const [mapQuickFilter, setMapQuickFilter] = useState('all');

  // Selección y filtros
  const [selectedLoc, setSelectedLoc] = useState(null);
  const [selectedMission, setSelectedMission] = useState(null);
  const [missionFilter, setMissionFilter] = useState('todas');

  // Overlays
  const [completedOverlay, setCompletedOverlay] = useState(null);
  const [pushToast, setPushToast] = useState(null);

  // Formulario Crear
  const [createType, setCreateType] = useState('mission');
  const [mTitle, setMTitle] = useState('');
  const [mDesc, setMDesc] = useState('');
  const [mPlace, setMPlace] = useState('');
  const [mIcon, setMIcon] = useState('especial');
  const [mAssigned, setMAssigned] = useState('ambos');
  const [mXp, setMXp] = useState(120);
  const [mLat, setMLat] = useState(DONOSTIA_CENTER.lat.toFixed(5));
  const [mLng, setMLng] = useState(DONOSTIA_CENTER.lng.toFixed(5));

  const [lName, setLName] = useState('');
  const [lCategory, setLCategory] = useState('restaurante');
  const [lNotes, setLNotes] = useState('');
  const [lLat, setLLat] = useState(DONOSTIA_CENTER.lat.toFixed(5));
  const [lLng, setLLng] = useState(DONOSTIA_CENTER.lng.toFixed(5));

  // Referencias Leaflet
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);
  const userMarkerRef = useRef(null);
  const pinMarkerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const level = Math.floor(sharedXp / 500) + 1;
  const xpInLevel = sharedXp % 500;
  const xpPercent = Math.min(100, Math.round((xpInLevel / 500) * 100));

  // Persistencia localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activePlayer,
          locations,
          missions,
          weekNumber,
          weeklyProposals,
          sharedXp,
        })
      );
    } catch {
      // Ignorar si está restringido
    }
  }, [activePlayer, locations, missions, weekNumber, weeklyProposals, sharedXp]);

  // GPS en vivo
  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus('fallback');
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const nextPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserPos(nextPos);
        setGpsStatus('active');
        setMLat((prev) => (droppedPin ? prev : nextPos.lat.toFixed(5)));
        setMLng((prev) => (droppedPin ? prev : nextPos.lng.toFixed(5)));
        setLLat((prev) => (droppedPin ? prev : nextPos.lat.toFixed(5)));
        setLLng((prev) => (droppedPin ? prev : nextPos.lng.toFixed(5)));
      },
      () => {
        setGpsStatus('fallback');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 5000 }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [droppedPin]);

  const showPush = (title, message, color = '#00F5D4') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setPushToast({ title, message, color });
    toastTimerRef.current = setTimeout(() => setPushToast(null), 3400);
  };

  // Inicializar Leaflet (Esri World Light Gray Base ONLY, sin nombres de calles)
  useEffect(() => {
    if (activeTab !== 'map') return;
    let cancelled = false;
    setMapError(null);

    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapContainerRef.current || mapRef.current) return;

        const map = L.map(mapContainerRef.current, {
          zoomControl: false,
          attributionControl: false,
        }).setView([userPos.lat, userPos.lng], 17);

        L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
          {
            maxZoom: 19,
            maxNativeZoom: 16,
            attribution: 'Esri',
          }
        ).addTo(map);

        markersLayerRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
        setMapReady(true);

        setTimeout(() => map.invalidateSize(), 180);
      })
      .catch(() => {
        if (!cancelled) {
          setMapError('No se pudo cargar el mapa desde cdnjs. Comprueba tu conexión.');
        }
      });

    return () => {
      cancelled = true;
      setMapReady(false);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersLayerRef.current = null;
        userMarkerRef.current = null;
        pinMarkerRef.current = null;
      }
    };
  }, [activeTab]);

  // Clic en mapa para modo "Colocar pin"
  useEffect(() => {
    const map = mapRef.current;
    const L = window.L;
    if (!map || !L) return;

    const handleMapClick = (e) => {
      if (!pinMode) {
        setSelectedLoc(null);
        setSelectedMission(null);
        return;
      }
      const { lat, lng } = e.latlng;
      setDroppedPin({ lat, lng });
      setMLat(lat.toFixed(5));
      setMLng(lng.toFixed(5));
      setLLat(lat.toFixed(5));
      setLLng(lng.toFixed(5));
      setPinMode(false);
      showPush('PIN COLOCADO', 'Coordenadas listas en la pestaña Crear.', '#00F5D4');
    };

    map.on('click', handleMapClick);
    return () => map.off('click', handleMapClick);
  }, [mapReady, pinMode]);

  // Pin temporal en el mapa
  useEffect(() => {
    const map = mapRef.current;
    const L = window.L;
    if (!map || !L) return;

    if (pinMarkerRef.current) {
      pinMarkerRef.current.remove();
      pinMarkerRef.current = null;
    }

    if (droppedPin) {
      const icon = L.divIcon({
        className: '',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        html: `<div style="width:28px;height:28px;border-radius:999px;background:#FFB703;border:2px solid #18181B;box-shadow:0 3px 10px rgba(9,9,11,0.4);display:flex;align-items:center;justify-content:center;font-size:12px;">📍</div>`,
      });
      pinMarkerRef.current = L.marker([droppedPin.lat, droppedPin.lng], { icon }).addTo(map);
    }
  }, [mapReady, droppedPin]);

  // Marcador pulsante "TÚ"
  useEffect(() => {
    const map = mapRef.current;
    const L = window.L;
    if (!map || !L) return;

    const icon = L.divIcon({
      className: '',
      iconSize: [52, 52],
      iconAnchor: [26, 26],
      html: `<div style="position:relative;width:52px;height:52px;display:flex;align-items:center;justify-content:center;"><div style="position:absolute;width:44px;height:44px;border-radius:999px;background:rgba(0,245,212,0.42);animation:lmGpsPulse 2s ease-out infinite;"></div><div style="position:relative;padding:3px 8px;border-radius:999px;background:#00F5D4;border:2px solid #18181B;color:#09090B;font-size:10px;font-weight:900;letter-spacing:0.06em;box-shadow:0 2px 8px rgba(9,9,11,0.35);">TÚ</div></div>`,
    });

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([userPos.lat, userPos.lng]);
    } else {
      userMarkerRef.current = L.marker([userPos.lat, userPos.lng], {
        icon,
        zIndexOffset: 1000,
      }).addTo(map);
    }
  }, [mapReady, userPos]);

  // Renderizar marcadores (Lugares + Misiones con chincheta rosa)
  useEffect(() => {
    const layer = markersLayerRef.current;
    const L = window.L;
    if (!layer || !L) return;

    layer.clearLayers();

    if (mapQuickFilter !== 'missions') {
      locations
        .filter((loc) => mapQuickFilter === 'all' || loc.category === mapQuickFilter)
        .forEach((loc) => {
          const isSelected = selectedLoc?.id === loc.id;
          const size = isSelected ? 38 : 34;
          const icon = L.divIcon({
            className: '',
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
            html: buildGtaBadgeHtml(loc.category, size, isSelected),
          });
          const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(layer);
          marker.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            setSelectedMission(null);
            setSelectedLoc(loc);
            mapRef.current?.flyTo([loc.lat, loc.lng], 17, { duration: 0.5 });
          });
        });
    }

    if (mapQuickFilter === 'all' || mapQuickFilter === 'missions') {
      missions
        .filter((m) => m.status !== 'completed')
        .forEach((m) => {
          const isSelected = selectedMission?.id === m.id;
          const icon = L.divIcon({
            className: '',
            iconSize: [46, 52],
            iconAnchor: [23, 46],
            html: buildMissionPinHtml(m, isSelected),
          });
          const marker = L.marker([m.lat, m.lng], {
            icon,
            zIndexOffset: isSelected ? 900 : 500,
          }).addTo(layer);
          marker.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            setSelectedLoc(null);
            setSelectedMission(m);
            mapRef.current?.flyTo([m.lat, m.lng], 17, { duration: 0.5 });
          });
        });
    }
  }, [mapReady, locations, missions, selectedLoc, selectedMission, mapQuickFilter]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleRecenter = () => {
    mapRef.current?.flyTo([userPos.lat, userPos.lng], 17, { duration: 0.6 });
    showPush(
      gpsStatus === 'active' ? 'GPS ACTIVO' : 'DONOSTIA CENTRO',
      gpsStatus === 'active'
        ? 'Centrado en tu ubicación actual.'
        : 'Sin señal GPS; usando centro de Donostia.',
      '#00F5D4'
    );
  };

  const completeMission = (mission) => {
    if (mission.status === 'completed') return;
    setMissions((prev) =>
      prev.map((m) => (m.id === mission.id ? { ...m, status: 'completed' } : m))
    );
    setSharedXp((prev) => prev + mission.xp);
    setSelectedMission(null);
    setCompletedOverlay({ title: mission.title, xp: mission.xp });
    setTimeout(() => setCompletedOverlay(null), 2200);
  };

  const deleteMission = (id) => {
    setMissions((prev) => prev.filter((m) => m.id !== id));
    if (selectedMission?.id === id) setSelectedMission(null);
  };

  const deleteLocation = (id) => {
    setLocations((prev) => prev.filter((l) => l.id !== id));
    if (selectedLoc?.id === id) setSelectedLoc(null);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (createType === 'mission') {
      if (!mTitle.trim()) {
        showPush('FALTA TÍTULO', 'Escribe un nombre para la misión.', '#FF4D8D');
        return;
      }
      const newMission = {
        id: `mis-${Date.now()}`,
        title: mTitle.trim(),
        description: mDesc.trim() || 'Misión personalizada en Donostia.',
        place: mPlace.trim() || 'Donostia / San Sebastián',
        icon: mIcon,
        assignedTo: mAssigned,
        xp: Number(mXp) || 100,
        status: 'pending',
        lat: parseFloat(mLat) || userPos.lat,
        lng: parseFloat(mLng) || userPos.lng,
      };
      setMissions((prev) => [newMission, ...prev]);
      setMTitle('');
      setMDesc('');
      setMPlace('');
      setDroppedPin(null);
      showPush('MISIÓN CREADA', `"${newMission.title}" añadida al mapa.`, '#FF4D8D');
      setActiveTab('map');
    } else {
      if (!lName.trim()) {
        showPush('FALTA NOMBRE', 'Escribe un nombre para el lugar.', '#FF4D8D');
        return;
      }
      const newLoc = {
        id: `loc-${Date.now()}`,
        name: lName.trim(),
        category: lCategory,
        lat: parseFloat(lLat) || userPos.lat,
        lng: parseFloat(lLng) || userPos.lng,
        notes: lNotes.trim() || 'Guardado por la pareja.',
      };
      setLocations((prev) => [newLoc, ...prev]);
      setLName('');
      setLNotes('');
      setDroppedPin(null);
      showPush('LUGAR GUARDADO', `"${newLoc.name}" marcado en el mapa.`, '#00F5D4');
      setActiveTab('map');
    }
  };

  const toggleProposalAcceptance = (instanceId, player) => {
    setWeeklyProposals((prev) =>
      prev.map((p) => {
        if (p.instanceId !== instanceId || p.addedToMap) return p;
        const key = player === 'maialen' ? 'acceptedByMaialen' : 'acceptedByAritz';
        const updated = { ...p, [key]: !p[key] };
        if (updated.acceptedByMaialen && updated.acceptedByAritz) {
          showPush(
            '¡PLAN ACEPTADO POR AMBOS!',
            `"${updated.title}" listo para añadir detalles y al mapa.`,
            '#00F5D4'
          );
        }
        return updated;
      })
    );
  };

  const dismissProposal = (instanceId) => {
    setWeeklyProposals((prev) =>
      prev.map((p) => (p.instanceId === instanceId ? { ...p, dismissed: true } : p))
    );
  };

  const generateNextWeekProposals = () => {
    const nextWeek = weekNumber + 1;
    setWeekNumber(nextWeek);
    setWeeklyProposals(buildWeeklyProposals(nextWeek));
    showPush(`SEMANA ${nextWeek} LISTA`, 'Nuevas propuestas de pareja generadas.', '#FF2E93');
  };

  const openProposalModal = (proposal) => {
    setProposalModal(proposal);
    setPPlace(proposal.defaultPlace || 'Donostia / San Sebastián');
    setPDay('Sábado');
    setPDate('2027-01-02');
    setPAssigned('ambos');
    setPIcon(proposal.icon || 'especial');
    setPLat((proposal.lat ?? userPos.lat).toFixed(5));
    setPLng((proposal.lng ?? userPos.lng).toFixed(5));
  };

  const handleSaveProposalToMap = (e) => {
    e.preventDefault();
    if (!proposalModal) return;

    const placeName = pPlace.trim() || proposalModal.defaultPlace || 'Donostia';
    const dayLabel = pDay.trim() || 'Por definir';
    const newMission = {
      id: `mis-wp-${Date.now()}`,
      title: proposalModal.title,
      description: proposalModal.description,
      place: placeName,
      day: dayLabel,
      date: pDate,
      icon: pIcon,
      assignedTo: pAssigned,
      xp: proposalModal.xp,
      status: 'pending',
      lat: parseFloat(pLat) || userPos.lat,
      lng: parseFloat(pLng) || userPos.lng,
    };

    setMissions((prev) => [newMission, ...prev]);
    setWeeklyProposals((prev) =>
      prev.map((p) =>
        p.instanceId === proposalModal.instanceId ? { ...p, addedToMap: true } : p
      )
    );
    setProposalModal(null);
    showPush('AÑADIDO AL MAPA', `"${newMission.title}" ya está activo en el mapa.`, '#00F5D4');
    setActiveTab('map');
  };

  const handleResetDemo = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar
    }
    setActivePlayer('maialen');
    setLocations(INITIAL_LOCATIONS);
    setMissions(INITIAL_MISSIONS);
    setWeekNumber(1);
    setWeeklyProposals(buildWeeklyProposals(0));
    setSharedXp(640);
    setSelectedLoc(null);
    setSelectedMission(null);
    setDroppedPin(null);
    showPush('DEMO RESTABLECIDA', 'Se han restaurado los datos iniciales.', '#FF4D8D');
  };

  const filteredMissions = missions.filter((m) => {
    if (missionFilter === 'pendientes') return m.status !== 'completed';
    if (missionFilter === 'completadas') return m.status === 'completed';
    if (missionFilter === 'maialen') return m.assignedTo === 'maialen';
    if (missionFilter === 'aritz') return m.assignedTo === 'aritz';
    if (missionFilter === 'ambos') return m.assignedTo === 'ambos';
    return true;
  });

  const pendingCount = missions.filter((m) => m.status !== 'completed').length;
  const completedCount = missions.filter((m) => m.status === 'completed').length;

  return (
    <div className="relative w-full h-screen flex flex-col bg-[#09090B] text-white overflow-hidden font-sans select-none">
      <style>{`
        @keyframes lmGpsPulse {
          0% { transform: scale(0.75); opacity: 0.9; }
          100% { transform: scale(2.05); opacity: 0; }
        }
        .lm-vice-map .leaflet-tile-pane {
          filter: saturate(2.1) contrast(1.06) brightness(1.02) hue-rotate(-6deg);
        }
        .leaflet-container {
          background: #CBE6EF !important;
          font-family: inherit;
        }
      `}</style>

      {/* NOTIFICACIÓN PUSH SIMULADA */}
      {pushToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[1200] w-[92%] max-w-sm">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#111115]/95 backdrop-blur-xl border border-[#FF2E93]/45 shadow-[0_10px_30px_rgba(255,46,147,0.22)]">
            <div
              className="w-3 h-3 rounded-full border border-white/60 shrink-0"
              style={{ backgroundColor: pushToast.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-black tracking-wider text-white uppercase">
                {pushToast.title}
              </p>
              <p className="text-xs text-[#A1A1AA] truncate">{pushToast.message}</p>
            </div>
            <button onClick={() => setPushToast(null)} className="p-1 text-[#A1A1AA] hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* OVERLAY: MISSION COMPLETED +XP */}
      {completedOverlay && (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center bg-black/65 backdrop-blur-sm p-6">
          <div className="w-full max-w-xs rounded-3xl bg-[#111115]/95 border border-[#FF2E93]/60 p-6 text-center shadow-[0_0_40px_rgba(255,46,147,0.3)]">
            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-[#FF2E93] to-[#FF7E5F] border-2 border-white/20 flex items-center justify-center mb-3 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <p className="text-[11px] font-black tracking-[0.22em] text-[#FF4D8D] uppercase">
              Mission Completed
            </p>
            <h3 className="text-lg font-extrabold text-white mt-1">
              {completedOverlay.title}
            </h3>
            <div className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#00F5D4] text-[#09090B] font-black text-sm shadow-md">
              <Zap className="w-4 h-4" />+{completedOverlay.xp} XP
            </div>
          </div>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <main className="relative flex-1 overflow-hidden">
        {/* ==================== PESTAÑA 1: MAPA ==================== */}
        {activeTab === 'map' && (
          <div className="relative w-full h-full lm-vice-map">
            <div
              ref={mapContainerRef}
              className="w-full h-full"
              style={{ minHeight: 'calc(100vh - 68px)' }}
            />

            {/* Tinte pastel cyan / lavanda */}
            <div
              className="absolute inset-0 pointer-events-none z-[405]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(56, 214, 196, 0.20), rgba(145, 165, 215, 0.14))',
                mixBlendMode: 'color',
              }}
            />

            {/* Spinner de carga */}
            {!mapReady && !mapError && (
              <div className="absolute inset-0 z-[420] flex flex-col items-center justify-center bg-[#09090B]/85 backdrop-blur-md">
                <div className="w-10 h-10 rounded-full border-4 border-[#FF2E93] border-t-[#00F5D4] animate-spin mb-3" />
                <p className="text-sm font-bold text-white">Cargando mapa de Donostia…</p>
              </div>
            )}

            {/* Error fallback */}
            {mapError && (
              <div className="absolute inset-0 z-[420] flex items-center justify-center bg-[#09090B]/90 p-6">
                <div className="max-w-xs rounded-2xl bg-[#111115]/90 border border-white/10 p-5 text-center shadow-2xl">
                  <p className="text-sm font-bold text-white mb-1">Aviso del mapa</p>
                  <p className="text-xs text-[#A1A1AA]">{mapError}</p>
                </div>
              </div>
            )}

            {/* Header superior + filtros rápidos */}
            <div className="absolute top-3 left-3 right-3 z-[500] space-y-2 pointer-events-none">
              <div className="flex items-center justify-between gap-2">
                <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF2E93] shadow-[0_0_8px_#FF2E93]" />
                  <div>
                    <p className="text-[11px] font-black tracking-wider text-white leading-none">
                      LIFE MODE
                    </p>
                    <p className="text-[10px] font-semibold text-[#A1A1AA] leading-tight">
                      Maialen & Aritz · Nv.{level}
                    </p>
                  </div>
                </div>

                <div className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111115]/90 backdrop-blur-xl border border-white/10 shadow-2xl text-[11px] font-bold text-white">
                  <Star className="w-3.5 h-3.5 text-[#FF2E93] fill-[#FF2E93]" />
                  <span>{pendingCount} activas</span>
                </div>
              </div>

              <div className="pointer-events-auto flex gap-1.5 overflow-x-auto pb-1">
                {QUICK_MAP_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setMapQuickFilter(f.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap border shadow-lg transition ${
                      mapQuickFilter === f.id
                        ? 'bg-[#FF2E93] text-white border-[#FF4D8D]'
                        : 'bg-[#111115]/90 backdrop-blur-xl text-[#E4E4E7] border-white/10 hover:border-[#FF2E93]/50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Banner modo Colocar Pin */}
            {pinMode && (
              <div className="absolute top-28 left-1/2 -translate-x-1/2 z-[500] px-4 py-2 rounded-full bg-[#FF2E93] border border-white/30 shadow-[0_0_20px_rgba(255,46,147,0.5)] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white" />
                <span className="text-xs font-black text-white">
                  Toca el mapa para fijar pin
                </span>
                <button
                  onClick={() => setPinMode(false)}
                  className="ml-1 p-0.5 rounded-full bg-black/20"
                >
                  <X className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            )}

            {/* Controles flotantes */}
            <div className="absolute right-3 bottom-6 z-[500] flex flex-col gap-2">
              <button
                onClick={handleZoomIn}
                aria-label="Acercar"
                className="w-11 h-11 rounded-2xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center text-white hover:border-[#FF2E93]/60 active:scale-95 transition"
              >
                <Plus className="w-5 h-5" />
              </button>
              <button
                onClick={handleZoomOut}
                aria-label="Alejar"
                className="w-11 h-11 rounded-2xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center text-white hover:border-[#FF2E93]/60 active:scale-95 transition"
              >
                <Minus className="w-5 h-5" />
              </button>
              <button
                onClick={handleRecenter}
                aria-label="Centrar GPS"
                className="w-11 h-11 rounded-2xl bg-[#00F5D4] border border-white/20 shadow-[0_4px_18px_rgba(0,245,212,0.35)] flex items-center justify-center text-[#09090B] active:scale-95 transition"
              >
                <Crosshair className="w-5 h-5" />
              </button>
              <button
                onClick={() => setPinMode((prev) => !prev)}
                aria-label="Colocar pin"
                className={`w-11 h-11 rounded-2xl border shadow-2xl flex items-center justify-center active:scale-95 transition ${
                  pinMode
                    ? 'bg-[#FF2E93] border-white/30 text-white shadow-[0_4px_18px_rgba(255,46,147,0.45)]'
                    : 'bg-[#111115]/90 backdrop-blur-xl border-white/10 text-[#FF4D8D]'
                }`}
              >
                <MapPin className="w-5 h-5" />
              </button>
            </div>

            {/* Tarjeta flotante: Lugar seleccionado */}
            {selectedLoc && (
              <div className="absolute left-3 right-16 bottom-6 z-[500] rounded-2xl bg-[#111115]/95 backdrop-blur-xl border border-white/10 p-4 shadow-2xl">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <GtaIconBadge iconId={selectedLoc.category} size={38} />
                    <div className="min-w-0">
                      <p className="text-[10px] font-black text-[#00F5D4] uppercase tracking-wider">
                        {LOCATION_CATEGORIES[selectedLoc.category]?.label || 'Lugar'}
                      </p>
                      <h3 className="text-sm font-extrabold text-white truncate">
                        {selectedLoc.name}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">{selectedLoc.notes}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedLoc(null)}
                    className="p-1.5 rounded-lg bg-white/10 text-[#A1A1AA] hover:text-white shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={() => deleteLocation(selectedLoc.id)}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 text-xs font-bold flex items-center gap-1 hover:bg-rose-500/25"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Eliminar lugar
                  </button>
                </div>
              </div>
            )}

            {/* Tarjeta flotante: Misión seleccionada (estilo GTA VI) */}
            {selectedMission && (
              <div className="absolute left-3 right-16 bottom-6 z-[500] rounded-2xl bg-[#14151C]/95 backdrop-blur-md border border-white/10 border-t-2 border-t-[#FF2E93] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.6)]">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 font-black text-sm text-[#09090B] border border-[#18181B] shadow-md"
                      style={{
                        backgroundColor:
                          selectedMission.assignedTo === 'maialen'
                            ? '#FF4D8D'
                            : selectedMission.assignedTo === 'aritz'
                            ? '#00F5D4'
                            : '#FF7E5F',
                      }}
                    >
                      {(selectedMission.assignedTo || 'M').charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-black tracking-wide text-white uppercase leading-snug">
                        {selectedMission.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-[10px] font-black text-[#FF4D8D] uppercase tracking-wider">
                          {selectedMission.assignedTo}
                        </span>
                        <span className="text-[10px] font-black text-[#00F5D4]">
                          +{selectedMission.xp} XP
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedMission(null)}
                    aria-label="Cerrar"
                    className="p-1.5 rounded-lg bg-white/5 text-[#A1A1AA] hover:text-white hover:bg-white/10 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {(selectedMission.place || selectedMission.day || selectedMission.date) && (
                  <p className="text-[11px] font-semibold text-[#00F5D4] mt-2 flex items-center gap-1.5 flex-wrap">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {[selectedMission.place, selectedMission.day, selectedMission.date]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </p>
                )}

                <p className="text-xs text-[#D4D4D8] leading-relaxed mt-2">
                  {selectedMission.description}
                </p>

                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    onClick={() => completeMission(selectedMission)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4D8D] text-white font-black text-xs tracking-wide uppercase shadow-[0_4px_16px_rgba(255,46,147,0.4)] active:scale-95 transition"
                  >
                    Completar Misión (+{selectedMission.xp} XP)
                  </button>
                  <button
                    onClick={() => deleteMission(selectedMission.id)}
                    aria-label="Eliminar misión"
                    className="p-2.5 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== PESTAÑA 2: MISIONES ==================== */}
        {activeTab === 'missions' && (
          <div className="h-full overflow-y-auto px-4 pt-5 pb-24 bg-gradient-to-b from-[#09090B] via-[#0E0E13] to-[#121216]">
            <div className="max-w-md mx-auto">
              <h1 className="text-xl font-black text-white tracking-tight">Misiones</h1>
              <p className="text-xs text-[#A1A1AA] mb-4">
                Completa retos juntos o en solitario en Donostia.
              </p>

              <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
                {[
                  { id: 'todas', label: 'Todas' },
                  { id: 'pendientes', label: 'Pendientes' },
                  { id: 'completadas', label: 'Completadas' },
                  { id: 'maialen', label: 'Maialen' },
                  { id: 'aritz', label: 'Aritz' },
                  { id: 'ambos', label: 'Ambos' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setMissionFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition ${
                      missionFilter === f.id
                        ? 'bg-[#FF2E93] text-white border-[#FF4D8D]'
                        : 'bg-[#111115] text-[#A1A1AA] border-white/10 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredMissions.length === 0 && (
                  <div className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-6 text-center text-xs text-[#A1A1AA]">
                    No hay misiones en este filtro.
                  </div>
                )}

                {filteredMissions.map((m) => {
                  const badgeColor =
                    m.assignedTo === 'maialen'
                      ? '#FF4D8D'
                      : m.assignedTo === 'aritz'
                      ? '#00F5D4'
                      : '#FF7E5F';
                  const isDone = m.status === 'completed';

                  return (
                    <div
                      key={m.id}
                      className={`rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-4 shadow-2xl transition ${
                        isDone ? 'opacity-55' : 'hover:border-[#FF2E93]/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <GtaIconBadge iconId={m.icon || 'especial'} size={34} />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-black text-[#09090B] uppercase"
                                style={{ backgroundColor: badgeColor }}
                              >
                                {m.assignedTo}
                              </span>
                              <span className="text-xs font-black text-[#00F5D4]">+{m.xp} XP</span>
                            </div>
                            <h3
                              className={`text-sm font-extrabold text-white mt-1 ${
                                isDone ? 'line-through text-[#A1A1AA]' : ''
                              }`}
                            >
                              {m.title}
                            </h3>
                          </div>
                        </div>
                        <button
                          onClick={() => deleteMission(m.id)}
                          className="p-1 text-[#71717A] hover:text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#A1A1AA] mt-1.5">{m.description}</p>

                      {!isDone ? (
                        <button
                          onClick={() => completeMission(m)}
                          className="mt-3 w-full py-2 rounded-2xl bg-gradient-to-r from-[#FF2E93] to-[#FF7E5F] text-white font-black text-xs shadow-[0_4px_15px_rgba(255,46,147,0.3)] active:scale-[0.99] transition"
                        >
                          COMPLETAR MISIÓN
                        </button>
                      ) : (
                        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#00F5D4]">
                          <CheckCircle2 className="w-4 h-4" /> Completada
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ==================== PESTAÑA 3: CREAR ==================== */}
        {activeTab === 'create' && (
          <div className="h-full overflow-y-auto px-4 pt-5 pb-24 bg-gradient-to-b from-[#09090B] via-[#0E0E13] to-[#121216]">
            <div className="max-w-md mx-auto">
              <h1 className="text-xl font-black text-white tracking-tight">Crear</h1>
              <p className="text-xs text-[#A1A1AA] mb-4">
                Añade una misión o marca un lugar con tu icono GTA favorito.
              </p>

              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#111115] border border-white/10 shadow-xl mb-4">
                <button
                  type="button"
                  onClick={() => setCreateType('mission')}
                  className={`py-2 rounded-xl text-xs font-black transition ${
                    createType === 'mission'
                      ? 'bg-[#FF2E93] text-white shadow'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Nueva Misión
                </button>
                <button
                  type="button"
                  onClick={() => setCreateType('location')}
                  className={`py-2 rounded-xl text-xs font-black transition ${
                    createType === 'location'
                      ? 'bg-[#FF2E93] text-white shadow'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Nuevo Lugar
                </button>
              </div>

              <form
                onSubmit={handleCreateSubmit}
                className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-5 shadow-2xl space-y-4"
              >
                {createType === 'mission' ? (
                  <>
                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                        Título
                      </label>
                      <input
                        type="text"
                        value={mTitle}
                        onChange={(e) => setMTitle(e.target.value)}
                        placeholder="Ej: Tomar un helado en Alderdi Eder"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                        Lugar (opcional)
                      </label>
                      <input
                        type="text"
                        value={mPlace}
                        onChange={(e) => setMPlace(e.target.value)}
                        placeholder="Ej: Paseo de La Concha"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                        Descripción
                      </label>
                      <input
                        type="text"
                        value={mDesc}
                        onChange={(e) => setMDesc(e.target.value)}
                        placeholder="Detalles rápidos"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[11px] font-black text-[#A1A1AA] uppercase">
                          Icono (28)
                        </label>
                        <div className="flex items-center gap-1.5">
                          <GtaIconBadge iconId={mIcon} size={22} />
                          <span className="text-[10px] font-bold text-[#E4E4E7]">
                            {LOCATION_CATEGORIES[mIcon]?.label}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5 max-h-40 overflow-y-auto p-2 rounded-2xl bg-[#18181B] border border-[#27272A]">
                        {Object.values(LOCATION_CATEGORIES).map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            title={cat.label}
                            onClick={() => setMIcon(cat.id)}
                            className={`flex items-center justify-center p-1 rounded-xl transition ${
                              mIcon === cat.id
                                ? 'ring-2 ring-[#FF2E93] bg-white/10 scale-105'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                          >
                            <GtaIconBadge iconId={cat.id} size={28} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1.5">
                        Asignado a
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'maialen', label: 'Maialen', color: '#FF4D8D' },
                          { id: 'aritz', label: 'Aritz', color: '#00F5D4' },
                          { id: 'ambos', label: 'Ambos', color: '#FF7E5F' },
                        ].map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setMAssigned(p.id)}
                            className={`py-2 rounded-xl text-xs font-black border transition ${
                              mAssigned === p.id
                                ? 'border-white/30 text-[#09090B]'
                                : 'border-[#27272A] bg-[#18181B] text-[#A1A1AA]'
                            }`}
                            style={mAssigned === p.id ? { backgroundColor: p.color } : undefined}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                          XP
                        </label>
                        <select
                          value={mXp}
                          onChange={(e) => setMXp(Number(e.target.value))}
                          className="w-full px-2 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                        >
                          <option value={50}>50 XP</option>
                          <option value={80}>80 XP</option>
                          <option value={100}>100 XP</option>
                          <option value={120}>120 XP</option>
                          <option value={150}>150 XP</option>
                          <option value={250}>250 XP</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                          Lat
                        </label>
                        <input
                          type="text"
                          value={mLat}
                          onChange={(e) => setMLat(e.target.value)}
                          className="w-full px-2 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                          Lng
                        </label>
                        <input
                          type="text"
                          value={mLng}
                          onChange={(e) => setMLng(e.target.value)}
                          className="w-full px-2 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                        Nombre del lugar
                      </label>
                      <input
                        type="text"
                        value={lName}
                        onChange={(e) => setLName(e.target.value)}
                        placeholder="Ej: Café Favorito"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[11px] font-black text-[#A1A1AA] uppercase">
                          Icono / Categoría (28)
                        </label>
                        <div className="flex items-center gap-1.5">
                          <GtaIconBadge iconId={lCategory} size={22} />
                          <span className="text-[10px] font-bold text-[#E4E4E7]">
                            {LOCATION_CATEGORIES[lCategory]?.label}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5 max-h-44 overflow-y-auto p-2 rounded-2xl bg-[#18181B] border border-[#27272A]">
                        {Object.values(LOCATION_CATEGORIES).map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            title={cat.label}
                            onClick={() => setLCategory(cat.id)}
                            className={`flex items-center justify-center p-1 rounded-xl transition ${
                              lCategory === cat.id
                                ? 'ring-2 ring-[#FF2E93] bg-white/10 scale-105'
                                : 'opacity-80 hover:opacity-100'
                            }`}
                          >
                            <GtaIconBadge iconId={cat.id} size={28} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                        Notas
                      </label>
                      <input
                        type="text"
                        value={lNotes}
                        onChange={(e) => setLNotes(e.target.value)}
                        placeholder="Horario, consejo, etc."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white placeholder-[#71717A] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                          Latitud
                        </label>
                        <input
                          type="text"
                          value={lLat}
                          onChange={(e) => setLLat(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                          Longitud
                        </label>
                        <input
                          type="text"
                          value={lLng}
                          onChange={(e) => setLLng(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                        />
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF2E93] to-[#FF7E5F] text-white font-black text-sm shadow-[0_6px_22px_rgba(255,46,147,0.35)] active:scale-[0.99] transition"
                >
                  {createType === 'mission'
                    ? 'Guardar Misión en el Mapa'
                    : 'Guardar Lugar en el Mapa'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================== PESTAÑA 4: ACTIVIDADES ==================== */}
        {activeTab === 'activities' && (
          <div className="h-full overflow-y-auto px-4 pt-5 pb-24 bg-gradient-to-b from-[#09090B] via-[#0E0E13] to-[#121216]">
            <div className="max-w-md mx-auto space-y-4">
              <div>
                <h1 className="text-xl font-black text-white tracking-tight">Actividades</h1>
                <p className="text-xs text-[#A1A1AA]">
                  Propuestas semanales en pareja listas para añadir al mapa.
                </p>
              </div>

              <div className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-4 shadow-2xl space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-[#FF4D8D] uppercase">
                      Semana actual · #{weekNumber}
                    </p>
                    <h2 className="text-base font-black text-white">Planes de la semana</h2>
                  </div>
                  <button
                    type="button"
                    onClick={generateNextWeekProposals}
                    className="px-3 py-1.5 rounded-full bg-[#18181B] border border-white/10 text-[11px] font-extrabold text-[#00F5D4] hover:border-[#00F5D4]/50 active:scale-95 transition"
                  >
                    Nueva semana
                  </button>
                </div>

                <div className="space-y-3">
                  {weeklyProposals.filter((p) => !p.dismissed).length === 0 && (
                    <div className="rounded-2xl bg-[#18181B] border border-white/5 p-4 text-center text-xs text-[#A1A1AA]">
                      Habéis descartado todos los planes de esta semana. Pulsa «Nueva semana».
                    </div>
                  )}

                  {weeklyProposals
                    .filter((p) => !p.dismissed)
                    .map((p) => {
                      const bothAccepted = p.acceptedByMaialen && p.acceptedByAritz;
                      return (
                        <div
                          key={p.instanceId}
                          className={`rounded-2xl transition ${
                            bothAccepted && !p.addedToMap
                              ? 'p-[1.5px] bg-gradient-to-r from-[#FF2E93] via-[#FF7E5F] to-[#00F5D4] shadow-[0_0_24px_rgba(255,46,147,0.25)]'
                              : 'border border-white/10'
                          }`}
                        >
                          <div className="rounded-2xl bg-[#121216] p-3.5 space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2.5">
                                <GtaIconBadge iconId={p.icon} size={34} />
                                <div>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-black text-[#E4E4E7] uppercase">
                                      {p.category}
                                    </span>
                                    <span className="text-[11px] font-black text-[#00F5D4]">
                                      +{p.xp} XP
                                    </span>
                                    {p.addedToMap && (
                                      <span className="px-2 py-0.5 rounded-full bg-[#00F5D4]/20 border border-[#00F5D4]/40 text-[10px] font-black text-[#00F5D4]">
                                        En el mapa
                                      </span>
                                    )}
                                  </div>
                                  <h3 className="text-sm font-extrabold text-white mt-1">
                                    {p.title}
                                  </h3>
                                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                                    {p.description}
                                  </p>
                                </div>
                              </div>
                              {!p.addedToMap && (
                                <button
                                  type="button"
                                  title="Descartar plan"
                                  onClick={() => dismissProposal(p.instanceId)}
                                  className="p-1 rounded-full text-[#71717A] hover:text-white hover:bg-white/10 transition"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>

                            {!p.addedToMap ? (
                              <>
                                <div className="grid grid-cols-2 gap-2">
                                  <button
                                    type="button"
                                    onClick={() => toggleProposalAcceptance(p.instanceId, 'maialen')}
                                    className={`py-2 px-2.5 rounded-xl text-[11px] font-black border transition ${
                                      p.acceptedByMaialen
                                        ? 'bg-[#FF2E93] border-[#FF4D8D] text-white shadow-[0_0_14px_rgba(255,46,147,0.35)]'
                                        : 'bg-[#18181B] border-[#27272A] text-[#A1A1AA] hover:border-[#FF2E93]/50'
                                    }`}
                                  >
                                    {p.acceptedByMaialen ? 'Maialen: Aceptado' : 'Maialen: Aceptar'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => toggleProposalAcceptance(p.instanceId, 'aritz')}
                                    className={`py-2 px-2.5 rounded-xl text-[11px] font-black border transition ${
                                      p.acceptedByAritz
                                        ? 'bg-[#00F5D4] border-[#00F5D4] text-[#09090B] shadow-[0_0_14px_rgba(0,245,212,0.3)]'
                                        : 'bg-[#18181B] border-[#27272A] text-[#A1A1AA] hover:border-[#00F5D4]/50'
                                    }`}
                                  >
                                    {p.acceptedByAritz ? 'Aritz: Aceptado' : 'Aritz: Aceptar'}
                                  </button>
                                </div>

                                {bothAccepted && (
                                  <button
                                    type="button"
                                    onClick={() => openProposalModal(p)}
                                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] via-[#FF7E5F] to-[#00F5D4] text-[#09090B] font-black text-xs shadow-lg active:scale-[0.99] transition"
                                  >
                                    Añadir detalles y al mapa
                                  </button>
                                )}
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveTab('map')}
                                className="w-full py-2 rounded-xl bg-[#00F5D4]/15 border border-[#00F5D4]/40 text-[#00F5D4] font-black text-xs hover:bg-[#00F5D4]/25 transition"
                              >
                                Ver en el mapa
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: AÑADIR DETALLES Y AL MAPA */}
        {proposalModal && (
          <div className="fixed inset-0 z-[1250] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-3">
            <form
              onSubmit={handleSaveProposalToMap}
              className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111115]/95 border border-[#FF2E93]/45 p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <GtaIconBadge iconId={pIcon} size={36} />
                  <div>
                    <p className="text-[10px] font-black tracking-widest text-[#00F5D4] uppercase">
                      ¡Plan aceptado por ambos!
                    </p>
                    <h3 className="text-base font-black text-white leading-tight">
                      {proposalModal.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setProposalModal(null)}
                  className="p-1.5 rounded-full bg-white/10 text-[#A1A1AA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                  Lugar
                </label>
                <input
                  type="text"
                  value={pPlace}
                  onChange={(e) => setPPlace(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                    Día
                  </label>
                  <input
                    type="text"
                    value={pDay}
                    onChange={(e) => setPDay(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1">
                    Fecha
                  </label>
                  <input
                    type="date"
                    value={pDate}
                    onChange={(e) => setPDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1.5">
                  Personaje responsable
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'maialen', label: 'Maialen', color: '#FF4D8D' },
                    { id: 'aritz', label: 'Aritz', color: '#00F5D4' },
                    { id: 'ambos', label: 'Ambos', color: '#FF7E5F' },
                  ].map((player) => (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => setPAssigned(player.id)}
                      className={`py-2 rounded-xl text-xs font-black border transition ${
                        pAssigned === player.id
                          ? 'border-white/30 text-[#09090B]'
                          : 'border-[#27272A] bg-[#18181B] text-[#A1A1AA]'
                      }`}
                      style={pAssigned === player.id ? { backgroundColor: player.color } : undefined}
                    >
                      {player.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-black text-[#A1A1AA] uppercase">
                    Icono del mapa (28)
                  </label>
                  <span className="text-[10px] font-bold text-[#E4E4E7]">
                    {LOCATION_CATEGORIES[pIcon]?.label}
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1.5 max-h-36 overflow-y-auto p-2 rounded-2xl bg-[#18181B] border border-[#27272A]">
                  {Object.values(LOCATION_CATEGORIES).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      title={cat.label}
                      onClick={() => setPIcon(cat.id)}
                      className={`flex items-center justify-center p-1 rounded-xl transition ${
                        pIcon === cat.id
                          ? 'ring-2 ring-[#FF2E93] bg-white/10 scale-105'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      <GtaIconBadge iconId={cat.id} size={28} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                    Latitud
                  </label>
                  <input
                    type="text"
                    value={pLat}
                    onChange={(e) => setPLat(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-[#A1A1AA] uppercase mb-1">
                    Longitud
                  </label>
                  <input
                    type="text"
                    value={pLng}
                    onChange={(e) => setPLng(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#18181B] border border-[#27272A] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FF2E93]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF2E93] via-[#FF7E5F] to-[#00F5D4] text-[#09090B] font-black text-sm shadow-lg active:scale-[0.99] transition"
              >
                Confirmar y añadir al mapa
              </button>
            </form>
          </div>
        )}

        {/* ==================== PESTAÑA 5: PERFIL ==================== */}
        {activeTab === 'profile' && (
          <div className="h-full overflow-y-auto px-4 pt-5 pb-24 bg-gradient-to-b from-[#09090B] via-[#0E0E13] to-[#121216]">
            <div className="max-w-md mx-auto space-y-4">
              <div className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF2E93] to-[#00F5D4] flex items-center justify-center shadow-lg">
                    <Users className="w-6 h-6 text-[#09090B]" />
                  </div>
                  <div>
                    <h1 className="text-lg font-black text-white leading-tight">
                      Maialen & Aritz
                    </h1>
                    <p className="text-xs font-semibold text-[#A1A1AA]">
                      Donostia / San Sebastián · Nivel {level}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-[11px] font-black text-[#E4E4E7] mb-1">
                    <span>XP COMPARTIDA</span>
                    <span>
                      {xpInLevel} / 500 XP ({sharedXp} total)
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#18181B] border border-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#FF2E93] via-[#FF7E5F] to-[#00F5D4] transition-all duration-500"
                      style={{ width: `${xpPercent}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-4">
                  <div className="rounded-2xl bg-[#18181B] border border-white/5 p-3 text-center">
                    <p className="text-lg font-black text-[#FF4D8D]">{completedCount}</p>
                    <p className="text-[10px] font-bold text-[#A1A1AA] uppercase">
                      Misiones completadas
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#18181B] border border-white/5 p-3 text-center">
                    <p className="text-lg font-black text-[#00F5D4]">{locations.length}</p>
                    <p className="text-[10px] font-bold text-[#A1A1AA] uppercase">
                      Lugares guardados
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-4 shadow-2xl">
                <p className="text-[11px] font-black text-[#A1A1AA] uppercase mb-2">
                  Jugador activo
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'maialen', name: 'Maialen', color: '#FF4D8D' },
                    { id: 'aritz', name: 'Aritz', color: '#00F5D4' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePlayer(p.id)}
                      className={`py-2.5 rounded-2xl text-xs font-black border transition ${
                        activePlayer === p.id
                          ? 'border-white/30 text-[#09090B] shadow-md'
                          : 'border-[#27272A] bg-[#18181B] text-[#A1A1AA]'
                      }`}
                      style={activePlayer === p.id ? { backgroundColor: p.color } : undefined}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-[#111115]/90 backdrop-blur-xl border border-white/10 p-4 shadow-2xl">
                <p className="text-[11px] font-black text-[#A1A1AA] uppercase mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#FF4D8D]" /> Logros de Pareja
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#00F5D4]/10 border border-[#00F5D4]/40">
                    <div>
                      <p className="text-xs font-extrabold text-white">Exploradores de La Concha</p>
                      <p className="text-[11px] text-[#A1A1AA]">5 lugares guardados en Donostia</p>
                    </div>
                    <span className="text-[11px] font-black text-[#00F5D4]">+100</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-[#18181B] border border-white/5 opacity-75">
                    <div>
                      <p className="text-xs font-extrabold text-white">Racha Tropical</p>
                      <p className="text-[11px] text-[#A1A1AA]">Alcanza el Nivel 3 compartido</p>
                    </div>
                    <span className="text-[11px] font-black text-[#FF4D8D]">+300</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  showPush(
                    'MISSION EXPIRING SOON',
                    'Paseo al atardecer por La Concha termina en 1 hora.',
                    '#FF2E93'
                  )
                }
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF2E93] to-[#FF7E5F] text-white font-black text-xs flex items-center justify-center gap-2 shadow-[0_6px_22px_rgba(255,46,147,0.35)] active:scale-[0.99] transition"
              >
                <Bell className="w-4 h-4" /> Probar Notificación Push
              </button>

              <button
                onClick={handleResetDemo}
                className="w-full py-3 rounded-2xl bg-[#18181B] border border-white/10 text-[#A1A1AA] hover:text-white font-black text-xs flex items-center justify-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4" /> Restablecer datos de demo
              </button>
            </div>
          </div>
        )}
      </main>

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      <nav className="relative z-[600] h-[68px] px-2 bg-[#111115]/90 backdrop-blur-xl border-t border-white/10 shadow-2xl flex items-center justify-around">
        {[
          { id: 'map', label: 'Mapa', icon: MapIcon },
          { id: 'missions', label: 'Misiones', icon: Target },
          { id: 'create', label: 'Crear', icon: Plus },
          { id: 'activities', label: 'Actividades', icon: Calendar },
          { id: 'profile', label: 'Perfil', icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-2xl transition ${
                isActive
                  ? 'bg-[#FF2E93]/20 text-[#FF4D8D]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.9]'}`} />
              <span className="text-[10px] font-extrabold">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
