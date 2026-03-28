// Dashboard.jsx
import React from 'react';
import { BarChart3, TrendingUp, Droplets, Thermometer, Wind, Sun, AlertTriangle, CheckCircle } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const metrics = [
    { label: 'Total Fields', value: '12', change: '+2', icon: BarChart3, color: 'emerald' },
    { label: 'Avg NDVI', value: '0.75', change: '+0.05', icon: TrendingUp, color: 'blue' },
    { label: 'Soil Moisture', value: '68%', change: '-3%', icon: Droplets, color: 'cyan' },
    { label: 'Temperature', value: '24°C', change: '+2°C', icon: Thermometer, color: 'orange' }
  ];

  const alerts = [
    { type: 'warning', message: 'Field A3 - Low soil moisture detected', time: '2 hours ago' },
    { type: 'success', message: 'Field B1 - Irrigation completed successfully', time: '4 hours ago' },
    { type: 'info', message: 'Weather forecast: Light rain expected tomorrow', time: '6 hours ago' }
  ];

  const ndviData = [
    { date: 'Jan', value: 0.65 },
    { date: 'Feb', value: 0.68 },
    { date: 'Mar', value: 0.72 },
    { date: 'Apr', value: 0.75 },
    { date: 'May', value: 0.78 },
    { date: 'Jun', value: 0.75 }
  ];

  const saviData = [
    { date: 'Jan', value: 0.45 },
    { date: 'Feb', value: 0.48 },
    { date: 'Mar', value: 0.52 },
    { date: 'Apr', value: 0.55 },
    { date: 'May', value: 0.58 },
    { date: 'Jun', value: 0.55 }
  ];

  const recentFields = [
    { name: 'North Field A', area: '25.3 ha', ndvi: 0.78, status: 'Healthy' },
    { name: 'South Field B', area: '18.7 ha', ndvi: 0.72, status: 'Good' },
    { name: 'East Field C', area: '31.2 ha', ndvi: 0.65, status: 'Needs Attention' }
  ];

  // helper to build color classes (keeps Tailwind classnames explicit)
  const colorBg = (c) => {
    switch (c) {
      case 'emerald': return 'bg-emerald-100';
      case 'blue': return 'bg-blue-100';
      case 'cyan': return 'bg-cyan-100';
      case 'orange': return 'bg-orange-100';
      default: return 'bg-gray-100';
    }
  };

  const colorText = (c) => {
    switch (c) {
      case 'emerald': return 'text-emerald-600';
      case 'blue': return 'text-blue-600';
      case 'cyan': return 'text-cyan-600';
      case 'orange': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name || 'Farmer'}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your fields today.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 ${colorBg(metric.color)} rounded-lg mb-4`}>
                  <Icon className={`h-6 w-6 ${colorText(metric.color)}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
                <p className="text-gray-600 text-sm">{metric.label}</p>
                <p className="text-emerald-600 text-sm font-medium mt-1">{metric.change}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* NDVI Chart */}
          <Card className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">NDVI Trend Analysis</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {ndviData.map((item, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div
                    className="bg-emerald-500 rounded-t w-8 transition-all duration-500 hover:bg-emerald-600"
                    style={{ height: `${item.value * 200}px` }}
                  />
                  <span className="text-xs text-gray-600">{item.date}</span>
                  <span className="text-xs font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Alerts */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Alerts</h3>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3">
                  {alert.type === 'warning' && (
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  )}
                  {alert.type === 'success' && (
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  )}
                  {alert.type === 'info' && (
                    <Sun className="h-5 w-5 text-blue-500 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SAVI Chart */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">SAVI Index Monitoring</h3>
            <div className="h-48 flex items-end justify-between space-x-2">
              {saviData.map((item, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div
                    className="bg-blue-500 rounded-t w-6 transition-all duration-500 hover:bg-blue-600"
                    style={{ height: `${item.value * 200}px` }}
                  />
                  <span className="text-xs text-gray-600">{item.date}</span>
                  <span className="text-xs font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Fields */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Field Status</h3>
            <div className="space-y-4">
              {recentFields.map((field, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{field.name}</h4>
                    <p className="text-sm text-gray-600">{field.area} • NDVI: {field.ndvi}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    field.status === 'Healthy' 
                      ? 'bg-green-100 text-green-800' 
                      : field.status === 'Good' 
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {field.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Weather Section */}
        <Card className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Weather Conditions</h3>
            <Button variant="outline" size="sm">View Forecast</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <Sun className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Sunny</p>
              <p className="text-2xl font-bold text-gray-900">28°C</p>
            </div>
            <div className="text-center">
              <Wind className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Wind Speed</p>
              <p className="text-2xl font-bold text-gray-900">12 km/h</p>
            </div>
            <div className="text-center">
              <Droplets className="h-8 w-8 text-cyan-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Humidity</p>
              <p className="text-2xl font-bold text-gray-900">65%</p>
            </div>
            <div className="text-center">
              <Thermometer className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">UV Index</p>
              <p className="text-2xl font-bold text-gray-900">High</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
