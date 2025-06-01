import React from "react";
import { Avatar, AvatarGroup } from "@chakra-ui/react";
const AvatarGroupList = (props) => {
    const { avatars,
        maxDisplay = 2,
        size = "md",
        spacing = "-3",
      ...rest } = props;
    const visibleAvatars = avatars.slice(0, maxDisplay);
    const remainingCount = avatars.length - maxDisplay;

    return (
        <AvatarGroup gap="0" spaceX={spacing} size={size} {...rest}>
            {visibleAvatars.map(({ name, src }, index) => (
                <Avatar.Root key={index}>
                    <Avatar.Fallback name={name} />
                    <Avatar.Image src={src} />
                </Avatar.Root>
            ))}
            {remainingCount > 0 && (
                <Avatar.Root variant="solid">
                    <Avatar.Fallback>+{remainingCount}</Avatar.Fallback>
                </Avatar.Root>
            )}
        </AvatarGroup>
    );
};

export default AvatarGroupList;
