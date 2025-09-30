import React from "react";
import { Avatar, AvatarGroup } from "@chakra-ui/react";

const AvatarGroupList = ({
    avatars = [],
    maxDisplay = 3,
    size = "xs",
    spacing = "-3",
    onClick = () => { },
    isAssignable = false,
    ...rest
}) => {

    const visibleAvatars = avatars.slice(0, maxDisplay);
    const remainingCount = avatars.length - maxDisplay;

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
            ) : isAssignable && (
                <Avatar.Root variant="subtle" onClick={onClick} cursor="pointer">
                    <Avatar.Fallback>+</Avatar.Fallback>
                </Avatar.Root>
            )}
        </AvatarGroup>
    )
};

export default AvatarGroupList;
