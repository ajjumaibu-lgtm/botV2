import React, { useState } from 'react';
import { Play, Square, Navigation, Settings, AlertTriangle } from 'lucide-react';

const ControlPanel = ({ sendRobotCommand, robotData }) => {
  const [isLoading, setIsLoading] = useState(null);

  const handleCommand = async (command) => {
    setIsLoading(command);
    try {
      await sendRobotCommand(command);
    } catch (error) {
      console.error('Command failed:', error);
    }
    setIsLoading(null);
  };

  const controlButtons = [
    { command: 'FWD', label: 'Forward', icon: Navigation, className: 'col-start-2' },
    { command: 'LEFT', label: 'Left', icon: Navigation, className: 'rotate-90' },
    { command: 'RIGHT', label: 'Right', icon: Navigation, className: '-rotate-90' },
    { command: 'BACK', label: 'Back', icon: Navigation, className: 'rotate-180' },
    { command: 'STOP', label: 'Stop', icon: Square, className: 'col-start-2' },
  ];

  const actionButtons = [
    { command: 'AUTO', label: 'Auto Mode', icon: Play, color: 'bg-green-500 hover:bg-green-600' },
    { command: 'MANUAL', label: 'Manual Mode', icon: Settings, color: 'bg-blue-500 hover:bg-blue-600' },
    { command: 'PUMP_ON', label: 'Pump ON', icon: '💦', color: 'bg-blue-500 hover:bg-blue-600' },
    { command: 'PUMP_OFF', label: 'Pump OFF', icon: '💧', color: 'bg-gray-500 hover:bg-gray-600' },
  ];

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h3 className='text-xl font-bold mb-4'>Robot Control</h3>

      <div className='grid grid-cols-2 gap-3 mb-6'>
        {actionButtons.map(({ command, label, icon: Icon, color }) => (
          <button
            key={command}
            onClick={() => handleCommand(command)}
            disabled={isLoading === command}
            className={`${color} text-white p-3 rounded-lg flex items-center justify-center space-x-2 transition-colors disabled:opacity-50`}
          >
            {typeof Icon === 'string' ? <span>{Icon}</span> : <Icon className='w-5 h-5' />}
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className='mb-4'>
        <h4 className='font-semibold mb-3'>Manual Navigation</h4>
        <div className='grid grid-cols-3 gap-2 max-w-xs mx-auto'>
          {controlButtons.map(({ command, label, icon: Icon, className }) => (
            <button
              key={command}
              onClick={() => handleCommand(command)}
              disabled={isLoading === command || robotData?.mode !== 'MANUAL'}
              className={`bg-gray-200 hover:bg-gray-300 p-4 rounded-lg flex items-center justify-center transition-colors disabled:opacity-30 ${className}`}
              title={label}
            >
              <Icon className='w-6 h-6' />
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => handleCommand('STOP')}
        className='w-full bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg flex items-center justify-center space-x-2 transition-colors'
      >
        <AlertTriangle className='w-5 h-5' />
        <span>Emergency Stop</span>
      </button>
    </div>
  );
};

export default ControlPanel;
