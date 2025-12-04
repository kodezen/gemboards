import React, { useState, useEffect } from 'react';
import { Flex, Table, Text, Input, InputGroup, } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import { settingsContent } from '../../../../../../../assets/scss/chakra';
import UserRow from './components/UserRow';
import UserDialog from './components/UserDialog';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@ZBRedux/slices/settingSlice/settingSlice';
import { CiSearch } from 'react-icons/ci';

const UserRole = () => {
  const dispatch = useDispatch();
  const allUsers = useSelector((state) => state.settings.users) || [];
  const [search, setSearch] = useState("");
  const [permOpen, setPermOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    if (!allUsers?.length) {
      dispatch(getAllUsers({ search: '' }));
    }
  }, []);

  const handleManagePermission = (user) => {
    setSelectedUser(user);
    setPermOpen(true);
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    dispatch(getAllUsers({ search: keyword }));
  };

  const usersToRender = search ? allUsers : allUsers.slice(0, 10);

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
        subtitle={__('Configure the basic settings for your projects', 'zenboards')}
        subtitleSize="sm"
        subtitleWeight="normal"
        marginBottom="24px"
        padding="0"
        borderBottomWidth="0"
        rightContent={
          <InputGroup startElement={<CiSearch />} width="40%">
            <Input
              placeholder={__('Type name to search...', 'zenboards')}
              value={search}
              onChange={handleSearchChange}
              size="sm"
            />
          </InputGroup>
        }
      />

      <Flex direction="column" border={'1px solid #E0E4E8'} borderRadius="4px" overflow="hidden" w="100%">
        <Table.Root size="sm" marginTop="0">
          <Table.Header background="var(--zenboards-secondary-color)" borderTop="1px solid var(--zenboards-border-color)">
            <Table.Row>
              <Table.ColumnHeader w={'50%'} padding="10px 14px">
                <ZBLabel label={'Name'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'45%'} padding="10px 14px">
                <ZBLabel label={'Project/Board'} color="#586774" />
              </Table.ColumnHeader>
              <Table.ColumnHeader w={'5%'} padding="10px 14px">
                <ZBLabel label={'Action'} color="#586774" />
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {usersToRender.length > 0 ? (
              usersToRender.map((item, idx) => (
                <UserRow
                  key={item.user_id ?? idx}
                  index={idx}
                  item={item}
                  onManagePermission={() => handleManagePermission(item)}
                />
              ))
            ) : (
              <Table.Row>
                <Table.Cell colSpan={3}>
                  <Text padding="14px" textAlign="center" color="gray.500">
                    {__('No data found', 'zenboards')}
                  </Text>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Root>
      </Flex>

      <UserDialog
        isOpen={permOpen}
        mode={'manage'}
        dialogOpen={{ isShow: permOpen, data: null }}
        setDialogOpen={() => setPermOpen(false)}
        user={selectedUser}
      />
    </Flex>
  );
};

export default UserRole;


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

{/* Top actions */ }
// <Flex justifyContent="space-between" width="100%" padding="16px" background="white" alignItems="center" flexWrap="wrap">
//   {/* <Flex gap="10px">
//     <Flex alignItems="center" background="white" position="relative" border="1px" borderColor="gray.200" borderRadius="md">
//       <Icon as={IoIosSearch} color="gray.600" size={14} style={{ position: 'absolute', left: '12px' }} />
//       <Input placeholder={'Search...'} size="sm" width={['100%', '250px']} paddingLeft={10}
//       onChange={searchHandler}
//       />
//     </Flex>

//     <Button size="sm" borderColor="#CBD1D7" variant="outline" color="#454F59" isDisabled>
//       <IoFilter width="16px" />
//       {__('Filter', 'zenboards')}
//     </Button>
//   </Flex> */}
//   {/* <Button size="sm" marginTop="auto" background="#E2483D" borderRadius={"4px"} onClick={() => setDialogOpen(true)}>
//     <FiTrash2 />
//     {__('Clear all trash', 'zenboards')}
//   </Button> */}

//   <ReactModal
//     isEnabledHeader={false}
//     isOpen={dialogOpen}
//     position={"center"}
//     size='small'
//   >
//     <Flex flexDirection='column' alignItems={"center"} gap={"12px"} textAlign="center" paddingTop={"20px"}>
//       <Box border={"1px solid #E2483D"} rounded={"full"} padding={"10px"} mb={"10px"} color="#E2483D">
//         <FiTrash2 size={"20px"} />
//       </Box>
//       <Text fontSize="2xl" fontWeight="medium" color={"#141A24"}>{__('Delete all items forever?', 'zenboards')}</Text>
//       <Text fontSize="sm" color="#586774">{__('This action cannot be undone.', 'zenboards')}</Text>
//     </Flex>
//     <Flex justifyContent={"flex-end"} gap={"12px"} paddingTop={"20px"}>
//       <Button variant="outline" onClick={() => setDialogOpen(false)}>{__('Cancel', 'zenboards')}</Button>
//       <Button background={"#E2483D"} onClick={() => setDialogOpen(false)}>{__('Delete All', 'zenboards')}</Button>
//     </Flex>
//   </ReactModal>
// </Flex>