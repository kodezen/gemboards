import React from 'react';
import { __ } from '@wordpress/i18n';
import { AvatarFallback, AvatarImage, AvatarRoot, Button, Flex, Spinner, Tag, Text } from '@chakra-ui/react';
import { CrossIcon } from '../../../../../../assets/StaticIcons';
import { useDispatch, useSelector } from 'react-redux';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

const AddMemberDropdown = ({
    setIsOpen,
    isLoading = false,
    members = [],
    boardId
}) => {
    const { data } = useSelector(state => state.boards);
    const currentBoard = data.find(board => board.board_id === Number(boardId));

    const isAlreadyAdded = (memberId) => currentBoard.board_assignee.some(member => member.id === memberId);

    const dispatch = useDispatch();

    return (
        <>
            {isLoading ? <Spinner /> : (
                <Flex
                    flexDirection="column"
                    gap="12px" width="91%"
                    padding="12px"
                    borderRadius="4px"
                    bg="#FFF"
                    maxHeight="380px"
                    position="absolute"
                    overflowY="auto"
                    top="180px"
                    zIndex="9999"
                    borderWidth="1px"
                    borderColor="gray.200"
                    boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.30), 0px 2px 4px 0px rgba(20, 26, 36, 0.10)"
                >
                    <Flex justifyContent="space-between" alignItems="center" width="100%">
                        <Text fontSize="14px" fontWeight="600">{__("Found Users", "zenboards")}</Text>
                        <Button variant="ghost" padding="4px" size="xs" onClick={() => setIsOpen(false)}>
                            <CrossIcon />
                        </Button>
                    </Flex>
                    <Flex flexDirection="column" gap="8px" width="100%">
                        {
                            members?.length > 0 ? members?.map((member) => (
                                <Flex
                                    width="100%"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    cursor="pointer"
                                    _hover={{ bg: "gray.100" }}
                                    padding="4px"
                                    borderRadius="4px"
                                >
                                    <Flex
                                        gap="8px"
                                        alignItems="center"
                                        width="100%"
                                        onClick={() => {
                                            dispatch(addMemberToBoard({ board_id: member.board_id, user_id: member.id }));
                                        }}
                                    >
                                        <AvatarRoot size="xs">
                                            <AvatarFallback name={member.name} />
                                            <AvatarImage src={member.avatar} />
                                        </AvatarRoot>
                                        <Text fontSize="14px" fontWeight="500">{member.name}</Text>
                                    </Flex>
                                    {isAlreadyAdded(member.id) && <Tag.Root size="sm" colorPalette="green">
                                        <Tag.Label width="max-content">{__("Already Added", "zenboards")}</Tag.Label>
                                    </Tag.Root>}
                                </Flex>
                            )) : <Text fontSize="14px" fontWeight="500">{__("No user found", "zenboards")}</Text>
                        }
                    </Flex>
                </Flex>
            )}
        </>
    );
};

export default AddMemberDropdown;