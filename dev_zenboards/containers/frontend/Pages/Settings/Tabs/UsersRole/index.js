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
import { IoIosSearch } from 'react-icons/io';
import { IoFilter } from 'react-icons/io5';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import { settingsContent } from '../../../../../../../assets/scss/chakra';
import UserRow from './components/UserRow';
import UserDialog from './components/UserDialog';
import { FiTrash2 } from 'react-icons/fi';
import ReactModal from '@ZBComponents/Modal/ReactModal';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@ZBRedux/slices/settingSlice/settingSlice';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';



const UserRole = () => {
  // const totalUsers = users.length;
  // const perPageUsers = 10;
  // const currentPage = 1;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const params = searchParams.get('search') || ''; 
  const pageParam = Number(searchParams.get('page')) || 1;
  const [page, setPage] = useState(pageParam);
  const dispatch = useDispatch();
  const { users, pagination } = useSelector((state) => state.settings);
  const { total = 0, current_page, per_page = 10 } = pagination;

  // NEW: local state to control Manage Permission dialog (static)
  const [permOpen, setPermOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handlePageChange = (newPage) => {
  setPage(newPage);
  setSearchParams({ page: newPage });
};

useEffect(() => {
  dispatch(getAllUsers(
    { page, perPage: per_page ,search: searchParams,}));
}, [page, per_page,searchParams]);

  const handleManagePermission = (user) => {
    setSelectedUser(user);
    setPermOpen(true);
  };

  const searchHandler = (e) => {
  const searchValue = e.target.value;
  setPage(1);
  setSearchParams(searchValue)
}

  return (
    <Flex {...settingsContent}>
      <ZenTopBar
        isStickyScroll={true}
        title={__('User Role', 'zenboards')}
        subtitle={__('Manage your personal details', 'zenboards')}
      />

      <ZenTopBar
        title={__('User', 'zenboards')}
        titleSize="lg"
        titleWeight="medium"
        subtitle={__('Configure the basic settings for your community', 'zenboards')}
        subtitleSize="sm"
        subtitleWeight="normal"
        marginBottom="24px"
        padding="0"
        borderBottomWidth="0"
      />

      <Flex direction="column" border={'1px solid #E0E4E8'} borderRadius="4px" overflow="hidden" w="100%">
        {/* Top actions */}
        <Flex justifyContent="space-between" width="100%" padding="16px" background="white" alignItems="center" flexWrap="wrap">
          {/* <Flex gap="10px">
            <Flex alignItems="center" background="white" position="relative" border="1px" borderColor="gray.200" borderRadius="md">
              <Icon as={IoIosSearch} color="gray.600" size={14} style={{ position: 'absolute', left: '12px' }} />
              <Input placeholder={'Search...'} size="sm" width={['100%', '250px']} paddingLeft={10} 
              onChange={searchHandler}
              />
            </Flex>

            <Button size="sm" borderColor="#CBD1D7" variant="outline" color="#454F59" isDisabled>
              <IoFilter width="16px" />
              {__('Filter', 'zenboards')}
            </Button>
          </Flex> */}
          {/* <Button size="sm" marginTop="auto" background="#E2483D" borderRadius={"4px"} onClick={() => setDialogOpen(true)}>
            <FiTrash2 />
            {__('Clear all trash', 'zenboards')}
          </Button> */}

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
              <Text fontSize="2xl" fontWeight="medium" color={"#141A24"}>{__('Delete all items forever?' , 'zenboards')}</Text>
              <Text fontSize="sm" color="#586774">{__('This action cannot be undone.' , 'zenboards')}</Text>
            </Flex>
            <Flex justifyContent={"flex-end"} gap={"12px"} paddingTop={"20px"}>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>{__('Cancel' , 'zenboards')}</Button>
              <Button background={"#E2483D"} onClick={() => setDialogOpen(false)}>{__('Delete All' , 'zenboards')}</Button>
            </Flex>
          </ReactModal>
        </Flex>

        {/* Table */}
        <Table.Root size="sm" marginTop="0" variant="striped">
          <Table.Header background="#F6F7F8" borderTop="1px solid #E0E4E8">
            <Table.Row>
              <Table.ColumnHeader w={'30%'} padding="10px 14px">
                <ZBLabel label={'Name'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'65%'} padding="10px 14px">
                <ZBLabel label={'Project/Board'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'5%'} padding="10px 14px">
                <ZBLabel label={'Action'} color="#586774" />
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {users.length > 0 ? (
              users.map((item, idx) => (
                <UserRow key={item.user_id ?? idx} index={idx} item={item} onManagePermission={() => handleManagePermission(item)} />
              ))
            ) : (
              <Text padding="14px">{'No data found'}</Text>
            )}
          </Table.Body>
        </Table.Root>

        {/* Pagination */}
        {/* <Pagination.Root
          count={Number(total) || 0}
          // pageSize={Number(per_page) || 10}
          pageSize={Number(per_page) || 2} 
          page={page}
          // onPageChange={() => { }}
          onPageChange={handlePageChange}
          borderTop="1px solid var(--zenboards-border-color)"
          padding="16px"
          width="100%"
          display="flex"
          justifyContent="flex-end"
        >
          <ButtonGroup variant="ghost" size="sm">
            <Pagination.PrevTrigger asChild>
              <IconButton aria-label="Previous" isDisabled={page === 1}>
                <LuChevronLeft />
              </IconButton>
            </Pagination.PrevTrigger>

            <Pagination.Items render={(pa) => <IconButton variant={{ base: 'ghost', _selected: 'outline' }} 
            onClick={() => setPage(pa.value)}
            >{pa.value}</IconButton>} />

            <Pagination.NextTrigger asChild>
              <IconButton aria-label="Next" isDisabled={page === Math.ceil(total / per_page)}>
                <LuChevronRight />
              </IconButton>
            </Pagination.NextTrigger>
          </ButtonGroup>
        </Pagination.Root> */}
      </Flex>

      {/* Manage Permission Dialog */}
      <UserDialog isOpen={permOpen} mode={'manage'} dialogOpen={{ isShow: permOpen, data: null }} setDialogOpen={() => setPermOpen(false)} user={selectedUser} />
    </Flex>
  );
};

export default UserRole;
