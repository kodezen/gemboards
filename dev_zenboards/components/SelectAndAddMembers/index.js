import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, Box, Button, Checkbox, Flex, Icon, Input, Separator, Spinner, Text } from '@chakra-ui/react';
//icons
import { RiCloseLargeLine } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { useClickOutside } from '@ZBHooks/index';
import { getAllWpUsers } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { useDispatch } from 'react-redux';
import { MdPersonAddAlt1 } from 'react-icons/md';

const SelectAndAddMembers = ({
    members = [],
    assignees = [],
    loading = false,
    addAction = () => { },
    removeAction = () => { },
    suffix = 'board-card',
    btnTitle = __('Add member', 'zenboards'),
    btnIcon = MdPersonAddAlt1,
    btnBorder = "1px solid var(--zenboards-border-color)",
    margin = ""
}) => {
    const dispatch = useDispatch();
    const containerRef = useRef(null);
    const [open, setOpen] = useState(false);
    useClickOutside(containerRef, () => setOpen(false));
    const [searchQuery, setSearchQuery] = useState("");
    const [totalWPUsers, setTotalWPUsers] = useState(members ?? []);

    useEffect(() => {
        const loadData = () => {
            dispatch(getAllWpUsers()).then(({ payload }) => {
                const filteredUsers = payload.map((user) => ({
                    id: user.id,
                    name: user.name,
                    avatar: user.avatar_urls['96']
                }));
                setTotalWPUsers(filteredUsers);
            })
        };
        loadData();
    }, []);

    const isAssigned = (memberId) => {
        return assignees.some(assignee => Number(assignee.id) === Number(memberId));
    };

    // const nonAssignedMembers = totalWPUsers.filter(member => !assignees.some(assignee => assignee.id === member.id));
    // const isHaveAssigned = totalWPUsers.some(member => assignees.some(assignee => assignee.id === member.id));

    // const renderSwitch = () => {
    //     switch (suffix) {
    //         case 'board-card':
    //             return '350px'
    //         case 'column-card':
    //             return '42px';
    //         case 'task-modal':
    //             return '156px';
    //         case 'task-modal-right':
    //             return '220px';
    //         default:
    //             return '350px';
    //     }
    // }

    // const headingLabel =
    //     (['task-modal', 'task-modal-right'].includes(suffix) && isHaveAssigned)
    //         ? __("Card Members", "zenboards")
    //         : (['task-modal', 'task-modal-right'].includes(suffix))
    //             ? __("Board Members", "zenboards")
    //             : (suffix === 'column-card' && isHaveAssigned)
    //                 ? __("Card Members", "zenboards")
    //                 : __("Select Users", "zenboards");

    return (
        <Box position={'relative'} margin={margin}>
            <Button
                aria-label="Member"
                variant="outline"
                size="xs"
                color="var(--zenboards-font-color)"
                borderRadius="4px"
                height="auto"
                padding={1}
                border={btnBorder}
                minW="auto"
                width="100%"
                justifyContent="flex-start"
                onClick={() => setOpen(true)}
            >
                <Icon as={btnIcon} /> {btnTitle !== "" && btnTitle}
            </Button>

            {open && (
                <Flex
                    flexDirection="column"
                    width="230px"
                    borderRadius="4px"
                    position="absolute"
                    top={'36px'}
                    left={'0px'}
                    zIndex="9999"
                    bg="#FFF"
                    boxShadow="var(--zenboards-box-shadow)"
                    onClick={(e) => e.stopPropagation()}
                    ref={containerRef}
                >
                    <Box
                        width="calc(100% - 8px)"
                        border="1px solid var(--zenboards-border-color)"
                        display="flex"
                        alignItems="center"
                        borderRadius="4px"
                        onClick={(e) => e.stopPropagation()}
                        height="28px"
                        margin="4px auto"
                    >
                        <Icon as={CiSearch} ml={3} boxSize="16px" />
                        <Input
                            onChange={(e) => setSearchQuery(e.target.value)}
                            width="100%"
                            placeholder="Search..."
                            value={searchQuery}
                            bg="white"
                            border="none"
                            _focus={{
                                outline: "none",
                            }}
                            padding="6px 8px"
                            height="16px"
                        />
                    </Box>

                    <Separator width="100%" />

                    {loading ? (
                        // <Spinner />
                        'loading'
                    ) : (
                        <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" padding="6px 12px" onClick={(e) => e.stopPropagation()}
                            css={{
                                '&::-webkit-scrollbar': {
                                    width: '4px',
                                },
                                '&::-webkit-scrollbar-track': {
                                    width: '6px',
                                },
                                '&::-webkit-scrollbar-thumb': {
                                    background: "gray.600",
                                    borderRadius: '24px',
                                },
                            }}
                        >
                            {totalWPUsers.length > 0 ?
                                totalWPUsers?.filter((user) => user?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
                                    .map((member) => {
                                        const assigned = isAssigned(member.id);
                                        return (
                                            <Flex key={member.id} width="100%" justifyContent="space-between" alignItems="center" cursor="pointer">
                                                <Checkbox.Root
                                                    checked={assigned}
                                                    onCheckedChange={() => assigned ? removeAction(member) : addAction(member)}
                                                    colorPalette="blue"
                                                    size="sm"
                                                >
                                                    <Checkbox.HiddenInput />
                                                    <Checkbox.Control />
                                                    <Checkbox.Label>
                                                        <Flex gap="8px" alignItems="center" width="100%">
                                                            <Avatar.Root size="xs" boxSize="24px">
                                                                <Avatar.Fallback name={member.name} />
                                                                <Avatar.Image src={member.avatar} />
                                                            </Avatar.Root>
                                                            <Text
                                                                fontSize="14px"
                                                                fontWeight="400"
                                                                color="var(--zenboards-font-color)"
                                                            >
                                                                {member.name}
                                                            </Text>
                                                        </Flex>
                                                    </Checkbox.Label>
                                                </Checkbox.Root>
                                            </Flex>
                                        );
                                    }) : (
                                    <Text fontSize="14px" fontWeight="400" color="var(--zenboards-font-color)">
                                        {__("No members found", "zenboards")}
                                    </Text>
                                )}
                        </Flex>
                    )}
                </Flex>
            )}
        </Box>
    );
};

export default SelectAndAddMembers;
