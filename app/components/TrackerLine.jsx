import React from 'react';

const TrackerLine = ({ progress }) => {
  const lineStyle = {
    width: `${progress}%`,
    height: '4px',
    backgroundColor: '#4caf50',
    transition: 'width 0.3s ease-in-out',
  };

  return (
    <div style={{ width: '100%', backgroundColor: '#e0e0e0', height: '4px' }}>
      <div style={lineStyle}></div>
    </div>
  );
};

export default TrackerLine; 


