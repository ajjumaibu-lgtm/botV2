import React from 'react';
import StatusCard from './StatusCard';
import Notifications from './Notifications';
import ControlPanel from './ControlPanel';
import { useFirebase } from '../hooks/useFirebase';
import { WifiOff, Loader } from 'lucide-react';

const Dashboard = () => {
  const { robotData, notifications, loading, error, sendRobotCommand } = useFirebase();

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center'>
        <div className='text-center'>
          <Loader className='w-8 h-8 animate-spin mx-auto mb-4 text-blue-500' />
          <p className='text-gray-600'>Connecting to robot...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center'>
        <div className='text-center'>
          <WifiOff className='w-12 h-12 mx-auto mb-4 text-red-500' />
          <h2 className='text-xl font-bold text-gray-800 mb-2'>Connection Error</h2>
          <p className='text-gray-600'>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4'>
      <div className='max-w-7xl mx-auto'>
        <header className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-800 mb-2'>
            🔥 Fire Suppression Robot Dashboard
          </h1>
          <p className='text-gray-600'>Real-time monitoring and control system</p>
        </header>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          <div className='lg:col-span-1 space-y-6'>
            <StatusCard robotData={robotData} />
            <ControlPanel sendRobotCommand={sendRobotCommand} robotData={robotData} />
          </div>

          <div className='lg:col-span-2'>
            <Notifications notifications={notifications} />
          </div>
        </div>

        <footer className='text-center mt-8 text-gray-500 text-sm'>
          <p>FireBot 001 • Cloud Monitoring System • {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
