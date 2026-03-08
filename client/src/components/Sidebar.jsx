import React from 'react';

const Sidebar = ({ sessions, activeSessionId, onSelect, onNew }) => (
  <div className="sidebar">
    <button onClick={onNew}>New Chat</button>
    <ul>
      {sessions.map(s => (
        <li key={s.sessionId} className={s.sessionId === activeSessionId ? 'active' : ''} onClick={() => onSelect(s.sessionId)}>
          {s.sessionId}
        </li>
      ))}
    </ul>
  </div>
);

export default Sidebar;
