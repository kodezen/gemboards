import AvatarGroupList from '@ZComponents/AvatarGroup';
import React from 'react';

const avatars = [
  {
    name: "Uchiha Sasuke",
    src: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd",
  },
  {
    name: "Baki Ani",
    src: "https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c",
  },
  {
    name: "Uchiha Chan",
    src: "https://cdn.myanimelist.net/r/84x124/images/characters/9/105421.webp?s=269ff1b2bb9abe3ac1bc443d3a76e863",
  },
  {
    name: "Extra Guy",
    src: "https://via.placeholder.com/150",
  },
];
const Frontend = () => {
    return (
       <div>
      <h2>Avatar List</h2>
      <AvatarGroupList avatars={avatars} maxDisplay={2} />
    </div>
    );
};

export default Frontend;