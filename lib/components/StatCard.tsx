'use client';
import { Metric } from '@/lib/data';

export default function StatCard({ metric }: { metric: Metric }) {
  const trendIcon = metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→';
  const colorClass = metric.color === 'red' ? 'text-red-400' : metric.color === 'amber' ? 'text-amber-400' : 'text-slate-300';
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 flex flex-col gap-1 hover:bg-slate-750 transition cursor-default">
      <span className="text-xs text-slate-400 uppercase tracking-wider">{metric.label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">{metric.value}</span>
        {metric.trend && <span className={`text-sm ${colorClass}`}>{trendIcon}</span>}
      </div>
    </div>
  );
}
