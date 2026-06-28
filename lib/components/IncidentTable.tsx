'use client';
import { useState } from 'react';
import { Incident } from '@/lib/data';
import { formatDate } from '@/lib/utils';

type SortKey = 'date' | 'location' | 'type' | 'casualties';
type SortDir = 'asc' | 'desc';

export default function IncidentTable({ incidents }: { incidents: Incident[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [filterType, setFilterType] = useState<string>('all');

  const filtered = filterType === 'all' ? incidents : incidents.filter(i => i.type === filterType);
  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0;
    if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
    else if (sortKey === 'location') cmp = a.location.localeCompare(b.location);
    else if (sortKey === 'type') cmp = a.type.localeCompare(b.type);
    else if (sortKey === 'casualties') cmp = (a.casualties ?? 0) - (b.casualties ?? 0);
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-white">Incidents</h3>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="bg-slate-700 text-white text-sm rounded px-2 py-1 border border-slate-600">
          <option value="all">All types</option>
          <option value="airstrike">Airstrike</option>
          <option value="drone">Drone</option>
          <option value="missile">Missile</option>
          <option value="ground">Ground</option>
          <option value="naval">Naval</option>
        </select>
      </div>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="text-slate-400 border-b border-slate-700">
            <th className="py-2 cursor-pointer" onClick={() => toggleSort('date')}>Date {sortKey==='date'?(sortDir==='asc'?'↑':'↓'):''}</th>
            <th className="py-2 cursor-pointer" onClick={() => toggleSort('location')}>Location {sortKey==='location'?(sortDir==='asc'?'↑':'↓'):''}</th>
            <th className="py-2 cursor-pointer" onClick={() => toggleSort('type')}>Type {sortKey==='type'?(sortDir==='asc'?'↑':'↓'):''}</th>
            <th className="py-2">Description</th>
            <th className="py-2 cursor-pointer" onClick={() => toggleSort('casualties')}>Casualties {sortKey==='casualties'?(sortDir==='asc'?'↑':'↓'):''}</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(inc => (
            <tr key={inc.id} className="border-b border-slate-700 hover:bg-slate-750">
              <td className="py-2 text-slate-300">{formatDate(inc.date)}</td>
              <td className="py-2 text-white">{inc.location}</td>
              <td className="py-2"><span className="px-2 py-0.5 rounded text-xs font-medium bg-slate-700 text-slate-200">{inc.type}</span></td>
              <td className="py-2 text-slate-300">{inc.description}</td>
              <td className="py-2 text-white">{inc.casualties ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
