import React from 'react';
import parse from 'html-react-parser';
import Mention from './Mention';

function MentionParser({ htmlString }) {
  const options = {
    replace: (domNode) => {
      if (domNode.type === 'tag' && domNode.name === 'mention') {
        const { id, username, display_name, user_email, avatar_url } = domNode.attribs;
        return (
          <Mention
            id={id}
            username={username}
            display_name={display_name}
            user_email={user_email}
            avatar_url={avatar_url}
          />
        );
      }
    },
  };

  return <div>{parse(htmlString.toLowerCase(), options)}</div>;
}

export default MentionParser;
