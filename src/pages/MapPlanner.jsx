import React, { useState } from 'react';
import { Search, Layers, Square, Circle, Hexagon as Polygon, Save, Download, RotateCcw } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';

const MapPlanner = () => {
  const [activeLayer, setActiveLayer] = useState('satellite');
  const [drawingMode, setDrawingMode] = useState('none'); // 'none', 'polygon', 'circle', 'rectangle'
  const [searchQuery, setSearchQuery] = useState('');

  const layers = [
    { id: 'satellite', name: 'Satellite', description: 'High-resolution satellite imagery' },
    { id: 'ndvi', name: 'NDVI', description: 'Normalized Difference Vegetation Index' },
    { id: 'moisture', name: 'Soil Moisture', description: 'Soil moisture levels' },
    { id: 'elevation', name: 'Elevation', description: 'Terrain elevation data' }
  ];

  const drawnFields = [
    { id: 1, name: 'Field A-1', area: '25.3 ha', ndvi: 0.78, moisture: '68%' },
    { id: 2, name: 'Field B-2', area: '18.7 ha', ndvi: 0.72, moisture: '71%' },
    { id: 3, name: 'Field C-3', area: '31.2 ha', ndvi: 0.65, moisture: '58%' }
  ];

  const analysisResults = {
    avgNDVI: 0.72,
    avgSAVI: 0.52,
    avgNDWI: 0.31,
    totalArea: '75.2 ha',
    healthyFields: 2,
    attentionNeeded: 1
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Map & Field Planner</h1>
          <p className="text-gray-600">
            Explore your fields, draw boundaries, and analyze agricultural data with precision mapping tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Control Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Location</h3>
              <Input
                placeholder="Enter address or coordinates"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={Search}
              />
              <Button className="w-full mt-3" size="sm">
                Search
              </Button>
            </Card>

            {/* Drawing Tools */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Drawing Tools</h3>
              <div className="space-y-2">
                <Button
                  variant={drawingMode === 'polygon' ? 'primary' : 'outline'}
                  className="w-full justify-start"
                  size="sm"
                  icon={Polygon}
                  onClick={() => setDrawingMode(drawingMode === 'polygon' ? 'none' : 'polygon')}
                >
                  Draw Polygon
                </Button>
                <Button
                  variant={drawingMode === 'rectangle' ? 'primary' : 'outline'}
                  className="w-full justify-start"
                  size="sm"
                  icon={Square}
                  onClick={() => setDrawingMode(drawingMode === 'rectangle' ? 'none' : 'rectangle')}
                >
                  Draw Rectangle
                </Button>
                <Button
                  variant={drawingMode === 'circle' ? 'primary' : 'outline'}
                  className="w-full justify-start"
                  size="sm"
                  icon={Circle}
                  onClick={() => setDrawingMode(drawingMode === 'circle' ? 'none' : 'circle')}
                >
                  Draw Circle
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                  icon={RotateCcw}
                >
                  Clear All
                </Button>
              </div>
            </Card>

            {/* Map Layers */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Layers</h3>
              <div className="space-y-3">
                {layers.map((layer) => (
                  <div key={layer.id} className="flex items-center space-x-3">
                    <input
                      type="radio"
                      id={layer.id}
                      name="layer"
                      checked={activeLayer === layer.id}
                      onChange={() => setActiveLayer(layer.id)}
                      className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                    />
                    <label htmlFor={layer.id} className="flex-1 cursor-pointer">
                      <div className="font-medium text-gray-900">{layer.name}</div>
                      <div className="text-sm text-gray-600">{layer.description}</div>
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            {/* Actions */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-2">
                <Button className="w-full justify-start" size="sm" icon={Save}>
                  Save Fields
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm" icon={Download}>
                  Export Data
                </Button>
              </div>
            </Card>
          </div>

          {/* Map Container */}
          <div className="lg:col-span-3">
            <Card className="h-96 lg:h-[600px]">
              <div className="relative h-full bg-gradient-to-br from-green-100 to-emerald-200 rounded-lg overflow-hidden">
                {/* Placeholder Map */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
                    alt="Agricultural fields from above"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-emerald-900/20"></div>
                </div>

                {/* Map Controls */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2">
                  <Button variant="outline" size="sm" icon={Layers} className="mb-2">
                    Layers
                  </Button>
                </div>

                {/* Drawing Indicator */}
                {drawingMode !== 'none' && (
                  <div className="absolute bottom-4 left-4 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg">
                    <p className="text-sm font-medium">
                      Drawing Mode: {drawingMode.charAt(0).toUpperCase() + drawingMode.slice(1)}
                    </p>
                    <p className="text-xs">Click on the map to start drawing</p>
                  </div>
                )}

                {/* Mock Field Boundaries */}
                <div className="absolute top-1/4 left-1/4 w-32 h-20 border-4 border-emerald-500 bg-emerald-200/30 rounded-lg">
                  <div className="absolute -top-6 left-0 bg-emerald-600 text-white px-2 py-1 text-xs rounded">
                    Field A-1
                  </div>
                </div>

                <div className="absolute top-1/2 right-1/3 w-24 h-32 border-4 border-blue-500 bg-blue-200/30 rounded-lg">
                  <div className="absolute -top-6 left-0 bg-blue-600 text-white px-2 py-1 text-xs rounded">
                    Field B-2
                  </div>
                </div>
              </div>
            </Card>

            {/* Analysis Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Field Analysis</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">{analysisResults.avgNDVI}</div>
                    <div className="text-sm text-gray-600">Avg NDVI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{analysisResults.avgSAVI}</div>
                    <div className="text-sm text-gray-600">Avg SAVI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-600">{analysisResults.avgNDWI}</div>
                    <div className="text-sm text-gray-600">Avg NDWI</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{analysisResults.totalArea}</div>
                    <div className="text-sm text-gray-600">Total Area</div>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Drawn Fields</h3>
                <div className="space-y-3">
                  {drawnFields.map((field) => (
                    <div key={field.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{field.name}</h4>
                        <p className="text-sm text-gray-600">
                          {field.area} • NDVI: {field.ndvi} • Moisture: {field.moisture}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPlanner;
