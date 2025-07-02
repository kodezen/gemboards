import {
    Avatar,
    Box,
    Button,
    Flex,
    Input,
    Switch,
    Text,
    InputGroup
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZbDrawer from '@ZComponents/Drawer';
import Dropdown from '@ZComponents/Dropdown';
import { SearchIcon } from '../../../../../../assets/StaticIcons';
import React, { useState } from 'react';

const members = [
    {
        name: "Tushar Imran",
        email: "tushar_imran@gmail.com",
        avatar: "",
        role: "manager"
    },
    {
        name: "Sajal Ahmed",
        email: "sajal_ahmed@gmail.com",
        avatar: "",
        role: 'manager'
    },
    {
        name: "Fahim Hasan",
        email: "hasan.fahim@gmail.com",
        avatar: "",
    },
];


const roleOptions = [
    { label: __("Make Member", "zenboards"), value: "member" },
    { label: __("Make Manager", "zenboards"), value: "manager" },
    { label: __("Make Editor", "zenboards"), value: "Editor" },
    { label: __("Remove From Board", "zenboards"), value: "remove_from_board" },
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
            <Flex flexDirection="column" gap="12px" width="100%">
                <Flex flexDirection="column" gap="4px">
                    <Text fontWeight="bold">
                        {__('Add Members:', 'zenboards')}
                    </Text>
                    <Text fontSize="sm">
                        {__(' This will search among the users of this WordPress site.', 'zenboards')}
                    </Text>
                </Flex>
                <Flex gap="8px">
                    <Input
                        placeholder="Type name or email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Button
                        bg="var(--zenboards-primary-color)">
                        {__('Add Members:', 'zenboards')}
                    </Button>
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

                <Flex justifyContent="space-between" alignItems="center" width="100%">
                    <Text fontWeight="bold">
                        {__('Boards Members :', 'zenboards')}
                    </Text>
                    <InputGroup startElement={<SearchIcon />} width="40%">
                        <Input width="100%" placeholder="Search members" />
                    </InputGroup>
                </Flex>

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
                            defaultValue={member?.role}

                        />
                    </Flex>
                ))}
            </Flex>
        </ZbDrawer>
    );
};

export default MembersDrawer;