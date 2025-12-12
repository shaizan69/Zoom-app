import { useState, useEffect } from 'react';
import zoomSdk from '@zoom/appssdk';

/**
 * Custom hook for Zoom SDK initialization and management
 * The default export from @zoom/appssdk is already an instance, NOT a class
 * @returns {Object} SDK instance, loading state, and error state
 */
export function useZoomSDK() {
  const [sdk, setSdk] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const initializeSDK = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log('Initializing Zoom SDK...');
        console.log('zoomSdk object:', zoomSdk);
        console.log('zoomSdk.config:', typeof zoomSdk.config);

        // The default export is already an instance - just call config directly
        // DO NOT use "new" - zoomSdk is already instantiated
        const configResponse = await zoomSdk.config({
          capabilities: [
            'getUserContext',
            'getMeetingContext',
            'getMeetingParticipants',
            'showNotification',
          ],
        });

        console.log('Zoom SDK configured successfully:', configResponse);

        if (mounted) {
          setSdk(zoomSdk);
          setLoading(false);
        }
      } catch (err) {
        console.error('Failed to initialize Zoom SDK:', err);
        if (mounted) {
          let errorMessage = err.message || 'Failed to initialize Zoom SDK';
          
          if (err.message && err.message.includes('config')) {
            errorMessage = 'Failed to configure Zoom SDK. Make sure all required capabilities (getUserContext, getMeetingContext, getMeetingParticipants) are enabled in Zoom Marketplace.';
          }
          
          setError(errorMessage);
          setLoading(false);
        }
      }
    };

    initializeSDK();

    return () => {
      mounted = false;
    };
  }, []);

  return { sdk, loading, error };
}

