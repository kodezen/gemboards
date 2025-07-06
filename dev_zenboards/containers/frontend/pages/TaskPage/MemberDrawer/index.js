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
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getAllWpUsers } from '@ZRedux/slices/BoardSlice/BoardSlice';
import AddMemberDropdown from './AddMemberDropdown';
import { removeMemberFromBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';


const roleOptions = [
    { label: __("Make Member", "zenboards"), value: "member" },
    { label: __("Make Manager", "zenboards"), value: "manager" },
    { label: __("Make Editor", "zenboards"), value: "Editor" },
    { label: __("Remove From Board", "zenboards"), value: "remove_from_board" , isDanger: true, },
];


const MembersDrawer = ({
    open,
    onClose,
    boardId,
    assignedMember
}) => {
    const [totalWPUsers, setTotalWPUsers] = useState([]);
    const [filteredAddMembers, setFilteredAddMembers] = useState([]);
    const [filteredAssignedMembers, setFilteredAssignedMembers] = useState([]);
    const [search, setSearch] = useState("");
    const [searchAssignedMember, setSearchAssignedMember] = useState("");
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        if (search) {
            setLoading(true);
            setIsOpen(true);
            const filteredUsers = totalWPUsers.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()));
            setFilteredAddMembers(filteredUsers);
            setLoading(false);
        } else setIsOpen(false);
    }, [search])

    useEffect(() => {
        const loadData = () => {
            dispatch(getAllWpUsers()).then(({ payload }) => {
                const filteredUsers = payload.map((user) => ({
                    id: user.id,
                    name: user.name,
                    avatar: user.avatar_urls['96']
                }));
                setTotalWPUsers(filteredUsers);
            })
        };
        loadData();
    }, []);
    useEffect(() => {
        if (assignedMember?.length > 0) {
            setFilteredAssignedMembers(assignedMember?.filter(member =>
                member?.name.toLowerCase().includes(searchAssignedMember.toLowerCase())
            ));
        }
    }, [searchAssignedMember, assignedMember]);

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
                        {__('Add Members', 'zenboards')}
                    </Text>
                    <Text fontSize="sm">
                        {__(' This will search among the users of this WordPress site.', 'zenboards')}
                    </Text>
                </Flex>
                <Flex gap="8px">
                    <Input
                        placeholder="Type name"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Button
                        bg="var(--zenboards-primary-color)">
                        {__('Add Members', 'zenboards')}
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
                        <Input
                            width="100%"
                            placeholder="Search members"
                            value={searchAssignedMember}
                            onChange={(e) => {
                                setSearchAssignedMember(e.currentTarget.value)
                            }}

                        />
                    </InputGroup>
                </Flex>

                {
                    (searchAssignedMember ? filteredAssignedMembers : assignedMember)?.map((member) => (
                        <Flex
                            key={member.id}
                            align="center"
                            justify="space-between"
                            p={3}
                            borderWidth="1px"
                            borderRadius="md"
                            mb={3}
                        >
                            <Flex align="center" gap={3}>
                                <Avatar.Root>
                                    <Avatar.Fallback name={member.name} />
                                    <Avatar.Image src={member.avatar} />
                                </Avatar.Root>
                                <Box>
                                    <Text fontWeight="medium">{member.name}</Text>
                                    <Text fontSize="sm" color="gray.500">
                                        {member.email || 'email@example.com'}
                                    </Text>
                                </Box>
                            </Flex>
                            <Dropdown
                                placeholder='Select'
                                options={roleOptions}
                                isMulti={false}
                                defaultValue={member?.role}
                                onChange={(selectedOption) => {
                                    if (selectedOption === 'remove_from_board') {
                                        dispatch(removeMemberFromBoard({
                                            board_id: boardId,
                                            user_id: member.id
                                        }));
                                    }
                                }}
                            />
                        </Flex>
                    ))
                }

            </Flex>

            {isOpen && <AddMemberDropdown setIsOpen={setIsOpen} isLoading={loading} members={filteredAddMembers} boardId={boardId} />}

        </ZbDrawer>
    );
};

export default MembersDrawer;