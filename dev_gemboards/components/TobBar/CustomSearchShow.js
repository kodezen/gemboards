import React from 'react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { AvatarFallback, AvatarImage, AvatarRoot, Button, Flex, Spinner, Text } from '@chakra-ui/react';
import { addMemberToBoard } from '@GemBoardsRedux/slices/BoardSlice/boardMember/boardMember';
import { RiCloseLargeLine } from "react-icons/ri";

const CustomSearchShow = ({ isOpen, setIsOpen, loading }) => {
    const users = useSelector((state) => state.users);
    const {data} = useSelector((state) => state.boards);

    const dispatch = useDispatch();

    return (

        <Flex flexDirection="column" gap="12px" width="390px" borderRadius="4px" padding="12px" bg="#FFF" boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.30), 0px 2px 4px 0px rgba(20, 26, 36, 0.10)" position="absolute" top={users?.data?.length > 0 ? "114px" : "98px"} zIndex="9999" left="50%" transform="translate(-50%, -50%)">


            <Flex gap="12px" alignItems="center" justifyContent="space-between" width="100%">
                <Text fontSize="14px" fontWeight="600">{__("Add Members", "gemboards")}</Text>
                <Button variant="ghost" padding="2px" size="xs" onClick={() => setIsOpen(false)}>
                    <RiCloseLargeLine />
                </Button>
            </Flex>

            {loading ? <Spinner /> : (
                <Flex flexDirection="column" gap="8px" width="100%" maxHeight="236px" overflowY="auto" alignItems="center">
                    {users?.data?.length > 0 ? users?.data.map((user) => (
                        <Flex key={user.ID} alignItems="center" justifyContent="space-between" width="100%">
                            <Flex gap="8px" alignItems="center" cursor="pointer">
                                <AvatarRoot size="xs">
                                    <AvatarFallback name={user.name} />
                                    <AvatarImage src={user.avatar} />
                                </AvatarRoot>
                                <Text fontSize="14px" fontWeight="500">{user.name}</Text>
                            </Flex>
                            <Button size="xs" variant="solid" bg="var(--gemboards-primary-color)"
                            onClick={() => {
                                dispatch(addMemberToBoard({
                                    board_id: data[0]?.board_id,
                                    user_id: user.ID,
                                }));
                                setIsOpen(false);
                            }}
                            >
                                {__("Add", "gemboards")}
                            </Button>
                        </Flex>
                    )) : (
                        <Text fontSize="16px" fontWeight="500">{__("No users found", "gemboards")}</Text>
                    )}
                </Flex>
            )}

        </Flex>
    );
};

export default CustomSearchShow;