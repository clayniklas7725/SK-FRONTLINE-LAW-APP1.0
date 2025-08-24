import React, { useState } from 'react';
import actsData from './data/actsData';

export default function App() {
  const [selectedAct, setSelectedAct] = useState(null);

  return (
    <div className="p-4 font-sans">
      <h1 className="text-xl font-bold mb-4">Saskatchewan Frontline Law</h1>
      <ul>
        {actsData.map((act, i) => (
          <li key={i} className="mb-2">
            <button 
              onClick={() => setSelectedAct(act)} 
              className="px-3 py-2 rounded bg-blue-600 text-white w-full text-left">
              {act.name}
            </button>
          </li>
        ))}
      </ul>
      {selectedAct && (
        <div className="mt-4 p-3 border rounded">
          <h2 className="font-semibold">{selectedAct.name}</h2>
          <ul className="list-disc pl-5 mt-2">
            {selectedAct.offences.map((o, i) => (
              <li key={i}>
                <strong>{o.section}:</strong> {o.description} – {o.penalty}
                <br />
                <em>Procedure: {o.procedure}</em>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}