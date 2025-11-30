import React from 'react';
import {
    Text, Flex, Input, Drawer, Button, Portal, CloseButton, Avatar, InputGroup, Box, HStack, RadioGroup
} from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { CiSearch } from 'react-icons/ci';
import { IoClose } from 'react-icons/io5';
import { cancelSm } from '../../../../assets/scss/chakra';

const AddMemberToProjectDrawer = ({
    drawerOpen,
    setDrawerOpen,
    search,
    setSearch,
    filteredUsers,
    displayedMembers,
    handleAddMemberToProject,
    roleSelect,
    searchSelectedMembers,
    setSearchSelectedMembers,
    addRole,
    handleRemoveMember,
    handleAddMember,
    setAddRole,
    handleRoleChange
}) => {
    const { values } = useFormikContext();

    return (
        <Drawer.Root
            open={drawerOpen}
            onOpenChange={() => setDrawerOpen(!drawerOpen)}
            size="md"
        >
            <Portal>
                <Drawer.Backdrop bg="rgba(41, 42, 46, 0.28)" />
                <Drawer.Positioner style={{ zIndex: 9999 }}>
                    <Drawer.Content>
                        <Drawer.Header borderBottom="1px solid var(--zenboards-border-color)" p="16px 24px">
                            <Text
                                fontSize="sm"
                                fontWeight="semibold"
                                lineHeight="28px"
                            >
                                {__('Project members', 'zenboards')}
                            </Text>
                        </Drawer.Header>

                        <Drawer.Body p={6}>
                            <Flex flexDirection="column" gap="16px" width="100%" overflowY="auto">
                                <Flex flexDirection="column" gap="8px">
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                        {__('Add Members', 'zenboards')}
                                    </Text>
                                    <Text fontSize="14px" fontWeight="400" lineHeight="16px" color="var(--zenboards-font-color)">
                                        {__('Search among the users of this WordPress site.', 'zenboards')}
                                    </Text>
                                </Flex>

                                <InputGroup startElement={<CiSearch />}>
                                    <Input
                                        placeholder={__('Type name to search...', 'zenboards')}
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        size="sm"
                                    />
                                </InputGroup>

                                {/* Search Results Dropdown */}
                                {search && filteredUsers.length > 0 && (
                                    <Flex
                                        flexDirection="column"
                                        overflowY="auto"
                                        border="1px solid var(--zenboards-border-color)"
                                        bg="white"
                                    >
                                        {filteredUsers.map((user) => (
                                            <Flex
                                                key={user.id}
                                                align="center"
                                                justify="space-between"
                                                p={3}
                                                gap={3}
                                                border="1px solid var(--zenboards-border-color)"
                                                borderColor="gray.100"
                                                _last={{ borderBottom: 'none' }}
                                                cursor="pointer"
                                                _hover={{ bg: 'var(--zenboards-secondary-color' }}
                                                borderRadius="4px"
                                            >
                                                <Flex
                                                    align="center"
                                                    gap={2}
                                                    flex="1"
                                                    onClick={() => handleAddMember(user)}
                                                >
                                                    <Avatar.Root boxSize="24px">
                                                        <Avatar.Fallback name={user.name} />
                                                        <Avatar.Image src={user.avatar} boxSize="24px" />
                                                    </Avatar.Root>
                                                    <Box>
                                                        <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">{user?.name}</Text>
                                                        <Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--zenboards-font-color)">
                                                            {user?.email}
                                                        </Text>
                                                    </Box>
                                                </Flex>

                                                <RadioGroup.Root
                                                    value={addRole}
                                                    onValueChange={(details) => setAddRole(details.value)}
                                                    colorPalette="blue"
                                                    size="sm"
                                                >
                                                    <HStack gap="4">
                                                        {roleSelect.map((role) => (
                                                            <RadioGroup.Item key={role.value} value={role.value}>
                                                                <RadioGroup.ItemHiddenInput />
                                                                <RadioGroup.ItemIndicator />
                                                                <RadioGroup.ItemText fontSize="sm">
                                                                    {role.label}
                                                                </RadioGroup.ItemText>
                                                            </RadioGroup.Item>
                                                        ))}
                                                    </HStack>
                                                </RadioGroup.Root>
                                            </Flex>
                                        ))}
                                    </Flex>
                                )}

                                {search && filteredUsers.length === 0 && (
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)" textAlign="center" py={2}>
                                        {__('No users found', 'zenboards')}
                                    </Text>
                                )}

                                {/* Selected Members Section */}
                                {(values.selectedMembers || []).length > 0 && (
                                    <Flex flexDirection="column" gap="8px">
                                        <Flex justifyContent="space-between" alignItems="center">
                                            <Text fontWeight="500" fontSize="14px">
                                                {__('Selected Members', 'zenboards')} ({(values.selectedMembers || []).length})
                                            </Text>
                                            <InputGroup startElement={<CiSearch />} width="50%">
                                                <Input
                                                    placeholder={__('Search members', 'zenboards')}
                                                    value={searchSelectedMembers}
                                                    onChange={(e) => setSearchSelectedMembers(e.target.value)}
                                                    size="sm"
                                                />
                                            </InputGroup>
                                        </Flex>

                                        <Flex flexDirection="column" gap="8px" maxHeight="400px" overflowY="auto">
                                            {displayedMembers.map((member) => (
                                                <Flex align="center" gap={2} key={member?.id}>
                                                    <Flex
                                                        align="center"
                                                        justify="space-between"
                                                        p={3}
                                                        border="1px solid var(--zenboards-border-color)"
                                                        borderRadius="4px"
                                                        bg="white"
                                                        gap={3}
                                                        flex="1"
                                                    >
                                                        <Flex align="center" gap={3} flex="1">
                                                            <Avatar.Root boxSize="24px">
                                                                <Avatar.Fallback name={member?.name} />
                                                                <Avatar.Image src={member?.avatar} boxSize="24px" />
                                                            </Avatar.Root>
                                                            <Box>
                                                                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">{member?.name}</Text>
                                                                <Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--zenboards-font-color)">
                                                                    {member?.email}
                                                                </Text>
                                                            </Box>
                                                        </Flex>

                                                        <RadioGroup.Root
                                                            value={member?.role}
                                                            onValueChange={(details) => handleRoleChange(member?.id, details.value)}
                                                            colorPalette="blue"
                                                            size="sm"
                                                        >
                                                            <HStack gap="4">
                                                                {roleSelect.map((role) => (
                                                                    <RadioGroup.Item key={role.value} value={role.value}>
                                                                        <RadioGroup.ItemHiddenInput />
                                                                        <RadioGroup.ItemIndicator />
                                                                        <RadioGroup.ItemText fontSize="sm">
                                                                            {role.label}
                                                                        </RadioGroup.ItemText>
                                                                    </RadioGroup.Item>
                                                                ))}
                                                            </HStack>
                                                        </RadioGroup.Root>
                                                    </Flex>

                                                    <Button
                                                        {...cancelSm}
                                                        onClick={() => handleRemoveMember(member?.id)}
                                                    >
                                                        <IoClose />
                                                    </Button>
                                                </Flex>
                                            ))}
                                        </Flex>
                                    </Flex>
                                )}

                                {(values.selectedMembers || []).length === 0 && (
                                    <Flex
                                        justifyContent="center"
                                        alignItems="center"
                                        py={8}
                                        borderWidth="1px"
                                        borderRadius="md"
                                        borderStyle="dashed"
                                    >
                                        <Text fontSize="sm" color="gray.500">
                                            {__('No members added yet. Search above to add members.', 'zenboards')}
                                        </Text>
                                    </Flex>
                                )}
                            </Flex>
                        </Drawer.Body>

                        <Drawer.CloseTrigger asChild>
                            <CloseButton size="xs" top="12px" right="24px" />
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};

export default AddMemberToProjectDrawer;
