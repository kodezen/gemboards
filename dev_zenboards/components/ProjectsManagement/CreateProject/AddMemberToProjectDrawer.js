import React from 'react';
import {
    Text, Flex, Input, Drawer, Button, Portal, CloseButton, Avatar, InputGroup, IconButton, Box
} from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { CiSearch } from 'react-icons/ci';
import { IoClose } from 'react-icons/io5';

const AddMemberToProjectDrawer = ({ drawerOpen, setDrawerOpen, search, setSearch, filteredUsers, displayedMembers, handleAddMemberToProject, roleSelect, searchSelectedMembers, addRole, handleRemoveMember, handleAddMember, setAddRole, }) => {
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
                        <Drawer.Header borderBottom="1px solid var(--zenboards-border-color)">
                            <Text
                                fontSize="sm"
                                fontWeight="semibold"
                                lineHeight="28px"
                            >
                                {__('Project members', 'zenboards')}
                            </Text>
                        </Drawer.Header>

                        <Drawer.Body>
                            <Flex flexDirection="column" gap="16px" width="100%">
                                {/* Add Members Section */}
                                <Flex flexDirection="column" gap="8px">
                                    <Text fontWeight="500" fontSize="14px">
                                        {__('Add Members', 'zenboards')}
                                    </Text>
                                    <Text fontSize="12px" color="#738496">
                                        {__('Search among the users of this WordPress site.', 'zenboards')}
                                    </Text>

                                    <Flex gap={"10px"}>
                                        <InputGroup startElement={<CiSearch />}>
                                            <Input
                                                placeholder={__('Type name to search...', 'zenboards')}
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                size="sm"
                                            />
                                        </InputGroup>
                                        <Select
                                            value={roleSelect?.find(opt => opt.value === addRole)}
                                            placeholder={__('Select Role', 'zenboards')}
                                            options={roleSelect}
                                            isSearchable={true}
                                            onChange={(opt) => setAddRole(opt.value)}
                                        />
                                    </Flex>

                                    {/* Search Results Dropdown */}
                                    {search && filteredUsers.length > 0 && (
                                        <Flex
                                            flexDirection="column"
                                            maxHeight="200px"
                                            overflowY="auto"
                                            borderWidth="1px"
                                            borderRadius="md"
                                            bg="white"
                                        >
                                            {filteredUsers.map((user) => (
                                                <Flex
                                                    key={user.id}
                                                    align="center"
                                                    justify="space-between"
                                                    p={2}
                                                    cursor="pointer"
                                                    _hover={{ bg: 'gray.50' }}
                                                    onClick={() => handleAddMember(user)}
                                                >
                                                    <Flex align="center" gap={2}>
                                                        <Avatar.Root size="sm">
                                                            <Avatar.Fallback name={user.name} />
                                                            <Avatar.Image src={user.avatar} />
                                                        </Avatar.Root>
                                                        <Box>
                                                            <Text fontSize="sm" fontWeight="500">{user.name}</Text>
                                                            <Text fontSize="xs" color="gray.500">{user.email}</Text>
                                                        </Box>
                                                    </Flex>
                                                    <Button size="xs" colorScheme="blue"
                                                        onClick={() => handleAddMemberToProject(user)}
                                                    >
                                                        {__('Add', 'zenboards')}
                                                    </Button>
                                                </Flex>
                                            ))}
                                        </Flex>
                                    )}

                                    {search && filteredUsers.length === 0 && (
                                        <Text fontSize="sm" color="gray.500" textAlign="center" py={2}>
                                            {__('No users found', 'zenboards')}
                                        </Text>
                                    )}
                                </Flex>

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
                                                <Flex
                                                    key={member.id}
                                                    align="center"
                                                    justify="space-between"
                                                    p={3}
                                                    borderWidth="1px"
                                                    borderRadius="md"
                                                    bg="white"
                                                >
                                                    <Flex align="center" gap={3}>
                                                        <Avatar.Root>
                                                            <Avatar.Fallback name={member.name} />
                                                            <Avatar.Image src={member.avatar} />
                                                        </Avatar.Root>
                                                        <Box>
                                                            <Text fontWeight="500" fontSize="sm">{member.name}</Text>
                                                            <Text fontSize="xs" color="gray.500">
                                                                {member.email}
                                                            </Text>
                                                        </Box>
                                                    </Flex>
                                                    <IconButton
                                                        size="sm"
                                                        variant="ghost"
                                                        colorScheme="red"
                                                        onClick={() => handleRemoveMember(member.id)}
                                                    >
                                                        <IoClose />
                                                    </IconButton>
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
                            <CloseButton size="sm" />
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};

export default AddMemberToProjectDrawer;
