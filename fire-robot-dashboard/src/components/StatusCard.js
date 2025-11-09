import React from 'react';
import { Battery, Wifi, Flame, Droplets } from 'lucide-react';

const StatusCard = ({ robotData }) => {
  if (!robotData) return null;

  const getStatusColor = () => {
    if (robotData.fireDetected) return 'bg-red-500';
    if (robotData.status === 'ALERT') return 'bg-orange-500';
    if (robotData.status === 'ONLINE') return 'bg-green-500';
    return 'bg-gray-500';
  };

  const getBatteryColor = () => {
    if (robotData.battery < 20) return 'text-red-500';
    if (robotData.battery < 50) return 'text-orange-500';
    return 'text-green-500';
  };

  return (
    <div className={`${getStatusColor()} text-white p-6 rounded-lg shadow-lg`}>
      <div className='flex justify-between items-start mb-4'>
        <h2 className='text-2xl font-bold'>FireBot 001</h2>
        <div className='flex items-center space-x-2'>
          <Wifi className='w-5 h-5' />
          <span className='text-sm'>{robotData.status}</span>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-4 mb-4'>
        <div className='flex items-center space-x-2'>
          <Battery className={`w-5 h-5 ${getBatteryColor()}`} />
          <span>{robotData.battery}%</span>
        </div>
        <div className='flex items-center space-x-2'>
          <Flame className='w-5 h-5' />
          <span>{robotData.fireDetected ? 'Fire Detected' : 'No Fire'}</span>
        </div>
        <div className='flex items-center space-x-2'>
          <Droplets className='w-5 h-5' />
          <span>{robotData.pumpActive ? 'Pump Active' : 'Pump Ready'}</span>
        </div>
      </div>

      <div className='bg-black bg-opacity-20 p-3 rounded'>
        <p className='text-sm'>{robotData.details}</p>
        <p className='text-xs opacity-75 mt-1'>
          Last update: {new Date(robotData.lastUpdate).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};

export default StatusCard;
