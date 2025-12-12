import { useState } from 'react';
import './MeetingContext.css';

/**
 * Component to fetch and display meeting context
 * @param {Object} sdk - Zoom SDK instance
 */
function MeetingContext({ sdk }) {
  const [context, setContext] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMeetingContext = async () => {
    if (!sdk) {
      setError('SDK not initialized');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setContext(null);

      // Fetch meeting context using Zoom SDK
      const meetingContext = await sdk.getMeetingContext();
      
      // Try to fetch participants (may only be available to hosts)
      let participants = null;
      try {
        const participantsResponse = await sdk.getMeetingParticipants();
        participants = participantsResponse.participants || null;
      } catch (participantsErr) {
        // Participants may not be available (e.g., user is not a host)
        console.log('Participants not available:', participantsErr.message);
      }

      setContext({
        ...meetingContext,
        participants: participants,
        participantCount: participants ? participants.length : null,
      });
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch meeting context:', err);
      setError(err.message || 'Failed to fetch meeting context');
      setLoading(false);
    }
  };

  return (
    <div className="meeting-context">
      <h2>Meeting Context</h2>
      <button 
        onClick={fetchMeetingContext} 
        disabled={loading || !sdk}
        className="fetch-button"
      >
        {loading ? 'Fetching...' : 'Fetch Meeting Context'}
      </button>

      {error && (
        <div className="error-message">
          <p>Error: {error}</p>
        </div>
      )}

      {context && (
        <div className="context-display">
          <h3>Meeting Details</h3>
          <div className="context-item">
            <span className="label">Meeting Topic:</span>
            <span className="value">{context.meetingTopic || 'N/A'}</span>
          </div>
          <div className="context-item">
            <span className="label">Meeting ID:</span>
            <span className="value">{context.meetingID || 'N/A'}</span>
          </div>
          {context.participantCount !== null && (
            <div className="context-item">
              <span className="label">Participant Count:</span>
              <span className="value">{context.participantCount}</span>
            </div>
          )}
          {context.participants && context.participants.length > 0 && (
            <div className="participants-section">
              <h4>Participants</h4>
              <ul className="participants-list">
                {context.participants.map((participant, index) => (
                  <li key={participant.participantUUID || index}>
                    {participant.screenName || participant.userName || participant.displayName || `Participant ${index + 1}`}
                    {participant.role && (
                      <span className="participant-role"> ({participant.role})</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default MeetingContext;

