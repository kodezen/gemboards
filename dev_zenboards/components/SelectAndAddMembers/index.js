import React, { useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, Box, Button, Checkbox, Flex, Icon, Input, Separator, Spinner, Text } from '@chakra-ui/react';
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
            // gap="8px"
            width="230px"
            borderRadius="4px"
            position="absolute"
            top={top ? top : renderSwitch()}
            left={left ? left : "164px"}
            zIndex="9999"
            bg="#FFF"
            boxShadow="var(--zenboards-box-shadow)"
            onClick={(e) => e.stopPropagation()}
            ref={containerRef}
        >

            {/* <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="14px" fontWeight="600">{__("Select Members", "zenboards")}</Text>
                <Button variant="ghost" padding="2px" size="xs" onClick={() => setIsOpen(false)}>
                    <RiCloseLargeLine />
                </Button>
            </Flex> */}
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
                {/* <Box ml={3}> */}
                <Icon as={CiSearch} ml={3} boxSize="16px" />
                {/* </Box> */}
                <Input
                    // value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    width="100%"
                    placeholder="Search..."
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

            {/* <Flex flexDirection="column" gap="8px">
                <Text fontSize="14px" fontWeight="600">{headingLabel}</Text>

            </Flex> */}

            {loading ? (
                <Spinner />
            ) : (
                <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" padding="6px 12px" onClick={(e) => e.stopPropagation()}>
                    {nonAssignedMembers.length > 0 ? nonAssignedMembers?.map((member) => (
                        <Flex width="100%" justifyContent="space-between" alignItems="center" cursor="pointer">
                            <Checkbox.Root>
                                <Checkbox.HiddenInput />
                                <Checkbox.Control />
                                <Checkbox.Label>
                                    <Flex gap="8px" onClick={() => addAction(member)} alignItems="center" width="100%">
                                        <Avatar.Root size="xs" key={member.id} boxSize="24px">
                                            <Avatar.Fallback name={member.name} />
                                            <Avatar.Image src={member.avatar} />
                                        </Avatar.Root>
                                        <Text
                                            fontSize="14px"
                                            fontWeight="400"
                                            color="var(--zenboards-font-color)"
                                        >
                                            {__(member.name, "zenboards")}
                                        </Text>
                                    </Flex>
                                </Checkbox.Label>
                            </Checkbox.Root>

                            {isAssigned(member.id) && (
                                <Button _hover={{ bg: "gray.200" }} variant="ghost" padding="2px" size="xs" onClick={() => removeAction(member)}>
                                    <RiCloseLargeLine />
                                </Button>
                            )}
                        </Flex>
                    )) : (
                        <Text fontSize="14px" fontWeight="400" color="var(--zenboards-font-color)">
                            {__("No members found", "zenboards")}
                        </Text>
                    )}
                </Flex>
            )}
        </Flex>
    );
};

export default SelectAndAddMembers;
