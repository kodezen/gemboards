import React from 'react';
import { __ } from '@wordpress/i18n';
import { AvatarFallback, AvatarImage, AvatarRoot, Box, Button, Flex, Input, Spinner, Text } from '@chakra-ui/react';
import { CrossIcon } from '../../../assets/StaticIcons';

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
}) => {

    const isAssigned = (memberId) => {
        return assignees.some(assignee => assignee.id === memberId);
    };


    const renderSwitch = () => {
        switch (suffix) {
            case 'board-card':
                return '350px'
            case 'column-card':
                return '42px';
            case 'task-modal':
                return '156px';
            default:
                return '350px';
        }
    }

    return (
        <Flex
            flexDirection="column"
            gap="8px"
            width="230px"
            borderRadius="8px"
            padding="12px"
            borderWidth="1px"
            position="absolute"
            top={renderSwitch()}
            left={suffix === 'column-card' ? '-9px' : 'unset'}
            zIndex="9999"
            bg="#FFF"
            boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.30), 0px 2px 4px 0px rgba(20, 26, 36, 0.10)"
            onClick={(e) => e.stopPropagation()}
        >

            <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="14px" fontWeight="600">{__("Select Members", "zenboards")}</Text>
                <Button variant="ghost" padding="2px" size="xs" onClick={() => setIsOpen(false)}>
                    <CrossIcon />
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
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="16"
                        viewBox="0 0 17 16"
                        fill="none"
                    >
                        <g opacity="0.7">
                            <path
                                d="M12.0588 7.33325C12.0588 4.75592 9.96948 2.66659 7.39215 2.66659C4.81482 2.66659 2.72548 4.75592 2.72548 7.33325C2.72548 9.91058 4.81482 11.9999 7.39215 11.9999C9.96948 11.9999 12.0588 9.91058 12.0588 7.33325ZM13.3922 7.33325C13.3922 8.7499 12.9001 10.051 12.079 11.0774L14.5302 13.5286C14.7905 13.7889 14.7905 14.2109 14.5302 14.4713C14.2698 14.7316 13.8478 14.7316 13.5875 14.4713L11.1363 12.0201C10.1099 12.8412 8.80879 13.3333 7.39215 13.3333C4.07844 13.3333 1.39215 10.647 1.39215 7.33325C1.39215 4.01954 4.07844 1.33325 7.39215 1.33325C10.7059 1.33325 13.3922 4.01954 13.3922 7.33325Z"
                                fill="#141A24"
                            />
                        </g>
                    </svg>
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
                <Text fontSize="14px" fontWeight="600">{__("Board Members", "zenboards")}</Text>

                {loading ? <Spinner /> :
                    <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" onClick={(e) => e.stopPropagation()}>
                        {members.length > 0 ? members?.map((member) => (
                            <Flex width="100%" justifyContent="space-between" alignItems="center" cursor="pointer" _hover={{ bg: "gray.100" }} padding="4px" borderRadius="4px">
                                <Flex gap="8px"onClick={() => addAction(member)} alignItems="center" width="100%">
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
                                    <CrossIcon />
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
            {/* {assignees.length > 0 &&
                <Flex flexDirection="column" gap="8px">
                    <Text fontSize="14px" fontWeight="600">{__("Board Members", "zenboards")}</Text>
                    <Flex flexDirection="column" gap="4px" maxHeight="236px" overflowY="auto" onClick={(e) => e.stopPropagation()}>
                        {assignees?.map((assign) => (
                            <Flex gap="8px" width="100%" alignItems="center" cursor="pointer" _hover={{ bg: "gray.100" }} padding="4px" borderRadius="4px"
                                onClick={() => addAction(assign)}
                            >
                                <AvatarRoot size="xs" key={assign.id}>
                                    <AvatarFallback name={assign.name} />
                                    <AvatarImage src={assign?.avatar} />
                                </AvatarRoot>
                                <Text
                                    fontSize="14px"
                                    fontWeight="600"
                                    color="#161A1D"
                                >
                                    {__(assign.name, "zenboards")}
                                </Text>
                            </Flex>
                        ))}
                    </Flex>
                </Flex>
            } */}
        </Flex>
    );
};

export default SelectAndAddMembers;