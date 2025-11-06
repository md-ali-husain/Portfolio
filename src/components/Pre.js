import React from "react";

function Pre(props) {
  // Don't render anything if load is false
  if (!props.load) {
    return null;
  }
  
  return (
    <div 
      id="preloader"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 999999,
        backgroundColor: '#0a192f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* You can add a loading spinner here if you want */}
      <div style={{ color: '#64ffda', fontSize: '2rem' }}>Loading...</div>
    </div>
  );
}

export default Pre;