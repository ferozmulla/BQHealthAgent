import React from 'react';

export function CudsHealthDashboard() {
  return (
    <div className="flex flex-col gap-8">
      <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant">
        <h2 className="text-lg font-bold text-on-surface mb-2">CUDs Commit Recommendations</h2>
        <p className="text-on-surface-variant">Analyzing reservation spend levels and tracking spend-eligible SKUs...</p>
      </div>
    </div>
  );
}
