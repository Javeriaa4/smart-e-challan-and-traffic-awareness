
import React, { useState } from 'react';
import { TRAFFIC_RULES } from '../constants';
import { TrafficRule } from '../types';

interface TrafficRulesProps {
  onBack: () => void;
}

const TrafficRulesScreen: React.FC<TrafficRulesProps> = ({ onBack }) => {
  const [selectedRule, setSelectedRule] = useState<TrafficRule | null>(null);

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="bg-emerald-900 p-6 flex items-center">
        <button onClick={onBack} className="text-white text-2xl mr-4">←</button>
        <h1 className="text-white text-xl font-bold">Traffic Rules</h1>
      </div>

      <div className="p-6 space-y-4 overflow-y-auto">
        {TRAFFIC_RULES.map((rule) => (
          <button
            key={rule.id}
            onClick={() => setSelectedRule(rule)}
            className="w-full bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center text-left hover:border-emerald-200 active:bg-gray-50 transition-colors"
          >
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-2xl mr-4">
              {rule.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">{rule.title}</h4>
              <p className="text-gray-400 text-xs truncate max-w-[200px]">{rule.description}</p>
            </div>
            <div className="text-emerald-500 font-bold">→</div>
          </button>
        ))}
      </div>

      {/* Modal / Detail View */}
      {selectedRule && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelectedRule(null)}></div>
          <div className="w-full max-w-[450px] bg-white rounded-t-3xl p-8 z-10 animate-in slide-in-from-bottom duration-300">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
            
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center text-4xl mr-4">
                {selectedRule.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{selectedRule.title}</h2>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <h4 className="text-gray-400 uppercase text-xs font-bold tracking-wider mb-1">Regulation</h4>
                <p className="text-gray-600 leading-relaxed">{selectedRule.description}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                <h4 className="text-red-500 uppercase text-xs font-bold tracking-wider mb-1">Standard Penalty</h4>
                <p className="text-red-700 font-bold">{selectedRule.penalty}</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedRule(null)}
              className="w-full bg-emerald-900 text-white font-bold py-4 rounded-2xl shadow-lg"
            >
              GOT IT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrafficRulesScreen;
