import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, Box, Button, Checkbox, Flex, Icon, Input, Separator, Skeleton, Text } from '@chakra-ui/react';
//icons
import { CiSearch } from "react-icons/ci";
import { useClickOutside } from '@ZBHooks/index';
import { useDispatch, useSelector } from 'react-redux';
import { MdPersonAddAlt1 } from 'react-icons/md';
import { getAllUsers } from '@ZBRedux/slices/settingSlice/settingSlice';
import { getProjectMembers } from '@ZBRedux/slices/projectSlice/projectSlice';

const SelectAndAddMembers = ({
    members = [],
    assignees = [],
    loading = false,
    addAction = () => { },
    removeAction = () => { },
    suffix = 'board-card',
    btnTitle = __('Add member', 'zenboards'),
    btnIcon = MdPersonAddAlt1,
    btnStyles,
    height,
    margin,
    projectID
}) => {
    const dispatch = useDispatch();
	const users = useSelector(state => state.settings.users);
	const {projectMembers} = useSelector(state => state.projects);
    const containerRef = useRef(null);
    const [open, setOpen] = useState(false);
    useClickOutside(containerRef, () => setOpen(false));
    const [searchQuery, setSearchQuery] = useState("");
    const [totalWPUsers, setTotalWPUsers] = useState(members ?? []);
    console.log({totalWPUsers});
    useEffect(() => {
        const loadData = () => {
            if(projectMembers[projectID] && projectMembers[projectID]?.length) {
                const filteredUsers = projectMembers[projectID]?.map((userItem) => ({
                    id: userItem?.user_id,
                    name: userItem?.user.username,
                    avatar: userItem?.user.avatar
                }));
                setTotalWPUsers(filteredUsers);
                console.log({filteredUsers, projectMembers});
            }
        };
        // if(!users?.length) {
        // }
        loadData();
        console.log("called");
    }, [open, projectMembers]);

    const isAssigned = (memberId) => {
        return assignees.some(assignee => Number(assignee.id) === Number(memberId));
    };

    return (
        <Box position={'relative'} height={height} margin={margin}>
            <Button
                aria-label="Member"
                variant="outline"
                size="xs"
                color="var(--zenboards-font-color)"
                borderRadius="4px"
                border="none"
                width="100%"
                height="auto"
                minWidth="auto"
                padding={0}
                justifyContent="flex-start"
                onClick={() => setOpen(true)}
                {...btnStyles}
            >
                {btnIcon && <Icon as={btnIcon} />} {btnTitle}
            </Button>

            {open && (
                <Flex
                    flexDirection="column"
                    width="230px"
                    borderRadius="4px"
                    position="absolute"
                    top='24px'
                    left='0px'
                    zIndex="9999"
                    bg="#FFF"
                    boxShadow="var(--zenboards-box-shadow)"
                    border="1px solid var(--zenboards-border-color)"
                    onClick={(e) => e.stopPropagation()}
                    ref={containerRef}
                >
                    <Box
                        width="100%"
                        border="1px solid var(--zenboards-border-color)"
                        display="flex"
                        alignItems="center"
                        borderRadius="4px"
                        onClick={(e) => e.stopPropagation()}
                        height="40px"
                    // margin="8px auto"
                    >
                        <Icon as={CiSearch} ml={2} boxSize="16px" />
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
                        <Skeleton />
                    ) : (
                        <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" padding="6px 12px" onClick={(e) => e.stopPropagation()}
                            css={{
                                '&::-webkit-scrollbar': {
                                    width: '8px',
                                },
                                '&::-webkit-scrollbar-track': {
                                    width: '6px',
                                },
                                '&::-webkit-scrollbar-thumb': {
                                    background: "#CBD1D7",
                                    borderRadius: '9999px',
                                },
                            }}
                        >
                            <Text fontSize="12px" fontWeight="400" color="var(--zenboards-font-black)" mb={2}>
                                {__("Assignees", "zenboards")}
                            </Text>
                            {totalWPUsers?.length > 0 ?
                                totalWPUsers?.filter((user) => user?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
                                    .map((member) => {
                                        const assigned = isAssigned(member.id);
                                        return (
                                            <Flex key={member.id} width="100%" justifyContent="space-between" alignItems="flex-start" direction="column">
                                                <Checkbox.Root
                                                    checked={assigned}
                                                    onCheckedChange={() => assigned ? removeAction(member) : addAction(member)}
                                                    colorPalette="blue"
                                                    size="sm"
                                                >
                                                    <Checkbox.HiddenInput />
                                                    <Checkbox.Control />
                                                    <Checkbox.Label cursor="pointer">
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
