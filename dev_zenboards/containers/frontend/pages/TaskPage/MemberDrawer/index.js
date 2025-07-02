import {
    Avatar,
    Box, Button, Flex, Input, Switch, Text
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZComponents/Drawer';
import Dropdown from '@ZComponents/Dropdown';
import React, { useState } from 'react';

const members = [
    {
        name: "AJDM Jakiur Rahman",
        email: "ajdmjakiurrahman1234@gmail.com",
        avatar: "", // put avatar url if available
    },
    {
        name: "Ahmed Tamjid",
        email: "tamjidhu539@gmail.com",
        avatar: "",
    },
    {
        name: "Fahim Hasan",
        email: "hasan.fahim@gmail.com",
        avatar: "https://i.pravatar.cc/40?img=3",
    },
];


 const roleOptions = [
    { label: __("Member", "zenboards"), value: "member" },
    { label: __("Manager", "zenboards"), value: "manager" },
    { label: __("Editor", "zenboards"), value: "Editor" },
];


const MembersDrawer = ({
    open,
    onClose,
}) => {
    const [search, setSearch] = useState("");
    return (
        <ZbDrawer
            isOpen={open}
            onClose={onClose}
            size="md"
            title={__('Boards Members', 'zenboards')}
            shrinkPageOnOpen={true}
            closeOnInteractOutside={false}
        >
            <Text fontWeight="bold" mb={1}>
                Add Members:
            </Text>
            <Text fontSize="sm" mb={3}>
                This will search among the users of this WordPress site.
            </Text>
            <Flex gap={2} mb={3}>
                <Input
                    placeholder="Type name or email"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Button colorScheme="blue">Add Member</Button>
            </Flex>
            <Switch.Root
                width='100%'
                display="flex"
                alignItems="flex-start"
                justifyContent="space-between" >
                <Switch.HiddenInput />
                <Switch.Label>
                    {__("Grant access with view-only permissions.", 'zenboards')}
                </Switch.Label>
                <Switch.Control />
            </Switch.Root>

            <Flex justify="space-between" align="center" mb={2}>
                <Text fontWeight="bold">Board Members:</Text>
                {/* <InfoIcon color="gray.500" /> */}
            </Flex>

            {/* <InputGroup mb={4}>
                <InputLeftElement pointerEvents="none">
                    <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input placeholder="Search members" />
            </InputGroup> */}

            {members.map((member, index) => (
                <Flex
                    key={index}
                    align="center"
                    justify="space-between"
                    p={3}
                    borderWidth="1px"
                    borderRadius="md"
                    mb={3}
                >
                    <Flex align="center" gap={3}>
                        <Avatar.Root>
                            <Avatar.Fallback
                                name={member.name}
                            />
                            <Avatar.Image
                                src={member.avatar}
                            />
                        </Avatar.Root>
                        <Box>
                            <Text fontWeight="medium">{member.name}</Text>
                            <Text fontSize="sm" color="gray.500">
                                {member.email}
                            </Text>
                        </Box>
                    </Flex>
                    <Dropdown
                        placeholder='Select'
                        options={roleOptions}
                        isMulti={false}
                    />
                </Flex>
            ))}
        </ZbDrawer>
    );
};

export default MembersDrawer;