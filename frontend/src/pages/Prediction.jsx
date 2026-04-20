import React, { useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';
import axios from 'axios';
import { MapContainer, TileLayer } from 'react-leaflet';
import HeatmapLayer from '../components/map/HeatmapLayer';
import 'leaflet/dist/leaflet.css';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';

const mockHeatmapData = [
  [38.9072, -77.0369, 85],
  [38.8977, -77.0365, 95],
  [38.9102, -77.0450, 45],
  [38.8893, -77.0502, 30],
  [38.9000, -77.0100, 75],
  [40.7128, -74.0060, 95],
  [40.7200, -74.0100, 80],
  [40.7500, -73.9800, 60],
  [40.6500, -73.9500, 40]
];

const Prediction = () => {
  const [formData, setFormData] = useState({ price_growth: '', demand: '', infra_score: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      
      const res = await axios.post('/api/predict', {
        price_growth: parseFloat(formData.price_growth) || 0,
        demand: parseFloat(formData.demand) || 0,
        infra_score: parseFloat(formData.infra_score) || 0
      });
      setResult(res.data.growth_score);
    } catch (error) {
      console.error("Inference Error", error);
      setError("Failed to reach ML service. Please verify it is running actively.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <div className="border-b border-gray-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">Predictive Model</h1>
        <p className="mt-1.5 text-sm text-gray-500">Run weighted linear inference on real estate factors to predict growth sprawl.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form & Result */}
        <div className="lg:col-span-5 space-y-6 flex flex-col h-full">
          <Card className="p-6 flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-50 p-2.5 rounded-lg border border-indigo-100">
                <Activity className="text-indigo-600 w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900">Calculated Inference</h3>
                <p className="text-gray-500 text-xs mt-0.5">Input local metrics (0-100 scales).</p>
              </div>
            </div>
              
            <form className="space-y-5 flex-1 flex flex-col">
               <div className="space-y-4">
                 <div>
                   <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Price Growth</label>
                   <input 
                     type="number" 
                     value={formData.price_growth} 
                     onChange={e => setFormData({...formData, price_growth: e.target.value})} 
                     placeholder="e.g. 75" 
                     className="w-full rounded-lg border-gray-300 border bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" 
                   />
                 </div>
                 <div>
                   <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Demand Base</label>
                   <input 
                     type="number" 
                     value={formData.demand} 
                     onChange={e => setFormData({...formData, demand: e.target.value})} 
                     placeholder="e.g. 80" 
                     className="w-full rounded-lg border-gray-300 border bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" 
                   />
                 </div>
                 <div>
                   <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Infra Score</label>
                   <input 
                     type="number" 
                     value={formData.infra_score} 
                     onChange={e => setFormData({...formData, infra_score: e.target.value})} 
                     placeholder="e.g. 60" 
                     className="w-full rounded-lg border-gray-300 border bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors" 
                   />
                 </div>
               </div>
               
               <div className="pt-6 mt-auto">
                 <Button onClick={handlePredict} disabled={loading} className="w-full py-2.5">
                   {loading ? 'Processing Model...' : 'Predict Growth Target'}
                 </Button>
               </div>
               {error && (
                 <div className="mt-4"><Alert message={error} type="error" /></div>
               )}
            </form>
          </Card>

          {/* Results section */}
          {result !== null && (
            <Card className="p-5 border-l-4 border-l-indigo-500 bg-gradient-to-r from-indigo-50 to-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  <h4 className="font-semibold text-gray-900 text-sm">Target Prediction</h4>
                </div>
                <span className="font-bold text-3xl tracking-tight text-gray-900">{result}<span className="text-base font-medium text-gray-500 ml-0.5">%</span></span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mb-3 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    result > 75 ? 'bg-rose-500' : result > 40 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} 
                  style={{ width: `${result}%` }}
                />
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Assessment:</span>
                <span className="font-semibold text-gray-800 bg-white px-2 py-1 rounded shadow-sm border border-gray-100">
                  {result > 75 ? 'High Sprawl Risk' : result > 40 ? 'Moderate Growth' : 'Low Activity'}
                </span>
              </div>
            </Card>
          )}
        </div>

        {/* Right Column: Visualization Map */}
        <div className="lg:col-span-7 h-[600px] lg:h-auto">
          <Card className="h-full p-2 bg-white flex flex-col relative isolate">
            <div className="flex-1 w-full rounded-lg overflow-hidden border border-gray-100">
              <MapContainer 
                center={[38.9072, -77.0369]} 
                zoom={6} 
                style={{ height: '100%', width: '100%', zIndex: 0 }}
              >
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; CARTO'
                />
                <HeatmapLayer points={mockHeatmapData} />
              </MapContainer>
              
              <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur shadow-lg border border-gray-200 p-4 rounded-xl text-xs z-[1000] w-48 pointer-events-none">
                <p className="font-semibold text-gray-800 uppercase tracking-wide mb-3">Growth Intensity</p>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded shadow-sm bg-rose-500 border border-rose-600/20"></div> <span className="font-medium text-gray-600">High (80-100)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded shadow-sm bg-amber-400 border border-amber-500/20"></div> <span className="font-medium text-gray-600">Moderate (60-80)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded shadow-sm bg-emerald-400 border border-emerald-500/20"></div> <span className="font-medium text-gray-600">Low (0-60)</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};

export default Prediction;
