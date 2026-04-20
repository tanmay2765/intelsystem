import React, { useState, useEffect, useMemo } from 'react';
import { Database, Layers, Filter } from 'lucide-react';
import MapViewer from '../components/map/MapViewer';
import axios from 'axios';
import StatCard from '../components/ui/StatCard';
import Alert from '../components/ui/Alert';
import Card from '../components/ui/Card';

const Dashboard = () => {
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    OSINT: true,
    HUMINT: true,
    IMINT: true
  });

  useEffect(() => {
    const fetchMarkers = async () => {
      try {
        setError(null);
        const response = await axios.get('/api/get-markers');
        if (response.data && response.data.success) {
          setMarkers(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching markers:', error);
        setError("Failed to fetch intelligence data. Please ensure the backend is active.");
      } finally {
        setLoading(false);
      }
    };
    fetchMarkers();
  }, []);

  const toggleFilter = (type) => {
    setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const filteredMarkers = useMemo(() => {
    return markers.filter(m => filters[m.type] !== false);
  }, [markers, filters]);

  const activeSourcesCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="mt-1.5 text-sm text-gray-500">Visualize and analyze geographical points across all primary sources.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white px-1.5 py-1.5 rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
          <div className="pl-2 pr-1 text-gray-400">
            <Filter className="w-4 h-4" />
          </div>
          {Object.entries(filters).map(([type, isActive]) => (
            <button 
              key={type}
              onClick={() => toggleFilter(type)}
              className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                isActive 
                  ? type === 'OSINT' ? 'bg-blue-100 text-blue-700 shadow-sm' : type === 'HUMINT' ? 'bg-red-100 text-red-700 shadow-sm' : 'bg-emerald-100 text-emerald-700 shadow-sm'
                  : 'bg-transparent text-gray-500 hover:bg-gray-100'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      
      {/* Messages */}
      {error && <Alert message={error} type="error" />}
      {loading && !error && <Alert message="Synchronizing with live intelligence layers..." type="info" />}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard 
          title="Total Markers" 
          value={markers.length} 
          icon={Database} 
          colorClass="text-blue-600 bg-blue-100" 
        />
        <StatCard 
          title="Visible Markers" 
          value={filteredMarkers.length} 
          icon={Layers} 
          colorClass="text-emerald-600 bg-emerald-100" 
        />
        <StatCard 
          title="Active Sources" 
          value={`${activeSourcesCount} / 3`} 
          icon={Filter} 
          colorClass="text-purple-600 bg-purple-100" 
        />
      </div>

      {/* Map Content */}
      <Card className="h-[550px] w-full flex flex-col p-2 bg-white">
        <div className="flex-1 w-full rounded-lg overflow-hidden border border-gray-100 isolate relative">
          {!error && <MapViewer markers={filteredMarkers} loading={loading} />}
        </div>
      </Card>

    </div>
  );
};

export default Dashboard;
