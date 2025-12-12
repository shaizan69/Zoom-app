import { useState, useEffect } from 'react';
import './UserInfo.css';

/**
 * Component to display user's Zoom name and meeting ID
 * @param {Object} sdk - Zoom SDK instance
 */
function UserInfo({ sdk }) {
  const [userName, setUserName] = useState(null);
  const [meetingId, setMeetingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!sdk) return;

    const fetchUserInfo = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get user context to retrieve user name
        const userContext = await sdk.getUserContext();
        if (userContext?.screenName) {
          setUserName(userContext.screenName);
        }

        // Get meeting context to retrieve meeting ID
        const meetingContext = await sdk.getMeetingContext();
        if (meetingContext?.meetingID) {
          setMeetingId(meetingContext.meetingID);
        }

        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch user info:', err);
        setError(err.message || 'Failed to fetch user information');
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [sdk]);

  if (loading) {
    return (
      <div className="user-info">
        <p>Loading user information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-info">
        <p className="error">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="user-info">
      <h2>User Information</h2>
      {userName && (
        <div className="info-item">
          <span className="label">Zoom Name:</span>
          <span className="value">{userName}</span>
        </div>
      )}
      {meetingId && (
        <div className="info-item">
          <span className="label">Meeting ID:</span>
          <span className="value">{meetingId}</span>
        </div>
      )}
      {!userName && !meetingId && (
        <p>No user information available</p>
      )}
    </div>
  );
}

export default UserInfo;

