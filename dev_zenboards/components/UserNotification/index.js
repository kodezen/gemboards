import { Avatar, Box, Button, Flex, Icon, Skeleton, SkeletonCircle, Text } from '@chakra-ui/react';
import { API, namespace, plugin_root_url, site_url } from '@ZBUtils/helper';
import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { generatePath } from './helper';
import { RiNotificationOffLine } from 'react-icons/ri';
import { checkDouble } from '../../../assets/staticIcons';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import { useDispatch, useSelector } from 'react-redux';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { fetchAllNotifications, fetchMembersForNotification, markNotificationAsRead } from '@ZBRedux/slices/userNotificationSlice/userNotificationSlice';
import { useContext } from 'react';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import { useFetchData } from '@ZBHooks/useFetchData';
import moment from 'moment';
import MentionParser from '@ZBComponents/Mention/MentionParser';

const UserNotification = () => {
    const [open, isOpen] = useState(false);
    const { records: { data: notifications } } = useSelector(state => state.userNotifications)
    const dispatch = useDispatch();
    const notificationContainerRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        dispatch(fetchMembersForNotification());
    }, [])


    const fetchNotifications = async () => {

        return await dispatch(fetchAllNotifications());
    }

    const { loading } = useFetchData({
        handler: fetchNotifications,
        timer: 50000,
    });

    const unread = notifications?.length > 0 && notifications?.filter(item => !item?.is_read).length;

    const handleMenuTgogle = () => {
        setItemSelected(!itemSelected);
    };

    const handleClick = (e) => {
        if (
            notificationContainerRef.current &&
            !notificationContainerRef.current.contains(e.target) &&
            !buttonRef.current.contains(e.target)
        ) {
            isOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const handlerMarkAllAsRead = async () => {
        await API.post(`${namespace}/member/notifications`, {
            notification_id: 0
        });
        fetchNotifications()
    }

    return (
        <Box position={'relative'}>
            <Button
                onClick={() => {
                    isOpen(!open)
                }}
                ref={buttonRef}
                variant="outline"
                padding="6px"
                minWidth="auto"
                height="auto"
                size="xs"
            >
                <Icon as={IoMdNotificationsOutline} boxSize="16px" />

                {Number(unread) !== 0 && (
                    <Text
                        as="span"
                        position="absolute" top="-2px" right="-2px"
                        bg="red.500" color="white"
                        borderRadius="4px"
                        padding="1px 4px"
                        fontSize="10px"
                        lineHeight="14px"
                        display="flex" alignItems="center" justifyContent="center"
                    >
                        {unread}
                    </Text>
                )}
            </Button>

            {open && (
                <Box
                    ref={notificationContainerRef}
                    position={'absolute'}
                    top={'45px'}
                    right={'0'}
                    zIndex={'999'}
                    border="1px solid var(--zenboards-border-color)"
                    bg="#fff"
                    width={'400px'}
                    height={'500px'}
                    overflowY='auto'
                    display={'flex'}
                    flexDirection={'column'}
                    gap={'8px'}
                    css={{
                        '&::-webkit-scrollbar': {
                            width: '4px',
                        },
                        '&::-webkit-scrollbar-track': {
                            width: '6px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            background: "var(--zenboards-gray-color)",
                            borderRadius: '30px',
                        },
                    }}
                    boxShadow="var(--zenboards-box-shadow)"
                >
                    <Flex
                        justifyContent={'space-between'}
                        alignItems={'center'}
                        borderStyle={"solid"}
                        borderColor={"gray.400"}
                        borderBottomWidth={'1px'}
                        padding={'12px'}
                    >
                        <ZBLabel type='bold' fontSize="14px" label={__("Notifications", "zenboards")} />
                        <Button
                            background={"transparent"}
                            border={'none'}
                            minWidth="auto"
                            width="auto"
                            height="auto"
                            padding="0"
                            onClick={handlerMarkAllAsRead}
                        >
                            <ZenBoardsTooltip position="left" variant='black' content={__("Mark all as read", "zenboards")} >
                                <Icon size="sm">{checkDouble()}</Icon>
                            </ZenBoardsTooltip>
                        </Button>
                    </Flex>

                    {loading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <Flex gap="10px" marginBottom="16px" key={i}>
                                <SkeletonCircle size="10" />
                                <Flex direction="column" gap="6px" flex="1">
                                    <Skeleton height="12px" width="60%" />
                                    <Skeleton height="10px" width="80%" />
                                    <Skeleton height="12px" width="40%" />
                                </Flex>
                            </Flex>
                        ))
                    ) : notifications?.length > 0 ? (
                        notifications?.map((item, index) => {
                            const boardID = item?.board_id;
                            const taskID = item?.task_id;
                            const taskTitle = item?.meta?.post_title;
                            const first_name = item?.meta?.user?.first_name;
                            const last_name = item?.meta?.user?.last_name;
                            const avatarName = `${first_name} ${last_name}`;
                            const avatarUrl = item?.meta?.user?.avatar_url ? site_url + "/" + item?.meta?.user?.avatar_url : plugin_root_url + "/assets/images/avatar_placeholder.png";
                            const currentDate = item?.created_at;
                            const serverMoment = moment.utc(currentDate, "YYYY-MM-DD HH:mm:ss").local();
                            const formattedDate = moment().diff(serverMoment, "days") > 2
                                ? serverMoment.format('MMMM Do YYYY, h:mm:ss a')
                                : serverMoment.fromNow();
                            let url = '/boards'
                            if (boardID) url += `/${boardID}`;
                            if (taskID && taskTitle) url += `?task_id=${taskID}&title=${taskTitle}`;

                            return (
                                <Flex gap="10px" marginBottom="16px" key={index} padding="0 12px">
                                    {item?.meta?.user?.avatar_url && (
                                        <Avatar.Root>
                                            <Avatar.Fallback name={avatarName ?? ""} />
                                            <Avatar.Image src={avatarUrl} />
                                        </Avatar.Root>
                                    )}
                                    {boardID ? (
                                        <Link
                                            to={url}
                                            onClick={() => isOpen(!open)}
                                            style={{ textDecoration: 'none' }}
                                        >
                                            <Flex direction="column" gap="4px">
                                                {(first_name || last_name) && <ZBLabel type='simple' label={avatarName} />}
                                                <MentionParser htmlString={item?.message} isShowMoreOption={false} />
                                                <ZBLabel
                                                    type='simple'
                                                    color='#5767FF'
                                                    label={
                                                        moment().diff(item?.created_at, "hour") > 24
                                                            ? formattedDate
                                                            : moment(item?.created_at, "YYYY-MM-DD HH:mm:ss").fromNow()
                                                    }
                                                />
                                            </Flex>
                                        </Link>
                                    ) : (
                                        <Flex
                                            direction="column"
                                            gap="4px"
                                            cursor="not-allowed"
                                            opacity={0.6}
                                        >
                                            {(first_name || last_name) && <ZBLabel type='simple' label={avatarName} />}
                                            <MentionParser htmlString={item?.message} isShowMoreOption={false} />
                                            <ZBLabel
                                                type='simple'
                                                color='#5767FF'
                                                label={
                                                    moment().diff(item?.created_at, "hour") > 24
                                                        ? formattedDate
                                                        : moment(item?.created_at, "YYYY-MM-DD HH:mm:ss").fromNow()
                                                }
                                            />
                                        </Flex>
                                    )}

                                    <Box display={'flex'} alignItems={'center'} marginLeft="auto">
                                        <Button
                                            padding="0"
                                            border={item?.is_read ? "2px solid gray" : "2px solid #5767FF"}
                                            borderRadius={"50%"}
                                            outline="0"
                                            background="transparent"
                                            height="10px"
                                            minWidth="10px"
                                            onClick={() => dispatch(markNotificationAsRead({ notification_id: parseInt(item?.id) }))}
                                        >
                                        </Button>
                                    </Box>
                                </Flex>
                            )
                        })
                    ) : (
                        <Flex direction="column" justifyContent="center" alignItems="center" gap={4} height="100%">
                            <Icon as={RiNotificationOffLine} size="lg" />
                            <ZBLabel type='bold' label={__("No Notifications!", "zenboards")} />
                            <ZBLabel type='simple' label={__("Notifications will show up here.", "zenboards")} />
                        </Flex>
                    )}
                </Box>
            )}
        </Box>
    );
};

export default UserNotification;
