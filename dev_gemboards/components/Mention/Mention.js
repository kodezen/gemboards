import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Box, Text, Flex, Spinner, Portal } from "@chakra-ui/react";
import { plugin_root_url } from "@GemBoardsUtils/helper";
import ZBAvatar from "@GemBoardsComponents/Chakra/ZBAvatar";

const Mention = ({ id, username }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showTooltip, setShowTooltip] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [userData, setUserData] = useState(null);
    const [positions, setPositions] = useState({ top: 0, left: 0 });

    const mentionRef = useRef(null);
    const tooltipRef = useRef(null);
    const hideTimeoutRef = useRef(null);

    const { mentionFormatData } = useSelector((state) => state.userNotifications);

    useEffect(() => {
        if (mentionFormatData && Array.isArray(mentionFormatData)) {
            const foundUser = mentionFormatData.find(
                (u) => u.id == id || u.value === username
            );
            if (foundUser) setUserData(foundUser);
        }
    }, [id, username, mentionFormatData]);

    const fetchUserData = async () => {
        if (userData || isLoading) return;
        
        // setIsLoading(true);
        // try {
        //     const user = await dispatch(fetchMemberById(parseInt(id)));

        //     const transformedUser = {
        //         id: user.id,
        //         key: user.key,
        //         value: user.username,
        //         avatar: user.avatar_url
        //     };

        //     setUserData(transformedUser);

        // } catch (error) {
        //     console.error('Error fetching user data:', error);
        // } finally {
        //     setIsLoading(false);
        // }
    };

    const calculateTooltipPosition = () => {
        if (!mentionRef.current || !tooltipRef.current) return;

        const mentionRect = mentionRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const gap = 8;

        let top = mentionRect.bottom + gap;
        let left = mentionRect.left;

        if (left < 0 || left + tooltipRect.width > vw) {
            left = mentionRect.right - tooltipRect.width;
        }

        if (left < 0) left = gap;
        if (left + tooltipRect.width > vw) left = vw - tooltipRect.width - gap;

        if (top + tooltipRect.height > vh && mentionRect.top - tooltipRect.height - gap > 0) {
            top = mentionRect.top - tooltipRect.height - gap;
        }

        setPositions({ top: Math.round(top), left: Math.round(left) });
    };

    useLayoutEffect(() => {
        if (showTooltip) {
            requestAnimationFrame(() => calculateTooltipPosition());
        }
    }, [showTooltip, userData]);

    const openTooltip = () => {
        clearTimeout(hideTimeoutRef.current);
        setShowTooltip(true);
        fetchUserData();
    };

    const delayedCloseTooltip = (delay = 120) => {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = setTimeout(() => setShowTooltip(false), delay);
    };

    useEffect(() => {
        const handler = () => showTooltip && calculateTooltipPosition();
        window.addEventListener("resize", handler);
        window.addEventListener("scroll", handler, true);
        return () => {
            window.removeEventListener("resize", handler);
            window.removeEventListener("scroll", handler, true);
            clearTimeout(hideTimeoutRef.current);
        };
    }, [showTooltip]);

    const handleClick = () => {
        if (userData) navigate(`member/${id}`);
    };

    return (
        <Box
            ref={mentionRef}
            position="relative"
            display="inline-block"
            onMouseEnter={openTooltip}
            onMouseLeave={() => delayedCloseTooltip()}
        >
            <Text
                as="span"
                onClick={handleClick}
                color="rgb(42 59 238 / 1)"
                fontWeight="semibold"
                cursor="pointer"
                _hover={{ textDecoration: "underline" }}
            >
                {userData?.key || username}
            </Text>

            {showTooltip && (
                <Portal>
                    <Box
                        ref={tooltipRef}
                        position="fixed"
                        top={`${positions.top}px`}
                        left={`${positions.left}px`}
                        zIndex={2147483647}
                        bg="white"
                        padding="12px"
                        borderRadius="6px"
                        maxW="216px"
                        minW="fit-content"
                        boxShadow="var(--gemboards-box-shadow)"
                        onMouseEnter={() => clearTimeout(hideTimeoutRef.current)}
                        onMouseLeave={() => delayedCloseTooltip()}
                    >
                        {isLoading ? (
                            <Flex alignItems="center" p="2">
                                <Spinner size="sm" color="blue.500" mr="2" />
                                <Text fontSize="sm">Loading...</Text>
                            </Flex>
                        ) : userData ? (
                            <Flex alignItems="flex-start" gap={0}>
                                <ZBAvatar
                                    size="sm"
                                    userID={id}
                                    src={
                                        userData.avatar ??
                                        plugin_root_url + "/assets/images/avatar_placeholder.png"
                                    }
                                />
                                <Flex direction="column" ml="2">
                                    <Text
                                        fontWeight="bold"
                                        fontSize="sm"
                                        mb="1"
                                        whiteSpace="nowrap"
                                    >
                                        {userData?.key}
                                    </Text>
                                    <Text fontSize="xs" color="gray.600" whiteSpace="nowrap">
                                        @{userData?.value}
                                    </Text>
                                </Flex>
                            </Flex>
                        ) : (
                            <Box p="2" color="gray.600">
                                <Text fontSize="sm">User not found</Text>
                            </Box>
                        )}
                    </Box>
                </Portal>
            )}
        </Box>
    );
};

export default Mention;
