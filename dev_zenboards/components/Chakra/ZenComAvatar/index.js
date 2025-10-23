import React from 'react';
import { Avatar, HStack, Flex, Icon, Box, Stack, Tag, VStack } from "@chakra-ui/react";
import { GoDotFill } from 'react-icons/go';
import { Link } from 'react-router-dom';
import MentionParser from '@ZBComponents/Mention/MentionParser';
import { useSelector } from 'react-redux';
import ZBLabel from '../Label/ZBLabel';

const ZenComAvatar = ({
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

    if (variant === 'ticket') return (
        <HStack ml="8px" gap="8px" p={ isPinned && "6px 8px"} alignItems="flex-start" width={!isPinned && "100%"}>
            {avatarComponent}
            <Stack gap="0" width="100%">
                {userRole ? (
                    <HStack gap="2">
                        <ZBLabel label={userName} fontSize='16px' fontWeight='500' lineHeight="24px" />
                        &#x2022;
                        <ZBLabel label={userRole} fontSize='14px' fontWeight='400' lineHeight="20px" color='#586774' />
                        &#x2022;
                        <ZBLabel label={postedTime} fontSize='14px' fontWeight='400' lineHeight="20px" color='#586774' />
                    </HStack>
                ) : (
                    <HStack gap="2">
                        <ZBLabel label={userName} fontSize='16px' fontWeight='500' lineHeight="24px" />
                        &#x2022;
                        <ZBLabel label={postedTime} fontSize='14px' fontWeight='400' lineHeight="20px" color='#586774' />
                    </HStack>
                )}
                {postedContent ? (
                    <ZBLabel label={postedContent} fontSize='14px' fontWeight='400' lineHeight="20px" />
                ) : (
                    repliedContent
                )}
            </Stack>
        </HStack>
    );

    if (variant === 'tag') return (
        <HStack gap="2">
            {avatarComponent}
            <Stack gap="0">
                <HStack gap="2">
                    <ZBLabel type='bold' label={userName} />
                    <Tag.Root colorPalette="blue">
                        <Tag.Label>Tag 1</Tag.Label>
                    </Tag.Root>
                </HStack>
                <ZBLabel type='simple' label={userMail} />
            </Stack>
        </HStack>
    );

    if (variant === 'post') return (
        <HStack gap="4">
            {avatarComponent}
            {userPostLink ? (
                <Stack gap="0">
                    {/* <Link to={userPostLink} style={{ textDecoration: "none" }}> */}
                        <MentionParser
                            fontSize="14px"
                            fontWeight="500"
                            htmlString={userPost}
                            isShowMoreOption={false}
                        />
                    {/* </Link> */}
                    <ZBLabel type='simpleLight' label={userName} />
                </Stack>
            ) : (
                <Stack gap="0">
                    <MentionParser
                        fontSize="14px"
                        fontWeight="500"
                        htmlString={userPost}
                        isShowMoreOption={false}
                    />
                    <ZBLabel type='simpleLight' label={userName} />
                </Stack>
            )}
        </HStack>
    );

    if (variant === 'comments') return (
        <HStack zIndex="1" gap="2" padding={padding} borderBottomWidth={borderBottomWidth} borderColor={borderColor}>
            {avatarComponent}
            <Stack gap="0">
                <ZBLabel fontSize='14px' fontWeight='500' label={userName} />
                <HStack gap="4px">
                    <ZBLabel fontSize='14px' fontWeight='400' color='#586774' label={userTitle} />
                    <Icon as={GoDotFill} size="xs" color="var(--zencom-gray-color)" />
                    <ZBLabel fontSize='14px' fontWeight='400' color='#586774' label={time} />
                </HStack>
            </Stack>
        </HStack>
    );

    if (variant === 'flat') return (
        <Flex justifyContent="space-between" gap="4" width="100%">
            <HStack gap="4">
                {avatarComponent}
                <Box>
                    <ZBLabel type='bold' fontWeight={fontWeight} fontSize={fontSize} label={userName} />
                    <ZBLabel type={messageFontType} fontWeight={messageFontWeight} fontSize={messageFontSize} label={message} />
                </Box>
            </HStack>

            <Flex direction="column" alignItems="flex-end" gap="0">
                <ZBLabel type='simple' label={time} />

                {typeBadge()}
            </Flex>
        </Flex>
    );

    if (variant === 'flat-link') return (
        // <Link to={"member/" + userID} style={{ textDecoration: "none" }}>
            <Flex justifyContent="space-between" gap="4" width="100%" textDecoration="none">
                <HStack gap="4">
                    {avatarComponent}
                    <Box textDecoration="none">
                        <ZBLabel type='bold' fontWeight={fontWeight} fontSize={fontSize} label={userName} />
                        <ZBLabel type={messageFontType} fontWeight={messageFontWeight} fontSize={messageFontSize} label={message} />
                    </Box>
                </HStack>

                <Flex direction="column" alignItems="flex-end" gap="0">
                    <ZBLabel type='simple' label={time} />
                    {typeBadge()}
                </Flex>
            </Flex>
        // </Link>
    );

    if (variant === 'post-card') return (
        <Flex alignItems="flex-start" gap="4">
            {/* <Link to={baseURL("/member/" + userID)} style={{ textDecoration: "none" }}> */}
                {avatarComponent}
            {/* </Link> */}
            <Flex direction="column">
                {/* <Link to={baseURL("/member/" + userID)} style={{ textDecoration: "none" }}> */}
                    <ZBLabel type='bold' fontWeight={fontWeight} fontSize={fontSize} label={userName} />
                {/* </Link> */}
                <HStack gap="1" height="16px" alignItems="center">
                    {hasPermission && (
                        <>
                            <Tag.Root size="sm" colorPalette="blue" maxW="200px">
                                <Tag.Label>{hasPermission}</Tag.Label>
                            </Tag.Root>
                            &#x2022;
                        </>
                    )}
                    <ZBLabel type={messageFontType} padding='0' margin='0' fontWeight={messageFontWeight} fontSize={messageFontSize} label={message} />
                    &#x2022;
                    {/* <Link to={baseURL("/group/" + groupID)} style={{ textDecoration: "none" }}> */}
                        <ZBLabel type='simple' padding='0' margin='0' label={groupName} />
                    {/* </Link> */}
                </HStack>
            </Flex>
        </Flex>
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
                            <Icon as={GoDotFill} size="xs" color="var(--zencom-gray-color)" />
                            {typeBadge("0 0 0 4px")}
                        </>
                    )}
                </HStack>
            </Flex>
        </HStack>
    );
};

export default ZenComAvatar;
