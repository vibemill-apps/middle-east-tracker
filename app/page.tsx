'use client';
import { metrics, incidents, timeline, regions } from '@/lib/data';
import StatCard from '@/lib/components/StatCard';
import IncidentTable from '@/lib/components/IncidentTable';
import MapView from '@/lib/components/MapView';
import { formatDate } from '@/lib/utils';
import { useState } from 'react';

export default function DashboardPage() {
  const [view, setView] = useState<'overview' | 'timeline'>('overview');
  return (
    <main className="min-h-screen bg-slate-900 text-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Conflict Tracker</h1>
          <p className="text-sm text-slate-400">U.S. & Iran · Israel & Hezbollah · Updated {formatDate('2026-06-28')}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          <span className="text-xs text-slate-300">Live</span>
        </div>
      </header>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {metrics.map((m, i) => <StatCard key={i} metric={m} />)}
      </div>

      {/* Secondary Sections: Map and Table/Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <MapView regions={regions} />
        <div>
          {/* Tab toggle */}
          <div className="flex gap-2 mb-3">
            <button onClick={() => setView('overview')} className={`px-3 py-1 rounded text-sm ${view==='overview'?'bg-slate-700 text-white':'bg-slate-800 text-slate-400 hover:text-white'}`}>Incidents</button>
            <button onClick={() => setView('timeline')} className={`px-3 py-1 rounded text-sm ${view==='timeline'?'bg-slate-700 text-white':'bg-slate-800 text-slate-400 hover:text-white'}`}>Timeline</button>
          </div>
          {view === 'overview' ? <IncidentTable incidents={incidents} /> : (
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3">Timeline</h3>
              <ul className="space-y-3">
                {timeline.map((ev, i) => (
                  <li key={i} className="border-l-2 border-slate-600 pl-3">
                    <p className="text-xs text-slate-400">{formatDate(ev.date)}</p>
                    <p className="text-sm font-medium text-white">{ev.title}</p>
                    <p className="text-xs text-slate-300">{ev.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Additional section: Regional Breakdown */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-white mb-3">Regional Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {regions.map(reg => (
            <div key={reg.id} className="flex items-center gap-2 bg-slate-700 rounded p-2">
              <span className={`w-3 h-3 rounded-full ${reg.status==='active'?'bg-red-500':reg.status==='under_attack'?'bg-amber-500':'bg-green-500'}`}></span>
              <div>
                <p className="text-sm font-medium">{reg.name}</p>
                <p className="text-xs text-slate-400">{reg.status.replace('_',' ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
