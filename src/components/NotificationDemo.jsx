import { useState, useEffect, useRef } from 'react';
import './NotificationDemo.css';

/**
 * Component to demonstrate automatic Zoom SDK notifications
 * @param {Object} sdk - Zoom SDK instance
 */
function NotificationDemo({ sdk }) {
  const [isHost, setIsHost] = useState(false);
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [hostNotificationSent, setHostNotificationSent] = useState(false);
  const [breakNotificationSent, setBreakNotificationSent] = useState(false);
  const [customReminderTime, setCustomReminderTime] = useState('');
  const [customReminderMessage, setCustomReminderMessage] = useState('');
  const [customReminderActive, setCustomReminderActive] = useState(false);
  const [customReminderSent, setCustomReminderSent] = useState(false);
  const [customReminderTargetTime, setCustomReminderTargetTime] = useState(null);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);

  // Check if user is host and send initial notification
  useEffect(() => {
    if (!sdk) return;

    const checkHostStatus = async () => {
      try {
        const userContext = await sdk.getUserContext();
        const userIsHost = userContext.role === 'host' || userContext.role === 'coHost';
        setIsHost(userIsHost);

        // Send host notification if user is host and not already sent
        if (userIsHost && !hostNotificationSent) {
          try {
            await sdk.showNotification({
              type: 'info',
              title: 'Host Controls',
              message: 'You are the meeting host — advanced controls unlocked!',
            });
            setHostNotificationSent(true);
            console.log('Host notification sent');
          } catch (err) {
            console.error('Failed to send host notification:', err);
          }
        }
      } catch (err) {
        console.error('Failed to get user context:', err);
      }
    };

    checkHostStatus();
  }, [sdk, hostNotificationSent]);

  // Track meeting duration and send break notification after 10 minutes
  useEffect(() => {
    if (!sdk) return;

    // Record start time
    startTimeRef.current = Date.now();

    // Update duration every second
    intervalRef.current = setInterval(() => {
      if (startTimeRef.current) {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000); // in seconds
        setMeetingDuration(elapsed);

        // Send break notification after 2 minutes (120 seconds)
        if (elapsed >= 120 && !breakNotificationSent) {
          const sendBreakNotification = async () => {
            try {
              await sdk.showNotification({
                type: 'warning',
                title: 'Meeting Break Suggestion',
                message: "You've been in this meeting for 2 minutes. Consider a 2-minute break",
              });
              setBreakNotificationSent(true);
              console.log('Break notification sent');
            } catch (err) {
              console.error('Failed to send break notification:', err);
            }
          };
          sendBreakNotification();
        }

        // Send custom reminder if active and target time reached
        if (customReminderActive && customReminderTargetTime && elapsed >= customReminderTargetTime && !customReminderSent) {
          const sendCustomReminder = async () => {
            try {
              await sdk.showNotification({
                type: 'info',
                title: 'Custom Reminder',
                message: customReminderMessage,
              });
              setCustomReminderSent(true);
              setCustomReminderActive(false);
              console.log('Custom reminder sent');
            } catch (err) {
              console.error('Failed to send custom reminder:', err);
            }
          };
          sendCustomReminder();
        }
      }
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [sdk, breakNotificationSent, customReminderActive, customReminderMessage, customReminderSent, customReminderTargetTime]);

  // Format duration for display
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle custom reminder setup
  const setCustomReminder = () => {
    if (!customReminderTime || !customReminderMessage.trim()) {
      return;
    }

    const timeInMinutes = parseInt(customReminderTime, 10);
    if (isNaN(timeInMinutes) || timeInMinutes <= 0) {
      alert('Please enter a valid time in minutes');
      return;
    }

    const timeInSeconds = timeInMinutes * 60;
    setCustomReminderTargetTime(timeInSeconds);
    setCustomReminderActive(true);
    setCustomReminderSent(false);
    console.log(`Custom reminder set for ${timeInMinutes} minutes: "${customReminderMessage}"`);
  };

  // Cancel custom reminder
  const cancelCustomReminder = () => {
    setCustomReminderActive(false);
    setCustomReminderTargetTime(null);
    setCustomReminderTime('');
    setCustomReminderMessage('');
    setCustomReminderSent(false);
  };

  return (
    <div className="notification-demo">
      <h2>Automatic Notifications</h2>
      <p className="demo-description">
        Notifications are sent automatically based on meeting context and duration.
      </p>

      <div className="notification-status">
        <div className="status-item">
          <span className="status-label">Meeting Duration:</span>
          <span className="status-value">{formatDuration(meetingDuration)}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Role:</span>
          <span className="status-value">{isHost ? 'Host' : 'Participant'}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Host Notification:</span>
          <span className={`status-value ${hostNotificationSent ? 'sent' : 'pending'}`}>
            {hostNotificationSent ? '✓ Sent' : isHost ? 'Pending' : 'N/A'}
          </span>
        </div>
        <div className="status-item">
          <span className="status-label">Break Reminder:</span>
          <span className={`status-value ${breakNotificationSent ? 'sent' : 'pending'}`}>
            {breakNotificationSent ? '✓ Sent' : meetingDuration < 120 ? 'Pending (2 min)' : 'Pending'}
          </span>
        </div>
      </div>

      <div className="notification-info">
        <h3>Automatic Notifications:</h3>
        <ul>
          <li>
            <strong>Host Entry:</strong> "You are the meeting host — advanced controls unlocked!"
            {isHost && hostNotificationSent && <span className="checkmark"> ✓</span>}
          </li>
          <li>
            <strong>2-Minute Break Reminder:</strong> "You've been in this meeting for 2 minutes. Consider a 2-minute break"
            {breakNotificationSent && <span className="checkmark"> ✓</span>}
          </li>
        </ul>
      </div>

      <div className="custom-reminder-section">
        <h3>Set Custom Reminder</h3>
        <p className="reminder-description">
          Set a reminder to notify you at a specific time during the meeting.
        </p>
        
        {!customReminderActive ? (
          <div className="reminder-form">
            <div className="form-group">
              <label htmlFor="reminder-time">Time (minutes):</label>
              <input
                id="reminder-time"
                type="number"
                min="1"
                value={customReminderTime}
                onChange={(e) => setCustomReminderTime(e.target.value)}
                disabled={!sdk}
                placeholder="e.g., 5"
                className="reminder-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="reminder-message">Message:</label>
              <input
                id="reminder-message"
                type="text"
                value={customReminderMessage}
                onChange={(e) => setCustomReminderMessage(e.target.value)}
                disabled={!sdk}
                placeholder="Enter your reminder message"
                className="reminder-input"
              />
            </div>
            <button
              onClick={setCustomReminder}
              disabled={!sdk || !customReminderTime || !customReminderMessage.trim()}
              className="set-reminder-btn"
            >
              Set Reminder
            </button>
          </div>
        ) : (
          <div className="reminder-active">
            <div className="reminder-status">
              <p><strong>Reminder Active:</strong></p>
              <p className="reminder-details">
                "{customReminderMessage}" will be sent in {Math.ceil((customReminderTargetTime - meetingDuration) / 60)} minute(s)
              </p>
              {customReminderTargetTime && meetingDuration < customReminderTargetTime && (
                <p className="reminder-countdown">
                  Time remaining: {formatDuration(customReminderTargetTime - meetingDuration)}
                </p>
              )}
            </div>
            <button
              onClick={cancelCustomReminder}
              className="cancel-reminder-btn"
            >
              Cancel Reminder
            </button>
            {customReminderSent && (
              <div className="reminder-sent">
                <p>✓ Reminder sent successfully!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationDemo;

