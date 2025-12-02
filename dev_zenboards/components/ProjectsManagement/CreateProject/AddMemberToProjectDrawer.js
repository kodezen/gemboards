import React from 'react';
import {
    Text, Flex, Input, Drawer, Button, Portal, CloseButton, Avatar, InputGroup, Box,
} from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import { CiSearch } from 'react-icons/ci';
import { IoClose } from 'react-icons/io5';
import { cancelSm } from '../../../../assets/scss/chakra';
import Select from 'react-select';
import { useSelector } from 'react-redux';

const AddMemberToProjectDrawer = ({
    drawerOpen,
    setDrawerOpen,
    search,
    setSearch,
    filteredUsers,
    displayedMembers,
    roleSelect,
    searchSelectedMembers,
    setSearchSelectedMembers,
    addRole,
    handleRemoveMember,
    handleAddMember,
    setAddRole,
    fetchUsers,
    handleRoleChange
}) => {
    const { values } = useFormikContext();
    const users = useSelector(state => state.settings.users)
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
                            <Flex flexDirection="column" gap="16px" width="100%">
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
                                        onChange={(e) => {
                                            setSearch(e.target.value)
                                            fetchUsers(e.target.value)
                                        }}
                                        size="sm"
                                    />
                                </InputGroup>

                                {/* Search Results Dropdown */}
                                {search && (
                                    <Flex
                                        flexDirection="column"
                                        border="1px solid var(--zenboards-border-color)"
                                        bg="white"
                                    >
                                        {/* Todo: fix filter */}
                                        {!!filteredUsers?.length && filteredUsers
                                        // .filter((userItem) => userItem?.user?.username.toLowerCase().includes(searchLower) || userItem?.user?.email.toLowerCase().includes(searchLower))
                                        // {!!users?.length && users
                                        // .filter((userItem) => userItem?.user?.username.toLowerCase().includes(searchLower) || userItem?.user?.email.toLowerCase().includes(searchLower))
                                        .map((user) => (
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
                                                    onClick={() => {handleAddMember(user)
                                                        console.log({user}, "2");
                                                    }}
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

                                                <Select
                                                    value={roleSelect.find(role => role.value === addRole)}
                                                    onChange={(selectedOption) => setAddRole(selectedOption.value)}
                                                    options={roleSelect}
                                                    placeholder={__('Select role', 'zenboards')}
                                                    isSearchable={false}
                                                    classNamePrefix="zenboards-select"
                                                    className="zenboards-select zenboards-select--add-member"
                                                />
                                            </Flex>
                                        ))}
                                    </Flex>
                                )}

                                {search && filteredUsers?.length === 0 && (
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

                                        <Flex flexDirection="column" gap="8px">
                                            {values.selectedMembers.map((member) => (
                                                <Flex align="center" gap={2} key={member?.id}>
                                                    <Flex
                                                        align="center"
                                                        justify="space-between"
                                                        p="12px 4px 12px 12px"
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

                                                        <Select
                                                            value={roleSelect.find(role => role.value === member.role)}
                                                            onChange={(selectedOption) => setAddRole(selectedOption.value)}
                                                            options={roleSelect}
                                                            placeholder={__('Select role', 'zenboards')}
                                                            isSearchable={false}
                                                            classNamePrefix="zenboards-select"
                                                            className="zenboards-select zenboards-select--add-member"
                                                        />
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
