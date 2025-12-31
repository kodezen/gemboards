import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Tag, Text } from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { deleteBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import ZMenu from '@GemBoardsComponents/Chakra/GemBoardMenu';
import SelectAndAddMembers from '@GemBoardsComponents/SelectAndAddMembers';
import { addMemberToBoard } from '@GemBoardsRedux/slices/BoardSlice/boardMember/boardMember';
import AvatarGroupList from '@GemBoardsComponents/AvatarGroup';
import { getAllUsers } from '@GemBoardsRedux/slices/settingSlice/settingSlice';

const BoardCard = ({
    tag = __('Kanaban', 'gemboards'),
    title = __('Design Team', 'gemboards'),
    description = __('Lorem ipsum dolor', 'gemboards'),
    memberLimit = 100,
    memberCount = 10,
    members = [],
    id = 0,
    isOpen = false,
    width = "336px",
    setId = () => { },
    onClick = () => { },
    setOpenDrawer = () => { },
    setIsOpen = () => { },
    projectID
}) => {
    const [searchQuery, setSearchQuery] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetchedMembers, setFetchedMembers] = useState([]);
    const [totalWPUsers, setTotalWPUsers] = useState([]);

    const dispatch = useDispatch();

    const handleDelete = (ID) => {
        dispatch(deleteBoard(ID))
    }

    useEffect(() => {
        if (searchQuery) {
            setLoading(true);
            const filteredUsers = totalWPUsers.filter((user) => user.name.toLowerCase().includes(searchQuery.toLowerCase()));
            setFetchedMembers(filteredUsers);
            setLoading(false);
        }
    }, [searchQuery])

    /*
        Todo: call getProjectMembers api if user's not avialable
    */ 

    // useEffect(() => {
    //     const loadData = () => {
    //         dispatch(getAllUsers()).then(({ payload }) => {
    //             const filteredUsers = payload.map((user) => ({
    //                 id: user.id,
    //                 name: user.name,
    //                 avatar: user.avatar_urls['96']
    //             }));
    //             setTotalWPUsers(filteredUsers);
    //         })
    //     };
    //     loadData();
    // }, []);

    const handleAddMember = (member) => {
        if (member?.ID || member?.id) {
            dispatch(addMemberToBoard({ board_id: id, user_id: member?.ID || member?.id }));
        }
    }

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            borderRadius="4px"
            boxShadow='var(--gemboards-box-shadow)'
            onClick={onClick}
            width={width}
            cursor="pointer"
            border="1px solid #CBD1D7"
        >
            <Box
                display="flex"
                flexDirection="row"
                alignItems="start"
                justifyContent="space-between"
                w="100%"
                padding="16px"
            >
                <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                    gap="4px"
                >
                    <Text
                        color="var(--gemboards-text-color)"
                        fontSize="20px"
                        fontWeight="500"
                    >{title}</Text>
                    <Text
                        color="gray.500"
                        fontSize="14px"
                        fontWeight="400"
                    >{description}</Text>
                </Box>

                <Flex
                    gap="8px"
                    alignItems="center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Tag.Root
                        bg="#B270DB"
                        variant="subtle"
                    >
                        <Tag.Label
                            color="#FFF"
                            fontSize="12px"
                            fontWeight="400"
                        >{tag}</Tag.Label>
                    </Tag.Root>

                    <ZMenu
                        items={[
                            {
                                label: __('Update', 'gemboards'),
                                value: 'update',
                                styles: {
                                    fontWeight: '600',
                                },
                                onClick: () => {
                                    setId(id)
                                    setOpenDrawer(true)
                                }
                            },
                            {
                                label: __('Delete', 'gemboards'),
                                value: 'delete',
                                styles: {
                                    color: 'fg.error',
                                    fontWeight: '600',
                                    _hover: {
                                        bg: 'bg.error',
                                        color: 'fg.error',
                                    },
                                },
                                onClick: () => handleDelete(id)
                            },
                        ]}
                    />
                </Flex>
            </Box>

            <Box
                display="flex"
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                w="100%"
                padding="8px 16px"
                borderTop="1px solid #CBD1D7"
            >
                <span onClick={(e) => e.stopPropagation()}>
                    <AvatarGroupList avatars={members} onClick={() => setIsOpen(id)} />
                </span>
                <Text fontSize="16px" fontWeight="500" color="gray.800">{memberCount} / {memberLimit}</Text>
            </Box>

            {isOpen === id && <SelectAndAddMembers
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                suffix='board-card'
                setSearchQuery={setSearchQuery}
                loading={loading}
                members={!searchQuery ? totalWPUsers : fetchedMembers}
                assignees={members}
                addAction={handleAddMember}
                projectID={projectID}
            />}

        </Box>
    );
};

export default BoardCard;
