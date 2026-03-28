import React from 'react';

const Weather: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-emerald-600 mb-4">Weather Intelligence</h1>
      <p className="text-gray-700">
        This page will show real-time weather data, forecasts, and farming insights.
      </p>
    </div>
  );
};

export default Weather;
