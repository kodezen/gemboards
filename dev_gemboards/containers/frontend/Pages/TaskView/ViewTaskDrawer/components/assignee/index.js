import { Avatar, AvatarGroup, Button, Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { plugin_root_url } from '@GemBoardsUtils/helper';
import React from 'react';
import { GoPlus } from 'react-icons/go';
import { LuUserRound } from 'react-icons/lu';
import { RiCloseLargeLine } from 'react-icons/ri';
import './styles.scss';

const Assignee = ({
    cardData,
    setOpenAddMembersFromRight,
    setOpenAddMembers,
    removeAction,
}) => {
    return (
        <Flex alignItems="center">
            <Flex gap={2} alignItems="center" minWidth="140px">
                <LuUserRound />
                <Text fontSize="14px" fontWeight="600" color="var(--gemboards-text-color)">
                    {__("Assign", "gemboards")}
                </Text>
            </Flex>

            <AvatarGroup size="xs" stacking="last-on-top">
                {/* Show added assignees here */}
                {cardData?.assignees?.map((item) => (
                    <Avatar.Root size="xs" key={item.name} position="relative" className="gemboards-avatar">
                        <Avatar.Fallback name={item.name} />
                        <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                        <Button
                            position="absolute"
                            top="-3px"
                            left="-3px"
                            bg="white"
                            borderRadius="50%"
                            padding="2px"
                            width={'12px'}
                            minWidth={'12px'}
                            height={'12px'}
                            border={'1px solid var(--gemboards-border-color)'}
                            cursor={'pointer'}
                            className='gemboards-avatar-btn'
                            onClick={() => removeAction(item)}
                        >
                            <Icon as={RiCloseLargeLine} color='red' w={'8px'} height={'8px'} />
                        </Button>
                    </Avatar.Root>
                ))}
                <Avatar.Root size="xs" onClick={() => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) }} cursor="pointer">
                    <Avatar.Fallback>
                        <Icon as={GoPlus} fontSize="20px" />
                    </Avatar.Fallback>
                </Avatar.Root>
            </AvatarGroup>

            {/* <Button
                width="calc(100% - 140px)"
                bg="var(--gemboards-secondary-color)"
                padding="4px"
                justifyContent="flex-start"
                onClick={() => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) }}
            >
                <Box bg="var(--gemboards-border-color)" borderRadius="50%" padding={0} minWidth="30px" height="30px" alignContent="center">
                    <Icon as={IoMdAddCircle} color="var(--gemboards-text-color)" />
                </Box>
            </Button> */}
        </Flex>
    );
};

export default Assignee;