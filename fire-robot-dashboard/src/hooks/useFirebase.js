import { useState, useEffect } from 'react';
import { subscribeToRobotData, subscribeToNotifications, sendCommand } from '../utils/firebase';

export const useFirebase = () => {
  const [robotData, setRobotData] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let unsubscribeRobot, unsubscribeNotifications;

    try {
      unsubscribeRobot = subscribeToRobotData((data) => {
        setRobotData(data);
        setLoading(false);
      });

      unsubscribeNotifications = subscribeToNotifications((data) => {
        setNotifications(data);
      });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }

    return () => {
      if (unsubscribeRobot) unsubscribeRobot();
      if (unsubscribeNotifications) unsubscribeNotifications();
    };
  }, []);

  const sendRobotCommand = async (command) => {
    try {
      const result = await sendCommand(command);
      if (!result.success) {
        setError(result.error.message);
      }
      return result;
    } catch (err) {
      setError(err.message);
      return { success: false, error: err };
    }
  };

  return { robotData, notifications, loading, error, sendRobotCommand };
};
