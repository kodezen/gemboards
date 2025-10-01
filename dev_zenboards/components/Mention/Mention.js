import React from 'react';

const Mention = ({ id, username, display_name, user_email, avatar_url }) => (
  <span className="mention" title={display_name} style={{ display: 'inline-flex', alignItems: 'center' }}>
    <img
      src={avatar_url}
      alt={display_name}
      style={{ width: 20, height: 20, borderRadius: '50%', marginRight: 6 }}
    />
    @{display_name}
  </span>
);

export default Mention;
