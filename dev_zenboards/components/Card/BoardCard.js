import React, { use, useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, AvatarGroup, Box, Button, Flex, Tag, Text } from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { deleteBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import ZMenu from '@ZComponents/Menu';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { getUser } from '@ZRedux/slices/userSlice/userSlice';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

const BoardCard = ({
    tag = __('Kanaban', 'zenboards'),
    title = __('Design Team', 'zenboards'),
    description = __('Lorem ipsum dolor', 'zenboards'),
    memberLimit = 100,
    memberCount = 10,
    members = [],
    id = 0,
    setId = () => { },
    onClick = () => { },
    setOpenDrawer = () => { }
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetchedMembers, setFetchedMembers] = useState([]);

    const dispatch = useDispatch();

    const handleDelete = (ID) => {
        dispatch(deleteBoard(ID))
    }

    useEffect(() => {
        if (searchQuery) {
            setLoading(true);
            dispatch(getUser({ email: searchQuery }))
                .then(({ payload }) => {
                    if (payload?.ID || payload?.id) {   
                        setFetchedMembers([payload]);
                    }
                })
                .finally(() => setLoading(false));
        }
    }, [searchQuery])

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
            boxShadow='var(--zenboards-box-shadow)'
            onClick={onClick}
            width="324px"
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
                        color="Var(--zenboards-text-color)"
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
                                label: __('Update', 'zenboards'),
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
                                label: __('Delete', 'zenboards'),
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
                <AvatarGroup gap="0" spaceX="-3" size="xs" onClick={(e) => e.stopPropagation()}>
                    {members.length > 0 ? members.map((member, index) => (
                        <Avatar.Root key={member.id}>
                            <Avatar.Fallback name={member.name} />
                            <Avatar.Image src={member.avatar} />
                        </Avatar.Root>
                    )) : (
                        <Avatar.Root onClick={() => setIsOpen(true)}>
                            <Avatar.Fallback name="+" />
                            <Avatar.Image src="" />
                        </Avatar.Root>
                    )}
                </AvatarGroup>

                <Text fontSize="16px" fontWeight="500" color="gray.800">{memberCount} / {memberLimit}</Text>
            </Box>
            {isOpen && <SelectAndAddMembers
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                suffix='board-card'
                setSearchQuery={setSearchQuery}
                loading={loading}
                members={fetchedMembers}
                addAction={handleAddMember}
            />}

        </Box>
    );
};

export default BoardCard;
