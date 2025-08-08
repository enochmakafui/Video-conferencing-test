import { useState } from 'react';
import { JaaSMeeting } from '@jitsi/react-sdk';

const JaaSTest = () => {
  const [roomName, setRoomName] = useState('');
  const [callStarted, setCallStarted] = useState(false);

  // Replace with your actual JaaS credentials
  const YOUR_APP_ID = 'vpaas-magic-cookie-1ced5f43d1bf4eec9b99e5b286a111c9'; // From JaaS dashboard
//   const YOUR_JWT = null; // Only needed for authenticated rooms (set to null for public rooms)

  const startCall = () => {
    if (roomName.trim()) setCallStarted(true);
  };

  if (callStarted) {
    return (
      <JaaSMeeting
        appId={YOUR_APP_ID}
        roomName={roomName}
        // jwt={YOUR_JWT}
        configOverwrite={{
          startWithAudioMuted: false,
          startWithVideoMuted: false,
          disableLocalVideoFlip: false,
          enableWelcomePage: false,
        }}
        interfaceConfigOverwrite={{
          VIDEO_LAYOUT_FIT: 'nocrop',
          MOBILE_APP_PROMO: false,
          TILE_VIEW_MAX_COLUMNS: 4,
        }}
        getIFrameRef={(iframe) => {
          iframe.style.height = '80vh';
          iframe.style.width = '100%';
          iframe.style.borderRadius = '8px';
        }}
        onApiReady={(api) => {
          console.log('JaaS API ready', api);
        }}
      />
    );
  }

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '500px',
        margin: '40px auto',
        textAlign: 'center',
      }}
    >
      <h2>Start JaaS Meeting</h2>
      <div style={{ margin: '20px 0' }}>
        <input
          type='text'
          placeholder='Enter room name'
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          style={{
            padding: '10px',
            width: '100%',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />
      </div>
      <button
        onClick={startCall}
        style={{
          padding: '12px 24px',
          background: '#2D8CFF',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
      >
        Start Meeting
      </button>
    </div>
  );
};

export default JaaSTest;
