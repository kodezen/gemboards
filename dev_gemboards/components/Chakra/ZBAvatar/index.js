import React from 'react';
import { Avatar, HStack, Flex, Icon, Box, Stack, Tag, VStack } from "@chakra-ui/react";
import { GoDotFill } from 'react-icons/go';
import { Link } from 'react-router-dom';
import MentionParser from '@GemBoardsComponents/Mention/MentionParser';
import { useSelector } from 'react-redux';
import ZBLabel from '../Label/ZBLabel';

const ZBAvatar = ({
    userID = null,
    groupID = null,
    variant = "basic",
    size = 'lg',
    userName,
    userTitle,
    userMail,
    src,
    time,
    type,
    message,
    typeColor,
    padding,
    borderBottomWidth = "",
    borderColor = "",
    userPost,
    userPostLink,
    fontWeight,
    fontType,
    postedTime,
    postedContent,
    repliedContent,
    userRole,
    messageFontWeight,
    messageFontSize,
    fontSize,
    groupName,
    messageFontType = 'simple',
    hasPermission,
    isPinned = false
}) => {
    // const { all: members } = useSelector(state => state.members);
    // const isUserActive = members.find(item => Number(item.id) === Number(userID))?.is_online;

    const avatarComponent = (
        <Box position={'relative'}>
            <Avatar.Root size={size}>
                <Avatar.Fallback name={userName} />
                <Avatar.Image src={src} />
            </Avatar.Root>
            {/* {isUserActive && (<Box position={'absolute'} bottom={'2px'} right={'0'} background={'green'} width={'10px'} height={'10px'} borderRadius={'50%'}></Box>)} */}
        </Box>
    );

    const typeBadge = (margin) => type && (
        <ZBLabel
            label={type}
            type='small'
            color='#fff'
            bg={typeColor || 'blue.500'}
            padding="2px 6px"
            borderRadius="4px"
            textTransform="capitalize"
            margin={margin}
        />
    );

    if (variant === 'simple') return avatarComponent;

    if (variant === 'default') return (
        <HStack gap="4" padding={padding} borderBottomWidth={borderBottomWidth} borderColor={borderColor}>
            {avatarComponent}
            <Stack gap="0">
                <ZBLabel type={fontType ?? 'bold'} label={userName} />
                <ZBLabel type={fontType ?? 'boldLight'} label={userMail} />
            </Stack>
        </HStack>
    );

    return (
        <HStack gap="4">
            {avatarComponent}

            <Flex direction="column" gap="0">
                <ZBLabel type='bold' label={userName} />
                <HStack gap="0">
                    <ZBLabel type='simpleGray' label={time} margin={`${type ? "0 4px 0 0" : ""}`} />
                    {type && (
                        <>
                            <Icon as={GoDotFill} size="xs" color="var(--gemboards-primary-color)" />
                            {typeBadge("0 0 0 4px")}
                        </>
                    )}
                </HStack>
            </Flex>
        </HStack>
    );
};

export default ZBAvatar;
