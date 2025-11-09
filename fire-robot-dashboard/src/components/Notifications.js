import React from 'react';
import { AlertTriangle, CheckCircle, Info, Battery, Flame, Droplets } from 'lucide-react';

const Notifications = ({ notifications }) => {
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'FIRE_DETECTED':
        return <Flame className='w-5 h-5 text-red-500' />;
      case 'PUMP_ACTIVATED':
        return <Droplets className='w-5 h-5 text-blue-500' />;
      case 'FIRE_EXTINGUISHED':
        return <CheckCircle className='w-5 h-5 text-green-500' />;
      case 'LOW_BATTERY':
        return <Battery className='w-5 h-5 text-orange-500' />;
      case 'OBSTACLE_DETECTED':
        return <AlertTriangle className='w-5 h-5 text-yellow-500' />;
      default:
        return <Info className='w-5 h-5 text-gray-500' />;
    }
  };

  const getNotificationColor = (type) => {
    if (type.includes('FIRE')) return 'border-red-200 bg-red-50';
    if (type.includes('BATTERY')) return 'border-orange-200 bg-orange-50';
    if (type.includes('OBSTACLE')) return 'border-yellow-200 bg-yellow-50';
    return 'border-blue-200 bg-blue-50';
  };

  return (
    <div className='bg-white rounded-lg shadow-lg p-6'>
      <h3 className='text-xl font-bold mb-4'>Recent Notifications</h3>
      <div className='space-y-3 max-h-96 overflow-y-auto'>
        {notifications.length === 0 ? (
          <p className='text-gray-500 text-center py-4'>No notifications yet</p>
        ) : (
          notifications.map((notification, index) => (
            <div key={index} className={`p-3 rounded-lg border-l-4 ${getNotificationColor(notification.type)}`}>
              <div className='flex items-start space-x-3'>
                {getNotificationIcon(notification.type)}
                <div className='flex-1'>
                  <p className='text-sm font-medium'>{notification.message}</p>
                  <p className='text-xs text-gray-500 mt-1'>
                    {new Date(notification.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
