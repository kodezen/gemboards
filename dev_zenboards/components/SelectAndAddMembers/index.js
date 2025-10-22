import React, { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { AvatarFallback, AvatarImage, AvatarRoot, Box, Button, Flex, Input, Spinner, Text } from '@chakra-ui/react';
//icons
import { RiCloseLargeLine } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { useClickOutside } from '@ZBHooks/index';

const SelectAndAddMembers = ({
    members = [],
    assignees = [],
    isOpen = false,
    loading = false,
    setIsOpen,
    addAction = () => { },
    removeAction = () => { },
    setSearchQuery = () => { },
    suffix = 'board-card',
    top,
    left,
}) => {
    const containerRef = useRef(null);
    useClickOutside(containerRef, () => setIsOpen(false));

    const isAssigned = (memberId) => {
        return assignees.some(assignee => assignee.id === memberId);
    };

    const nonAssignedMembers = members.filter(member => !assignees.some(assignee => assignee.id === member.id));

    const isHaveAssigned = members.some(member => assignees.some(assignee => assignee.id === member.id));


    const renderSwitch = () => {
        switch (suffix) {
            case 'board-card':
                return '350px'
            case 'column-card':
                return '42px';
            case 'task-modal':
                return '156px';
            case 'task-modal-right':
                return '220px';
            default:
                return '350px';
        }
    }

    const headingLabel =
        (['task-modal', 'task-modal-right'].includes(suffix) && isHaveAssigned)
            ? __("Card Members", "zenboards")
            : (['task-modal', 'task-modal-right'].includes(suffix))
                ? __("Board Members", "zenboards")
                : (suffix === 'column-card' && isHaveAssigned)
                    ? __("Card Members", "zenboards")
                    : __("Select Users", "zenboards");

    return (
        <Flex
            flexDirection="column"
            gap="8px"
            width="230px"
            borderRadius="4px"
            padding="12px"
            borderWidth="1px"
            position="absolute"
            top={top ? top : renderSwitch()}
            left={left ? left : "164px"}
            zIndex="9999"
            bg="#FFF"
            boxShadow="0 0 1px 0 rgba(20, 26, 36, 0.30), 0 4px 8px 0 rgba(20, 26, 36, 0.10)"
            onClick={(e) => e.stopPropagation()}
            ref={containerRef}
        >

            <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="14px" fontWeight="600">{__("Select Members", "zenboards")}</Text>
                <Button variant="ghost" padding="2px" size="xs" onClick={() => setIsOpen(false)}>
                    <RiCloseLargeLine />
                </Button>
            </Flex>
            <Box
                width="100%"
                border="1px solid"
                borderColor="gray.200"
                display="flex"
                alignItems="center"
                borderRadius="md"
                onClick={(e) => e.stopPropagation()}
            >
                <Box ml={3}>
                    <CiSearch />
                </Box>
                <Input
                    // value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    width="100%"
                    placeholder="Search members"
                    bg="white"
                    border="none"
                    _focus={{
                        outline: "none",
                    }}
                />
            </Box>

            <Flex flexDirection="column" gap="8px">
                <Text fontSize="14px" fontWeight="600">{headingLabel}</Text>

                {loading ? <Spinner /> :
                    <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" onClick={(e) => e.stopPropagation()}>
                        {nonAssignedMembers.length > 0 ? nonAssignedMembers?.map((member) => (
                            <Flex width="100%" justifyContent="space-between" alignItems="center" cursor="pointer" _hover={{ bg: "gray.100" }} padding="4px" borderRadius="4px">
                                <Flex gap="8px" onClick={() => addAction(member)} alignItems="center" width="100%">
                                    <AvatarRoot size="xs" key={member.id}>
                                        <AvatarFallback name={member.name} />
                                        <AvatarImage src={member.avatar} />
                                    </AvatarRoot>
                                    <Text
                                        fontSize="14px"
                                        fontWeight="600"
                                        color="#161A1D"
                                    >
                                        {__(member.name, "zenboards")}
                                    </Text>
                                </Flex>
                                {isAssigned(member.id) && <Button _hover={{ bg: "gray.200" }} variant="ghost" padding="2px" size="xs" onClick={() => removeAction(member)}>
                                    <RiCloseLargeLine />
                                </Button>}
                            </Flex>
                        )) : (
                            <Text fontSize="14px" fontWeight="500" color="#161A1D">
                                {__("No members found", "zenboards")}
                            </Text>
                        )}
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};

export default SelectAndAddMembers;