'use client';
import { Region } from '@/lib/data';
import { useState } from 'react';

interface MapViewProps {
  regions: Region[];
}

const latMin = 20, latMax = 40, lngMin = 40, lngMax = 60;
const width = 600, height = 400;

function project(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - lngMin) / (lngMax - lngMin)) * width;
  const y = ((latMax - lat) / (latMax - latMin)) * height;
  return { x, y };
}

const statusColors: Record<string, string> = {
  active: '#ef4444',
  ceasefire: '#22c55e',
  under_attack: '#f59e0b',
  diplomatic: '#3b82f6',
};

export default function MapView({ regions }: MapViewProps) {
  const [hovered, setHovered] = useState<Region | null>(null);
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative">
      <h3 className="text-lg font-semibold text-white mb-3">Regional Map</h3>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" style={{ maxHeight: '400px' }}>
        <rect width={width} height={height} fill="#1e293b" rx="8" />
        {/* Simple grid lines */}
        {[25,30,35].map(lat => (
          <line key={`lat${lat}`} x1={0} y1={project(lat, lngMin).y} x2={width} y2={project(lat, lngMin).y} stroke="#334155" strokeWidth="0.5" />
        ))}
        {[45,50,55].map(lng => (
          <line key={`lng${lng}`} x1={project(latMin, lng).x} y1={0} x2={project(latMin, lng).x} y2={height} stroke="#334155" strokeWidth="0.5" />
        ))}
        {regions.map(reg => {
          const { x, y } = project(reg.lat, reg.lng);
          const color = statusColors[reg.status] || '#64748b';
          return (
            <g key={reg.id} onMouseEnter={() => setHovered(reg)} onMouseLeave={() => setHovered(null)}>
              <circle cx={x} cy={y} r={12} fill={color} opacity="0.8" stroke="#fff" strokeWidth="2" className="cursor-pointer" />
              <text x={x} y={y - 16} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">{reg.name}</text>
            </g>
          );
        })}
      </svg>
      {hovered && (
        <div className="absolute top-4 right-4 bg-slate-900 border border-slate-600 rounded p-3 text-sm text-white shadow-lg">
          <p className="font-bold">{hovered.name}</p>
          <p>Status: {hovered.status}</p>
          {hovered.casualties !== undefined && <p>Casualties: {hovered.casualties}</p>}
        </div>
      )}
    </div>
  );
}
