import React, { useState } from 'react';
import {
  Button,
  Flex,
  Icon,
  Input,
  Table,
  Text,
  ButtonGroup,
  IconButton,
  Pagination,
  Dialog,
  Portal,
  Box,
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { FiTrash2 } from 'react-icons/fi';
import { IoIosSearch } from 'react-icons/io';
import { IoFilter } from 'react-icons/io5';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import ZenTopBar from '@GemBoardsComponents/ZenTopBar';
import ZBLabel from '@GemBoardsComponents/Chakra/Label/ZBLabel';
import { settingsContent } from '../../../../../../../assets/scss/chakra';
import UserRow from './components/UserRow';
import UserDialog from './components/UserDialog';
import ReactModal from '@GemBoardsComponents/Modal/ReactModal';
import { useDispatch, useSelector } from 'react-redux';

const DUMMY_USERS = [
  {
    user_id: 1,
    name: "Project Proposal",
    type: "File",
    date: "2025-09-01",
    first_name: "Sarah",
    last_name: "Rahman",
    avatar_url: "/assets/images/avatar_placeholder.png",
  },
  {
    user_id: 2,
    name: "Design Mockup",
    type: "Folder",
    date: "2025-08-28",
    first_name: "Rahim",
    last_name: "Uddin",
    avatar_url: "/assets/images/avatar_placeholder.png",
  },
  {
    user_id: 3,
    name: "Meeting Notes",
    type: "File",
    date: "2025-08-22",
    first_name: "Nabila",
    last_name: "Hassan",
    avatar_url: "/assets/images/avatar_placeholder.png",
  },
  {
    user_id: 4,
    name: "Plugin Development",
    type: "Folder",
    date: "2025-08-18",
    first_name: "Hasib",
    last_name: "Khan",
    avatar_url: "/assets/images/avatar_placeholder.png",
  },
];


const Trash = () => {
  // const users = DUMMY_USERS;
  // const totalUsers = users.length;
  // const perPageUsers = 10;
  // const currentPage = 1;
  const [dialogOpen, setDialogOpen] = useState(false);
  const dispatch = useDispatch();
  const { users, totalUsers, currentPage, perPageUsers } = useSelector((state) => state.settings);


  // NEW: local state to control Manage Permission dialog (static)
  const [permOpen, setPermOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleManagePermission = (user) => {
    setSelectedUser(user);
    setPermOpen(true);
  };

  return (
    <Flex {...settingsContent}>
      <ZenTopBar isStickyScroll={true} title={'Trash'} subtitle={'Manage your personal details'} />

      <ZenTopBar
        title={'Items'}
        titleSize="lg"
        titleWeight="medium"
        subtitle={'Items shown below will be automatically deleted forever after 30 days.'}
        subtitleSize="sm"
        subtitleWeight="normal"
        marginBottom="24px"
        padding="0"
        borderBottomWidth="0"
      />

      <Flex direction="column" border={'1px solid #E0E4E8'} borderRadius="4px" overflow="hidden" w="100%">
        {/* Top actions */}
        <Flex justifyContent="space-between" width="100%" padding="18px" background="white" alignItems="center" flexWrap="wrap">
          <Flex gap="10px">
            <Flex alignItems="center" background="white" position="relative" border="1px" borderColor="gray.200" borderRadius="md">
              <Icon as={IoIosSearch} color="gray.600" size={14} style={{ position: 'absolute', left: '12px' }} />
              <Input placeholder={'Search...'} size="sm" width={['100%', '250px']} paddingLeft={10} defaultValue="" isReadOnly />
            </Flex>

            <Button size="sm" borderColor="#CBD1D7" variant="outline" color="#454F59" isDisabled>
              <IoFilter width="16px" />
              {__('Filter', 'gemboards')}
            </Button>
          </Flex>
          <Button size="sm" marginTop="auto" background="#E2483D" borderRadius={"4px"} onClick={() => setDialogOpen(true)}>
            <FiTrash2 />
            {__('Clear all trash', 'gemboards')}
          </Button>
        </Flex>

        {/* Table */}
        <Table.Root size="sm" marginTop="0" variant="striped">
          <Table.Header background="#F6F7F8" borderTop="1px solid #E0E4E8">
            <Table.Row>
              <Table.ColumnHeader w={'35%'} padding="10px 14px">
                <ZBLabel label={'Name'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'20%'} padding="10px 14px">
                <ZBLabel label={'Type'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'20%'} padding="10px 14px">
                <ZBLabel label={'Deleted on'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'20%'} padding="10px 14px">
                <ZBLabel label={'Deleted by'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'5%'} padding="10px 14px">
                <ZBLabel label={'Action'} color="#586774" />
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {users.length > 0 ? (
              users.map((item, idx) => (
                <UserRow key={idx} index={idx} item={item} onManagePermission={() => handleManagePermission(item)} />
              ))
            ) : (
              <Text padding="14px">{'No data found'}</Text>
            )}
          </Table.Body>
        </Table.Root>

        {/* Pagination */}
        <Pagination.Root
          count={Number(totalUsers) || 0}
          pageSize={Number(perPageUsers) || 10}
          page={Number(currentPage) || 1}
          onPageChange={() => { }}
          borderTop="1px solid var(--gemboards-border-color)"
          padding="16px"
          width="100%"
          display="flex"
          justifyContent="flex-end"
        >
          <ButtonGroup variant="ghost" size="sm">
            <Pagination.PrevTrigger asChild>
              <IconButton aria-label="Previous" isDisabled>
                <LuChevronLeft />
              </IconButton>
            </Pagination.PrevTrigger>

            <Pagination.Items render={(page) => <IconButton variant={{ base: 'ghost', _selected: 'outline' }}>{page.value}</IconButton>} />

            <Pagination.NextTrigger asChild>
              <IconButton aria-label="Next" isDisabled>
                <LuChevronRight />
              </IconButton>
            </Pagination.NextTrigger>
          </ButtonGroup>
        </Pagination.Root>
      </Flex>

      {/* Manage Permission Dialog */}
      <UserDialog isOpen={permOpen} mode={'manage'} dialogOpen={{ isShow: permOpen, data: null }} setDialogOpen={() => setPermOpen(false)} user={selectedUser} />

      {/* Clear All trash Dialog */}
      <ReactModal
        isEnabledHeader={false}
        isOpen={dialogOpen}
        position={"center"}
        size='small'
      >
        <Flex flexDirection='column' alignItems={"center"} gap={"12px"} textAlign="center" paddingTop={"20px"}>
          <Box border={"1px solid #E2483D"} rounded={"full"} padding={"10px"} mb={"10px"} color="#E2483D">
            <FiTrash2 size={"20px"} />
          </Box>
          <Text fontSize="2xl" fontWeight="medium" color={"#141A24"}>Delete all items forever?</Text>
          <Text fontSize="sm" color="#586774">This action cannot be undone.</Text>
        </Flex>
        <Flex justifyContent={"flex-end"} gap={"12px"} paddingTop={"20px"}>
          <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button background={"#E2483D"} onClick={() => setDialogOpen(false)}>Delete All</Button>
        </Flex>
      </ReactModal>
    </Flex>
  );
};

export default Trash;
