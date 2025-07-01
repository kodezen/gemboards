import React from "react";
import { Avatar, AvatarGroup } from "@chakra-ui/react";
const AvatarGroupList = ({
    avatars,
    maxDisplay = 3,
    size = "xs",
    spacing = "-3",
    onClick = () => {},
    ...rest
}) => {
  const avatarList = Array.isArray(avatars)
    ? avatars
    : avatars
    ? [avatars]
    : [];

  const visibleAvatars = avatarList.slice(0, maxDisplay);
  const remainingCount = avatarList.length - maxDisplay;

    return (
        <AvatarGroup gap="0" spaceX={spacing} size={size} {...rest}>
            {visibleAvatars.map(({ name, image, id }, index) => {
                return (
                    <Avatar.Root key={id}>
                        <Avatar.Fallback name={name} />
                        <Avatar.Image src={image} />
                    </Avatar.Root>
                )
            })}
            {remainingCount > 0 ? (
                <Avatar.Root variant="subtle" onClick={onClick} cursor="pointer">
                    <Avatar.Fallback>+{remainingCount}</Avatar.Fallback>
                </Avatar.Root>
            ) : (
               <Avatar.Root variant="subtle" onClick={onClick} cursor="pointer">
                    <Avatar.Fallback>+</Avatar.Fallback>
                </Avatar.Root> 
            )}
        </AvatarGroup>
    )
};

export default AvatarGroupList;
