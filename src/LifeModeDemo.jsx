import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Map as MapIcon,
  Target,
  PlusCircle,
  Sparkles,
  User,
  Navigation,
  Plus,
  Minus,
  MapPin,
  CheckCircle2,
  Trash2,
  Calendar,
  RefreshCw,
  X,
  Heart,
} from 'lucide-react';

const DONOSTIA_CENTER = [43.3183, -1.9812];
const STORAGE_KEY = 'lifemode_ma_donostia_v1';

// Cada icono lleva su propio fondo, borde y etiqueta (como en la lámina visual)
const ICON_META = {
  fork: { label: 'Restaurante', bg: '#C9D6DF', border: '#6C7A89', fg: '#232931' },
  shirt: { label: 'Camiseta', bg: '#C7C9CE', border: '#6B6E75', fg: '#232931' },
  mic: { label: 'Música', bg: '#F7C9DA', border: '#B27A92', fg: '#232931' },
  scissors: { label: 'Peluquería', bg: '#F59E9B', border: '#B0615E', fg: '#232931' },
  basket: { label: 'Compra', bg: '#D1E5EC', border: '#75919B', fg: '#232931' },
  shoe: { label: 'Deporte', bg: '#F2C6C2', border: '#A87470', fg: '#232931' },
  dumbbell: { label: 'Gimnasio', bg: '#BFCAD4', border: '#697580', fg: '#232931' },
  martini: { label: 'Copas', bg: '#C9E4F0', border: '#6D8C9C', fg: '#232931' },
  asterisk: { label: 'Especial', bg: '#F79D9E', border: '#B35F60', fg: '#232931' },
  burger: { label: 'Comida', bg: '#C6DCE0', border: '#6B858A', fg: '#232931' },
  anchor: { label: 'Puerto', bg: '#C7D3E3', border: '#6D7A8C', fg: '#232931' },
  drink: { label: 'Bebida', bg: '#CBE0D6', border: '#6F877C', fg: '#232931' },
  megaphone: { label: 'Anuncio', bg: '#D4CCD8', border: '#7B7280', fg: '#232931' },
  heart: { label: 'Pareja', bg: '#C4C6EC', border: '#6E719C', fg: '#232931' },
  pool8: { label: 'Ocio/Billar', bg: '#C2D9D6', border: '#69827F', fg: '#232931' },
  fuel: { label: 'Gasolinera', bg: '#D2DCE2', border: '#76828A', fg: '#232931' },
  home: { label: 'Casa', bg: '#F0A8C8', border: '#A66381', fg: '#232931' },
  tennis: { label: 'Tenis', bg: '#F4C2C2', border: '#AC7373', fg: '#232931' },
  golf: { label: 'Golf', bg: '#F6C1AE', border: '#B07560', fg: '#232931' },
  plane: { label: 'Viaje', bg: '#EAC2E0', border: '#A07496', fg: '#232931' },
  devil: { label: 'Desafío', bg: '#D8C8D2', border: '#806F7A', fg: '#232931' },
  globe: { label: 'Internet/Red', bg: '#F79D9E', border: '#B35F60', fg: '#232931' },
  tree: { label: 'Naturaleza', bg: '#CEE0BE', border: '#7A8E68', fg: '#232931' },
  waves: { label: 'Playa/Surf', bg: '#C5DDE5', border: '#6B8690', fg: '#232931' },
  fireworks: { label: 'Fiesta', bg: '#F2CCD8', border: '#A87C8A', fg: '#232931' },
  health: { label: 'Salud', bg: '#F28F8B', border: '#AD5754', fg: '#232931' },
  spa: { label: 'Bienestar', bg: '#C3E3D2', border: '#6A8F7C', fg: '#232931' },
  relax: { label: 'Relax', bg: '#CFCDE8', border: '#7A7898', fg: '#232931' },
  ticket: { label: 'Eventos', bg: '#F2E7BE', border: '#ABA074', fg: '#232931' },
  bowling: { label: 'Bolo', bg: '#F7CEBA', border: '#B2836D', fg: '#232931' },
  run: { label: 'Correr', bg: '#C6E0BE', border: '#708E67', fg: '#232931' },
  meditate: { label: 'Meditación', bg: '#D6CCE6', border: '#807494', fg: '#232931' },
  soccer: { label: 'Fútbol', bg: '#F3E5B8', border: '#ACA06F', fg: '#232931' },
  coaster: { label: 'Montaña rusa', bg: '#F5C4B6', border: '#AE7A6B', fg: '#232931' },
  discoball: { label: 'Bola disco', bg: '#E6C2D6', border: '#9B738A', fg: '#232931' },
};

const ICON_KEYS = Object.keys(ICON_META);

const ICON_PATHS_SVG = {
  fork: '<path d="M7 3v18M10 3v6a3 3 0 0 1-6 0V3M17 3v18c0-4 2-6 2-10V3"/>',
  shirt: '<path d="M6 4l4 2h4l4-2 3 5-3 2v9H6v-9l-3-2 3-5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  scissors: '<path d="M6 6l12 12M18 6L6 18M7 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm14 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>',
  basket: '<path d="M5 10h14l-2 10H7L5 10zm3 0l4-6 4 6"/>',
  shoe: '<path d="M3 16h18v3H3v-3zm2-4l5 2 3-3 8 5H5v-4z"/>',
  dumbbell: '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
  martini: '<path d="M4 5h16l-8 9v6m-4 0h8"/>',
  asterisk: '<path d="M12 4v16M5 8l14 8M19 8L5 16"/>',
  burger: '<path d="M4 10a8 8 0 0 1 16 0H4zm0 4h16v2H4zm0 4h16v2H4z"/>',
  anchor: '<path d="M12 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 4v11m-7-5a7 7 0 0 0 14 0"/>',
  drink: '<path d="M7 5h11l-2 15H8L7 5zm9-2l3 2"/>',
  megaphone: '<path d="M4 11l12-5v12L4 13v-2zm13 1l4-2v4l-4-2z"/>',
  heart: '<path d="M12 20s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 5.7-8 11-8 11z"/>',
  pool8: '<circle cx="12" cy="12" r="8"/>',
  fuel: '<path d="M5 4h10v16H5V4zm10 5l4 2v7a2 2 0 0 0 2 2"/>',
  home: '<path d="M3 11l9-7 9 7v9h-6v-6h-6v6H3v-9z"/>',
  tennis: '<path d="M6 18l10-10M16 4a4 4 0 1 0 4 4"/>',
  golf: '<path d="M6 20V4l10 4-10 4M15 19a3 3 0 1 0 6 0 3 3 0 0 0-6 0z"/>',
  plane: '<path d="M21 16l-7-4V5a2 2 0 0 0-4 0v7l-7 4v2l7-2v4l-2 1.5V21l3.5-1 3.5 1v-1.5L14 20v-4l7 2v-2z"/>',
  devil: '<path d="M6 5l2 5a6 6 0 0 0 8 0l2-5-2 14H8L6 5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  tree: '<path d="M12 22v-5m0 0l-6-7h4l-3-5 5-3 5 3-3 5h4l-6 7z"/>',
  waves: '<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  fireworks: '<path d="M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6l2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6l2.8-2.8"/>',
  health: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"/>',
  spa: '<path d="M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10zm0 16v-6"/>',
  relax: '<path d="M4 10h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5zm12 1h2a2 2 0 0 1 0 4h-2M8 3v3m4-3v3"/>',
  ticket: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8zM15 6v12"/>',
  bowling: '<path d="M7 4a2 2 0 1 1 4 0c0 1-.5 2-1 3 1 2 2 4 2 7a3 3 0 0 1-6 0c0-3 1-5 2-7-.5-1-1-2-1-3z"/><circle cx="17" cy="15" r="4"/>',
  run: '<circle cx="15" cy="5" r="2"/><path d="M12 9l-2 4 3 3-2 5M12 9l4 1 2 3M10 13l-4 1-2 3"/>',
  meditate: '<circle cx="12" cy="5" r="2"/><path d="M12 9c-2 0-4 2-4 5l-3 3h14l-3-3c0-3-2-5-4-5zM6 19h12"/>',
  soccer: '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10l4-3zM12 3v4M20.5 9l-4.5 1M17.5 19l-3-4M6.5 19l3-4M3.5 9l4.5 1"/>',
  coaster: '<path d="M2 18c3-10 6-10 9 0s6-12 11-4M2 20h20M6 13v7M11 18v2M17 12v8"/>',
  discoball: '<path d="M12 2v4"/><circle cx="12" cy="14" r="7"/><path d="M5 14h14M12 7v14M7.5 10.5h9M7.5 17.5h9"/>',
};

const WEEKLY_PROPOSALS = [
  {
    id: 'w1',
    title: 'Atardecer en el Peine del Viento',
    summary: 'Paseo al caer el sol con música y fotos en las rocas.',
    xp: 180,
    icon: 'heart',
    coords: [43.3176, -2.0085],
  },
  {
    id: 'w2',
    title: 'Ruta de pintxos por Parte Vieja',
    summary: 'Tres bares, un txakoli y votación de mejor bocado.',
    xp: 220,
    icon: 'fork',
    coords: [43.3242, -1.9854],
  },
  {
    id: 'w3',
    title: 'Subida al Monte Urgull',
    summary: 'Mirador del Sagrado Corazón y vistas a la bahía.',
    xp: 160,
    icon: 'tree',
    coords: [43.3266, -1.9873],
  },
  {
    id: 'w4',
    title: 'Tarde de cine + helado en Gros',
    summary: 'Sesión doble o estreno y paseo por Zurriola.',
    xp: 150,
    icon: 'martini',
    coords: [43.3257, -1.9762],
  },
];

const INITIAL_STATE = {
  currentUser: 'Maialen',
  xp: 1240,
  level: 7,
  streak: 12,
  missions: [
    {
      id: 'm1',
      title: 'Café en La Concha',
      note: 'Desayuno frente a la bahía antes de empezar el día.',
      assignee: 'Ambos',
      xp: 120,
      completed: false,
      coords: [43.3189, -1.9845],
    },
    {
      id: 'm2',
      title: 'Recoger paquete en centro',
      note: 'Pasar por la tienda de ropa antes de las 19:00.',
      assignee: 'Maialen',
      xp: 90,
      completed: false,
      coords: [43.3171, -1.9818],
    },
  ],
  places: [
    {
      id: 'p1',
      name: 'Banco Central',
      category: 'Banco',
      icon: 'fuel',
      coords: [43.3198, -1.9802],
    },
    {
      id: 'p2',
      name: 'Casa M&A',
      category: 'Casa',
      icon: 'home',
      coords: [43.3212, -1.9781],
    },
    {
      id: 'p3',
      name: 'Pintxos Spot',
      category: 'Restaurante',
      icon: 'fork',
      coords: [43.3238, -1.9848],
    },
  ],
  proposals: WEEKLY_PROPOSALS.map((p) => ({
    ...p,
    maialenAccepted: false,
    aritzAccepted: false,
    dismissed: false,
    addedToMap: false,
  })),
  activity: [
    { id: 'a1', text: 'Maialen y Aritz completaron "Paseo por el Kursaal"', xp: 140, time: 'Ayer', owner: 'Ambos' },
  ],
};

function GtaIconBadge({ iconKey = 'fork', size = 34 }) {
  const meta = ICON_META[iconKey] || ICON_META.fork;
  const svgInner = ICON_PATHS_SVG[iconKey] || ICON_PATHS_SVG.fork;
  const iconSize = Math.round(size * 0.56);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: meta.bg,
        border: `2.5px solid ${meta.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,0.28)',
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke={meta.fg}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: svgInner }}
      />
    </div>
  );
}

function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve(window.L);
    const cssId = 'leaflet-css-cdn';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
    const scriptId = 'leaflet-js-cdn';
    const existing = document.getElementById(scriptId);
    if (existing) {
      existing.addEventListener('load', () => resolve(window.L));
      existing.addEventListener('error', reject);
      return;
    }
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => resolve(window.L);
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

export default function LifeModeDemo() {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...INITIAL_STATE, ...JSON.parse(raw) } : INITIAL_STATE;
    } catch {
      return INITIAL_STATE;
    }
  });

  const [tab, setTab] = useState('mapa');
  const [selectedMission, setSelectedMission] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [pinMode, setPinMode] = useState(false);
  const [pickingProposal, setPickingProposal] = useState(null);
  const [pendingCoords, setPendingCoords] = useState(DONOSTIA_CENTER);
  const [gpsCoords, setGpsCoords] = useState(DONOSTIA_CENTER);
  const [toast, setToast] = useState(null);
  const [completedBanner, setCompletedBanner] = useState(null);
  const [proposalModal, setProposalModal] = useState(null);
  const [proposalForm, setProposalForm] = useState({
    place: '',
    day: 'Sábado',
    date: '',
    owner: 'Ambos',
    icon: 'heart',
    coords: DONOSTIA_CENTER,
  });

  const [createType, setCreateType] = useState('mision');
  const [formTitle, setFormTitle] = useState('');
  const [formNote, setFormNote] = useState('');
  const [formAssignee, setFormAssignee] = useState('Ambos');
  const [formXp, setFormXp] = useState(120);
  const [formCategory, setFormCategory] = useState('Restaurante');
  const [formIcon, setFormIcon] = useState('fork');

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const gpsMarkerRef = useRef(null);
  const pinModeRef = useRef(false);
  const pickingProposalRef = useRef(null);
  const markerJustClickedRef = useRef(false);

  const currentUser = state.currentUser || 'Maialen';

  useEffect(() => {
    pinModeRef.current = pinMode;
  }, [pinMode]);

  useEffect(() => {
    pickingProposalRef.current = pickingProposal;
  }, [pickingProposal]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    if (!navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setGpsCoords([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {},
      { enableHighAccuracy: true, maximumAge: 10000 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    let cancelled = false;

    loadLeaflet().then((L) => {
      if (cancelled || !mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: DONOSTIA_CENTER,
          zoom: 17,
          maxZoom: 19,
          zoomControl: false,
          attributionControl: true,
        });

        L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
          {
            maxZoom: 19,
            maxNativeZoom: 16,
            attribution: 'Esri · Life Mode M&A',
          }
        ).addTo(map);

        map.on('click', (e) => {
          // Si se acaba de pulsar un marcador o lugar, ignoramos el click del mapa
          if (markerJustClickedRef.current) {
            markerJustClickedRef.current = false;
            return;
          }

          const coords = [Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5))];
          setPendingCoords(coords);

          if (pickingProposalRef.current) {
            const targetProposal = pickingProposalRef.current;
            setPickingProposal(null);
            setProposalForm((prev) => ({ ...prev, coords }));
            setProposalModal(targetProposal);
            showToast('Ubicación del plan fijada');
            return;
          }

          if (pinModeRef.current) {
            setPinMode(false);
            setCreateType('lugar');
            setTab('crear');
            showToast('Coordenadas fijadas para tu nuevo lugar');
          } else {
            setSelectedMission(null);
            setSelectedPlace(null);
          }
        });

        markersLayerRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;
      const layer = markersLayerRef.current;
      layer.clearLayers();

      if (gpsMarkerRef.current) {
        map.removeLayer(gpsMarkerRef.current);
      }
      const gpsIcon = L.divIcon({
        className: 'gps-marker',
        html: `
          <div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
            <span class="gps-pulse-ring" style="position:absolute;width:24px;height:24px;border-radius:9999px;background:rgba(0,245,212,0.45);"></span>
            <span style="position:relative;width:14px;height:14px;border-radius:9999px;background:#00F5D4;border:2.5px solid #09090B;box-shadow:0 0 12px rgba(0,245,212,0.9);"></span>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      gpsMarkerRef.current = L.marker(gpsCoords, { icon: gpsIcon, interactive: false }).addTo(map);

      // Lugares guardados: clic fiable en móvil y escritorio para abrir tarjeta de detalle y eliminar
      state.places.forEach((place) => {
        const meta = ICON_META[place.icon] || ICON_META.fork;
        const svgInner = ICON_PATHS_SVG[place.icon] || ICON_PATHS_SVG.fork;
        const icon = L.divIcon({
          className: 'place-marker',
          html: `
            <div title="${place.name}" style="
              width:38px;height:38px;border-radius:10px;
              background:${meta.bg};border:2.5px solid ${meta.border};
              display:flex;align-items:center;justify-content:center;
              box-shadow:0 6px 14px rgba(9,9,11,0.35);
              cursor:pointer;pointer-events:auto;
            ">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${meta.fg}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;">
                ${svgInner}
              </svg>
            </div>
          `,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        });
        const m = L.marker(place.coords, { icon, interactive: true, bubblingMouseEvents: false }).addTo(layer);
        m.on('click', (e) => {
          markerJustClickedRef.current = true;
          if (e.originalEvent) {
            e.originalEvent.stopPropagation();
          }
          setTimeout(() => {
            markerJustClickedRef.current = false;
          }, 150);
          setSelectedMission(null);
          setSelectedPlace(place);
        });
      });

      state.missions
        .filter((m) => !m.completed)
        .forEach((mission) => {
          const initial = (mission.title || 'M').trim().charAt(0).toUpperCase();
          const pin = L.divIcon({
            className: 'mission-pin',
            html: `
              <div style="position:relative;width:44px;height:52px;display:flex;align-items:flex-start;justify-content:center;cursor:pointer;pointer-events:auto;">
                <span style="position:absolute;top:2px;width:36px;height:36px;border-radius:9999px;background:rgba(255,46,147,0.25);pointer-events:none;"></span>
                <div style="
                  position:relative;width:36px;height:36px;
                  border-radius:50% 50% 50% 0;transform:rotate(-45deg);
                  background:linear-gradient(135deg,#FF2E93,#FF5CA8);
                  border:2.5px solid #09090B;
                  box-shadow:0 8px 18px rgba(255,46,147,0.45);
                  display:flex;align-items:center;justify-content:center;
                  pointer-events:none;
                ">
                  <span style="transform:rotate(45deg);color:#FFFFFF;font-weight:900;font-size:14px;">${initial}</span>
                </div>
              </div>
            `,
            iconSize: [44, 52],
            iconAnchor: [22, 46],
          });
          const m = L.marker(mission.coords, { icon: pin, interactive: true, bubblingMouseEvents: false }).addTo(layer);
          m.on('click', (e) => {
            markerJustClickedRef.current = true;
            if (e.originalEvent) {
              e.originalEvent.stopPropagation();
            }
            setTimeout(() => {
              markerJustClickedRef.current = false;
            }, 150);
            setSelectedPlace(null);
            setSelectedMission(mission);
          });
        });

      if (tab === 'mapa') {
        setTimeout(() => map.invalidateSize(), 120);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [tab, state.missions, state.places, gpsCoords]);

  const activeMissions = useMemo(
    () => state.missions.filter((m) => !m.completed),
    [state.missions]
  );

  const myMissions = useMemo(
    () =>
      activeMissions.filter(
        (m) => m.assignee === currentUser || m.assignee === 'Ambos'
      ),
    [activeMissions, currentUser]
  );

  const myAcceptedPlans = useMemo(
    () =>
      state.proposals.filter((p) => {
        if (p.dismissed) return false;
        return currentUser === 'Maialen' ? p.maialenAccepted : p.aritzAccepted;
      }),
    [state.proposals, currentUser]
  );

  const myActivity = useMemo(
    () =>
      state.activity.filter((a) => {
        if (a.owner) return a.owner === currentUser || a.owner === 'Ambos';
        return a.text?.includes(currentUser) || a.text?.includes('Ambos');
      }),
    [state.activity, currentUser]
  );

  const deletePlace = (placeId) => {
    setState((prev) => ({
      ...prev,
      places: prev.places.filter((p) => p.id !== placeId),
    }));
    setSelectedPlace(null);
    showToast('Lugar eliminado del mapa');
  };

  const completeMission = (missionId) => {
    setState((prev) => {
      const target = prev.missions.find((m) => m.id === missionId);
      if (!target || target.completed) return prev;
      const nextXp = prev.xp + target.xp;
      const nextLevel = Math.floor(nextXp / 250) + 1;
      setCompletedBanner({ title: target.title, xp: target.xp });
      setTimeout(() => setCompletedBanner(null), 2400);
      return {
        ...prev,
        xp: nextXp,
        level: nextLevel,
        missions: prev.missions.map((m) =>
          m.id === missionId ? { ...m, completed: true } : m
        ),
        activity: [
          {
            id: `a_${Date.now()}`,
            text: `Completada "${target.title}" (${target.assignee})`,
            xp: target.xp,
            time: 'Ahora',
            owner: target.assignee,
          },
          ...prev.activity,
        ],
      };
    });
    setSelectedMission(null);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    if (createType === 'mision') {
      const newMission = {
        id: `m_${Date.now()}`,
        title: formTitle.trim(),
        note: formNote.trim() || 'Misión compartida en Donostia.',
        assignee: formAssignee,
        xp: Number(formXp) || 100,
        completed: false,
        coords: pendingCoords,
      };
      setState((prev) => ({
        ...prev,
        missions: [newMission, ...prev.missions],
      }));
      showToast('Misión añadida al mapa');
    } else {
      const newPlace = {
        id: `p_${Date.now()}`,
        name: formTitle.trim(),
        category: formCategory || ICON_META[formIcon]?.label || 'Lugar',
        icon: formIcon,
        coords: pendingCoords,
      };
      setState((prev) => ({
        ...prev,
        places: [newPlace, ...prev.places],
      }));
      showToast('Lugar guardado en el mapa');
    }
    setFormTitle('');
    setFormNote('');
    setTab('mapa');
  };

  const toggleProposalAccept = (id, who) => {
    setState((prev) => ({
      ...prev,
      proposals: prev.proposals.map((p) => {
        if (p.id !== id) return p;
        if (who === 'ambos') {
          const both = p.maialenAccepted && p.aritzAccepted;
          return { ...p, maialenAccepted: !both, aritzAccepted: !both };
        }
        return {
          ...p,
          maialenAccepted: who === 'maialen' ? !p.maialenAccepted : p.maialenAccepted,
          aritzAccepted: who === 'aritz' ? !p.aritzAccepted : p.aritzAccepted,
        };
      }),
    }));
  };

  const openProposalModal = (proposal) => {
    setProposalModal(proposal);
    setProposalForm({
      place: 'Donostia / San Sebastián',
      day: 'Sábado',
      date: '2027-01-09',
      owner: 'Ambos',
      icon: proposal.icon || 'heart',
      coords: proposal.coords || DONOSTIA_CENTER,
    });
  };

  const startPickProposalLocation = () => {
    if (!proposalModal) return;
    setPickingProposal(proposalModal);
    setProposalModal(null);
    setTab('mapa');
    showToast('Toca el mapa donde quieras ubicar el plan');
  };

  const saveProposalToMap = (e) => {
    e.preventDefault();
    if (!proposalModal) return;
    const coords = proposalForm.coords || proposalModal.coords || DONOSTIA_CENTER;
    const newMission = {
      id: `m_${Date.now()}`,
      title: proposalModal.title,
      note: `${proposalForm.place} · ${proposalForm.day}${proposalForm.date ? ` (${proposalForm.date})` : ''} — ${proposalModal.summary}`,
      assignee: proposalForm.owner,
      xp: proposalModal.xp,
      completed: false,
      coords,
    };
    const newPlace = {
      id: `p_${Date.now()}_pl`,
      name: proposalForm.place || proposalModal.title,
      category: 'Plan semanal',
      icon: proposalForm.icon,
      coords,
    };
    setState((prev) => ({
      ...prev,
      missions: [newMission, ...prev.missions],
      places: [newPlace, ...prev.places],
      proposals: prev.proposals.map((p) =>
        p.id === proposalModal.id ? { ...p, addedToMap: true, coords } : p
      ),
    }));
    setProposalModal(null);
    setTab('mapa');
    setTimeout(() => mapInstanceRef.current?.setView(coords, 17), 150);
    showToast('Plan semanal añadido al mapa');
  };

  const rotateWeekProposals = () => {
    setState((prev) => ({
      ...prev,
      proposals: WEEKLY_PROPOSALS.map((p, idx) => ({
        ...p,
        id: `w_${Date.now()}_${idx}`,
        maialenAccepted: false,
        aritzAccepted: false,
        dismissed: false,
        addedToMap: false,
      })),
    }));
    showToast('Nuevos planes de la semana listos');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex flex-col items-center justify-center p-2 sm:p-4">
      <div className="relative w-full max-w-[430px] h-[840px] max-h-[94vh] rounded-[34px] bg-[#0D0E13] border border-white/15 shadow-2xl overflow-hidden flex flex-col">
        <header className="z-20 px-4 py-3 bg-[#111218]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/ma-logo.png"
              alt="Logo M&A"
              className="w-9 h-9 rounded-xl object-contain border border-[#FF2E93]/60 bg-[#09090B]"
            />
            <div>
              <div className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-1.5">
                LIFE MODE <span className="text-[#FF2E93]">M&amp;A</span>
              </div>
              <div className="text-[11px] text-zinc-400">
                {currentUser} · Nv. {state.level}
              </div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FF2E93]/15 text-[#FF5CA8] border border-[#FF2E93]/40">
            {state.xp} XP
          </span>
        </header>

        {completedBanner && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[1600] px-4 py-2 rounded-full bg-[#14151C]/95 border border-[#FF2E93] shadow-lg flex items-center gap-2 text-xs font-extrabold tracking-wide">
            <CheckCircle2 className="w-4 h-4 text-[#00F5D4]" />
            <span>MISSION COMPLETED +{completedBanner.xp} XP</span>
          </div>
        )}

        {toast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[1600] px-3.5 py-1.5 rounded-full bg-zinc-900/95 border border-white/15 text-xs text-zinc-100 shadow-lg">
            {toast}
          </div>
        )}

        <main className="relative flex-1 overflow-y-auto">
          {/* El mapa permanece montado en el DOM y solo se oculta con hidden para evitar pantalla negra */}
          <div className={`relative w-full h-full ${tab === 'mapa' ? 'block' : 'hidden'}`}>
            <div ref={mapContainerRef} className="w-full h-full" />

            {pickingProposal && (
              <div className="absolute left-3 right-16 top-3 z-[1500] rounded-2xl bg-[#111218]/95 border border-[#00F5D4] px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-black uppercase text-[#00F5D4]">
                    Ubicar plan en el mapa
                  </div>
                  <div className="text-xs text-white truncate">
                    Toca el sitio para «{pickingProposal.title}»
                  </div>
                </div>
                <button
                  onClick={() => {
                    const back = pickingProposal;
                    setPickingProposal(null);
                    setProposalModal(back);
                  }}
                  className="p-1 text-zinc-400 hover:text-white"
                  title="Cancelar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="absolute right-3 top-3 z-[1500] flex flex-col gap-2">
              <button
                onClick={() => mapInstanceRef.current?.zoomIn()}
                className="w-9 h-9 rounded-xl bg-[#111218]/90 border border-white/15 flex items-center justify-center hover:border-[#FF2E93] shadow-lg"
                title="Acercar"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                onClick={() => mapInstanceRef.current?.zoomOut()}
                className="w-9 h-9 rounded-xl bg-[#111218]/90 border border-white/15 flex items-center justify-center hover:border-[#FF2E93] shadow-lg"
                title="Alejar"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={() => mapInstanceRef.current?.setView(gpsCoords, 17)}
                className="w-9 h-9 rounded-xl bg-[#111218]/90 border border-white/15 flex items-center justify-center text-[#00F5D4] hover:border-[#00F5D4] shadow-lg"
                title="Centrar GPS"
              >
                <Navigation className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setPinMode((v) => !v);
                  showToast(!pinMode ? 'Toca el mapa para fijar un lugar' : 'Modo pin desactivado');
                }}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-lg ${
                  pinMode
                    ? 'bg-[#FF2E93] border-[#FF2E93] text-white'
                    : 'bg-[#111218]/90 border-white/15 text-[#FF5CA8]'
                }`}
                title="Colocar pin"
              >
                <MapPin className="w-4 h-4" />
              </button>
            </div>

            {selectedMission && (
              <div className="absolute left-3 right-3 bottom-3 z-[1500] rounded-2xl bg-[#14151C]/95 backdrop-blur-md border border-white/15 border-t-2 border-t-[#FF2E93] p-4 shadow-2xl">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF5CA8]">
                      Misión · {selectedMission.assignee} · +{selectedMission.xp} XP
                    </div>
                    <h3 className="text-base font-black uppercase text-white mt-0.5">
                      {selectedMission.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedMission(null)}
                    className="p-1 rounded-lg text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-zinc-300 mt-2">{selectedMission.note}</p>
                <button
                  onClick={() => completeMission(selectedMission.id)}
                  className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF5CA8] text-xs font-extrabold uppercase tracking-wider text-white shadow-lg"
                >
                  Completar misión
                </button>
              </div>
            )}

            {selectedPlace && (
              <div className="absolute left-3 right-3 bottom-3 z-[1500] rounded-2xl bg-[#14151C]/95 backdrop-blur-md border border-white/15 border-t-2 border-t-[#00F5D4] p-4 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <GtaIconBadge iconKey={selectedPlace.icon} size={42} />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#00F5D4]">
                        {selectedPlace.category || ICON_META[selectedPlace.icon]?.label || 'Lugar guardado'}
                      </div>
                      <h3 className="text-base font-black uppercase text-white mt-0.5">
                        {selectedPlace.name}
                      </h3>
                      <div className="text-[10px] text-zinc-400 mt-0.5">
                        {selectedPlace.coords[0].toFixed(4)}, {selectedPlace.coords[1].toFixed(4)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedPlace(null)}
                    className="p-1 rounded-lg text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => deletePlace(selectedPlace.id)}
                  className="mt-3 w-full py-2.5 rounded-xl bg-red-500/15 border border-red-500/40 text-red-400 hover:bg-red-500/25 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Eliminar lugar
                </button>
              </div>
            )}
          </div>

          {tab === 'misiones' && (
            <div className="p-4 space-y-3">
              <h2 className="text-sm font-black uppercase tracking-wider">
                Misiones activas ({activeMissions.length})
              </h2>
              {activeMissions.length === 0 ? (
                <div className="rounded-2xl bg-[#14151C] border border-white/10 p-6 text-center text-xs text-zinc-400">
                  No hay misiones pendientes. Crea una o acepta un plan semanal.
                </div>
              ) : (
                activeMissions.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl bg-[#14151C] border border-white/10 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[10px] font-bold uppercase text-[#FF5CA8]">
                        {m.assignee} · +{m.xp} XP
                      </div>
                      <div className="text-sm font-bold text-white">{m.title}</div>
                      <div className="text-xs text-zinc-400 mt-0.5">{m.note}</div>
                    </div>
                    <button
                      onClick={() => completeMission(m.id)}
                      className="shrink-0 px-3 py-2 rounded-xl bg-[#FF2E93] text-xs font-bold"
                    >
                      Hecho
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'crear' && (
            <form onSubmit={handleCreateSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#14151C] border border-white/10">
                <button
                  type="button"
                  onClick={() => setCreateType('mision')}
                  className={`py-2 rounded-lg text-xs font-bold ${
                    createType === 'mision' ? 'bg-[#FF2E93] text-white' : 'text-zinc-400'
                  }`}
                >
                  Misión (Chincheta)
                </button>
                <button
                  type="button"
                  onClick={() => setCreateType('lugar')}
                  className={`py-2 rounded-lg text-xs font-bold ${
                    createType === 'lugar' ? 'bg-[#00F5D4] text-zinc-950' : 'text-zinc-400'
                  }`}
                >
                  Lugar (Icono)
                </button>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-zinc-400">Nombre</label>
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder={createType === 'mision' ? 'Ej. Cena en Gros' : 'Ej. Monte Urgull'}
                  className="mt-1 w-full rounded-xl bg-[#14151C] border border-white/10 px-3 py-2.5 text-sm outline-none focus:border-[#FF2E93]"
                />
              </div>

              {createType === 'mision' ? (
                <>
                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400">Nota</label>
                    <textarea
                      value={formNote}
                      onChange={(e) => setFormNote(e.target.value)}
                      rows={2}
                      placeholder="Detalles de la misión..."
                      className="mt-1 w-full rounded-xl bg-[#14151C] border border-white/10 px-3 py-2 text-sm outline-none focus:border-[#FF2E93]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase text-zinc-400">Asignada a</label>
                      <select
                        value={formAssignee}
                        onChange={(e) => setFormAssignee(e.target.value)}
                        className="mt-1 w-full rounded-xl bg-[#14151C] border border-white/10 px-3 py-2.5 text-sm"
                      >
                        <option>Ambos</option>
                        <option>Maialen</option>
                        <option>Aritz</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold uppercase text-zinc-400">XP</label>
                      <input
                        type="number"
                        value={formXp}
                        onChange={(e) => setFormXp(e.target.value)}
                        className="mt-1 w-full rounded-xl bg-[#14151C] border border-white/10 px-3 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400">Categoría</label>
                    <input
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="mt-1 w-full rounded-xl bg-[#14151C] border border-white/10 px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400">
                      Icono ({ICON_META[formIcon]?.label})
                    </label>
                    <div className="mt-2 grid grid-cols-5 gap-2 max-h-64 overflow-y-auto pr-1">
                      {ICON_KEYS.map((k) => {
                        const selected = formIcon === k;
                        return (
                          <button
                            type="button"
                            key={k}
                            onClick={() => {
                              setFormIcon(k);
                              setFormCategory(ICON_META[k]?.label || formCategory);
                            }}
                            className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition ${
                              selected
                                ? 'bg-white/10 border-[#FF2E93] ring-2 ring-[#FF2E93]/40'
                                : 'bg-[#14151C] border-white/10 hover:border-white/25'
                            }`}
                          >
                            <GtaIconBadge iconKey={k} size={38} />
                            <span className="text-[9px] text-zinc-300 leading-tight text-center truncate w-full">
                              {ICON_META[k]?.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="text-[11px] text-zinc-400 flex items-center justify-between">
                <span>
                  Coords: {pendingCoords[0].toFixed(4)}, {pendingCoords[1].toFixed(4)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTab('mapa');
                    setPinMode(true);
                  }}
                  className="text-[#00F5D4] underline"
                >
                  Elegir en mapa
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF5CA8] text-xs font-black uppercase tracking-wider"
              >
                Guardar en el mapa
              </button>
            </form>
          )}

          {tab === 'actividades' && (
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-wider">Planes de la semana</h2>
                  <p className="text-[11px] text-zinc-400">Marca Maialen, Aritz o Ambos para ubicarlo en el mapa.</p>
                </div>
                <button
                  onClick={rotateWeekProposals}
                  className="px-2.5 py-1.5 rounded-xl bg-[#14151C] border border-white/15 text-[11px] font-bold flex items-center gap-1 hover:border-[#00F5D4]"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#00F5D4]" />
                  Nueva semana
                </button>
              </div>

              <div className="space-y-3">
                {state.proposals
                  .filter((p) => !p.dismissed)
                  .map((p) => {
                    const bothAccepted = p.maialenAccepted && p.aritzAccepted;
                    return (
                      <div
                        key={p.id}
                        className={`rounded-2xl bg-[#14151C] p-3.5 border ${
                          bothAccepted
                            ? 'border-[#FF2E93] shadow-[0_0_20px_rgba(255,46,147,0.2)]'
                            : 'border-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[10px] font-bold uppercase text-[#00F5D4]">
                              Propuesta semanal · +{p.xp} XP
                            </div>
                            <div className="text-sm font-bold text-white">{p.title}</div>
                            <div className="text-xs text-zinc-400 mt-0.5">{p.summary}</div>
                          </div>
                          <button
                            onClick={() =>
                              setState((prev) => ({
                                ...prev,
                                proposals: prev.proposals.map((item) =>
                                  item.id === p.id ? { ...item, dismissed: true } : item
                                ),
                              }))
                            }
                            className="text-zinc-500 hover:text-zinc-200"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-1.5">
                          <button
                            onClick={() => toggleProposalAccept(p.id, 'maialen')}
                            className={`py-1.5 rounded-xl text-[11px] font-bold border ${
                              p.maialenAccepted
                                ? 'bg-[#FF2E93] border-[#FF2E93] text-white'
                                : 'bg-white/5 border-white/10 text-zinc-300'
                            }`}
                          >
                            Maialen {p.maialenAccepted ? '✓' : ''}
                          </button>
                          <button
                            onClick={() => toggleProposalAccept(p.id, 'aritz')}
                            className={`py-1.5 rounded-xl text-[11px] font-bold border ${
                              p.aritzAccepted
                                ? 'bg-[#00F5D4] border-[#00F5D4] text-zinc-950'
                                : 'bg-white/5 border-white/10 text-zinc-300'
                            }`}
                          >
                            Aritz {p.aritzAccepted ? '✓' : ''}
                          </button>
                          <button
                            onClick={() => toggleProposalAccept(p.id, 'ambos')}
                            className={`py-1.5 rounded-xl text-[11px] font-bold border ${
                              bothAccepted
                                ? 'bg-gradient-to-r from-[#FF2E93] to-[#00F5D4] border-transparent text-zinc-950'
                                : 'bg-white/5 border-white/10 text-zinc-300'
                            }`}
                          >
                            Ambos {bothAccepted ? '✓' : ''}
                          </button>
                        </div>

                        {bothAccepted && !p.addedToMap && (
                          <button
                            onClick={() => openProposalModal(p)}
                            className="mt-2.5 w-full py-2 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#00F5D4] text-zinc-950 text-xs font-black uppercase tracking-wider"
                          >
                            Ubicar y añadir al mapa
                          </button>
                        )}
                        {p.addedToMap && (
                          <div className="mt-2 text-[11px] font-bold text-[#00F5D4]">
                            ✓ Añadido al mapa de Donostia
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>

              <div className="pt-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">
                  Historial reciente
                </h3>
                <div className="space-y-2">
                  {state.activity.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-xl bg-[#14151C] border border-white/10 px-3 py-2 flex items-center justify-between text-xs"
                    >
                      <span className="text-zinc-200">{a.text}</span>
                      <span className="text-[#FF5CA8] font-bold">+{a.xp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'perfil' && (
            <div className="p-4 space-y-4">
              <div className="rounded-2xl bg-[#14151C] border border-white/10 p-3 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  ¿Quién eres?
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {['Maialen', 'Aritz'].map((person) => {
                    const active = currentUser === person;
                    const activeStyle =
                      person === 'Maialen'
                        ? 'bg-[#FF2E93] border-[#FF2E93] text-white'
                        : 'bg-[#00F5D4] border-[#00F5D4] text-zinc-950';
                    return (
                      <button
                        key={person}
                        onClick={() =>
                          setState((prev) => ({ ...prev, currentUser: person }))
                        }
                        className={`py-2 rounded-xl text-xs font-black border transition ${
                          active
                            ? activeStyle
                            : 'bg-white/5 border-white/10 text-zinc-300'
                        }`}
                      >
                        {person}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl bg-[#14151C] border border-white/10 p-4 flex items-center gap-3.5">
                <img
                  src="/ma-logo.png"
                  alt="M&A"
                  className="w-16 h-16 rounded-2xl object-contain bg-[#09090B] border border-[#FF2E93]/50"
                />
                <div>
                  <div className="text-base font-black flex items-center gap-1.5">
                    {currentUser}{' '}
                    <Heart className="w-4 h-4 text-[#FF2E93] fill-[#FF2E93]" />
                  </div>
                  <div className="text-xs text-zinc-400">
                    Perfil personal · Nivel {state.level} · {state.xp} XP · Racha {state.streak} días
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#14151C] border border-white/10 p-3.5">
                  <div className="text-[11px] text-zinc-400">Mis misiones</div>
                  <div className="text-2xl font-black text-[#FF5CA8] mt-1">{myMissions.length}</div>
                </div>
                <div className="rounded-2xl bg-[#14151C] border border-white/10 p-3.5">
                  <div className="text-[11px] text-zinc-400">Mis planes aceptados</div>
                  <div className="text-2xl font-black text-[#00F5D4] mt-1">{myAcceptedPlans.length}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  Misiones de {currentUser}
                </h3>
                {myMissions.length === 0 ? (
                  <div className="rounded-xl bg-[#14151C] border border-white/10 p-3 text-xs text-zinc-400">
                    No tienes misiones activas asignadas.
                  </div>
                ) : (
                  myMissions.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl bg-[#14151C] border border-white/10 p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-[10px] font-bold uppercase text-[#FF5CA8]">
                          {m.assignee} · +{m.xp} XP
                        </div>
                        <div className="text-xs font-bold text-white">{m.title}</div>
                      </div>
                      <button
                        onClick={() => completeMission(m.id)}
                        className="shrink-0 px-2.5 py-1.5 rounded-lg bg-[#FF2E93] text-[11px] font-bold"
                      >
                        Hecho
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  Planes aceptados por {currentUser}
                </h3>
                {myAcceptedPlans.length === 0 ? (
                  <div className="rounded-xl bg-[#14151C] border border-white/10 p-3 text-xs text-zinc-400">
                    Todavía no has aceptado ningún plan esta semana.
                  </div>
                ) : (
                  myAcceptedPlans.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl bg-[#14151C] border border-white/10 p-3 flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-white">{p.title}</span>
                      <span className="text-[#00F5D4] font-bold">+{p.xp} XP</span>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  Historial de {currentUser}
                </h3>
                {myActivity.length === 0 ? (
                  <div className="rounded-xl bg-[#14151C] border border-white/10 p-3 text-xs text-zinc-400">
                    Sin actividad reciente registrada.
                  </div>
                ) : (
                  myActivity.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-xl bg-[#14151C] border border-white/10 px-3 py-2 flex items-center justify-between text-xs"
                    >
                      <span className="text-zinc-200">{a.text}</span>
                      <span className="text-[#FF5CA8] font-bold">+{a.xp}</span>
                    </div>
                  ))
                )}
              </div>

              <button
                onClick={() => {
                  localStorage.removeItem(STORAGE_KEY);
                  setState(INITIAL_STATE);
                  showToast('Datos restablecidos');
                }}
                className="w-full py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-zinc-300 hover:border-[#FF2E93]"
              >
                Restablecer datos locales
              </button>
            </div>
          )}
        </main>

        <nav className="z-20 grid grid-cols-5 bg-[#111218]/95 backdrop-blur-md border-t border-white/10 py-2">
          {[
            { id: 'mapa', label: 'Mapa', Icon: MapIcon },
            { id: 'misiones', label: 'Misiones', Icon: Target },
            { id: 'crear', label: 'Crear', Icon: PlusCircle },
            { id: 'actividades', label: 'Planes', Icon: Sparkles },
            { id: 'perfil', label: 'Perfil', Icon: User },
          ].map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  active ? 'text-[#FF2E93]' : 'text-zinc-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {proposalModal && (
          <div className="absolute inset-0 z-[1700] bg-black/75 backdrop-blur-sm flex items-end">
            <form
              onSubmit={saveProposalToMap}
              className="w-full rounded-t-3xl bg-[#14151C] border-t-2 border-[#FF2E93] p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-black">
                  <Calendar className="w-4 h-4 text-[#00F5D4]" />
                  <span>{proposalModal.title}</span>
                </div>
                <button type="button" onClick={() => setProposalModal(null)}>
                  <X className="w-4 h-4 text-zinc-400" />
                </button>
              </div>
              <input
                value={proposalForm.place}
                onChange={(e) => setProposalForm((f) => ({ ...f, place: e.target.value }))}
                placeholder="Nombre del sitio"
                className="w-full rounded-xl bg-[#0D0E13] border border-white/10 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={proposalForm.day}
                  onChange={(e) => setProposalForm((f) => ({ ...f, day: e.target.value }))}
                  placeholder="Día"
                  className="rounded-xl bg-[#0D0E13] border border-white/10 px-3 py-2 text-sm"
                />
                <input
                  type="date"
                  value={proposalForm.date}
                  onChange={(e) => setProposalForm((f) => ({ ...f, date: e.target.value }))}
                  className="rounded-xl bg-[#0D0E13] border border-white/10 px-3 py-2 text-sm"
                />
              </div>
              <select
                value={proposalForm.owner}
                onChange={(e) => setProposalForm((f) => ({ ...f, owner: e.target.value }))}
                className="w-full rounded-xl bg-[#0D0E13] border border-white/10 px-3 py-2 text-sm"
              >
                <option>Ambos</option>
                <option>Maialen</option>
                <option>Aritz</option>
              </select>

              <div className="flex items-center justify-between rounded-xl bg-[#0D0E13] border border-white/10 px-3 py-2 text-[11px]">
                <span className="text-zinc-400">
                  Coords:{' '}
                  <strong className="text-zinc-200">
                    {(proposalForm.coords || DONOSTIA_CENTER)[0].toFixed(4)},{' '}
                    {(proposalForm.coords || DONOSTIA_CENTER)[1].toFixed(4)}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={startPickProposalLocation}
                  className="flex items-center gap-1 font-bold text-[#00F5D4] hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Elegir en el mapa
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#FF2E93] text-xs font-black uppercase tracking-wider"
              >
                Añadir al mapa
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
