import React from 'react';
import { Button, Dialog, Portal, Separator, Fieldset, Flex, Text, Avatar, CloseButton, Table, Box } from '@chakra-ui/react';
import Select from 'react-select';
import { __ } from '@wordpress/i18n';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { promoteToAdmin, updateUserRole } from '@ZRedux/slices/userSlice/userSlice';

// Static boards to match the screenshot
const STATIC_BOARDS = [
  { board: 'Dev Team', type: 'Docs', role: 'member' },
  { board: 'Graphics Design', type: 'Kanban', role: 'manager' },
  { board: 'Dev Team', type: 'Scrum', role: 'guest' },
];

const ROLE_OPTIONS = [
  { label: __('Manager', 'text-domain'), value: 'manager' },
  { label: __('Member', 'text-domain'), value: 'member' },
  { label: __('Guest', 'text-domain'), value: 'guest' },
];
// react-select styles to visually match the screenshot
const roleSelectStyles = {
  container: (base) => ({ ...base, width: 160 }),
  control: (base) => ({
    ...base,
    minHeight: 36,
    height: 36,
    borderColor: '#CBD1D7',
    boxShadow: 'none',
    ':hover': { borderColor: '#CBD1D7' },
    borderRadius: 6,
  }),
  valueContainer: (base) => ({ ...base, padding: '2px 8px' }),
  indicatorsContainer: (base) => ({ ...base, height: 36 }),
  indicatorSeparator: () => ({ display: 'none' }),
  menu: (base) => ({ ...base, zIndex: 10 }),
  option: (base, state) => ({
    ...base,
    fontSize: 14,
    backgroundColor: state.isFocused ? '#F1F5F9' : '#fff',
    color: '#111827',
  }),
};

const UserDialog = ({ isOpen = false, mode = 'manage', dialogOpen = { isShow: false, data: null }, setDialogOpen = () => { }, user = null }) => {
  const title = 'Manage permission';
   const [roles, setRoles] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.projects) {
      setRoles(
        user.projects.map((p) => ({
          permission_id: p.permission_id,
          role: p.role,
        }))
      );
    }
  }, [user]);

  const handleRoleChange = (index, newRole) => {
    setRoles((prev) =>
      prev.map((r, i) => (i === index ? { ...r, role: newRole } : r))
    );
  };

  const handleUpdateUserRole = () => {
    if (user?.id && roles.length > 0) {
      dispatch(
        updateUserRole({
          userId: parseInt(user.id),
          permissions: roles,
        })
      );
    }
  };

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(p) => {
        const open = typeof p === 'boolean' ? p : p?.open;
        if (!open) setDialogOpen(false);
      }}
      placement="center"
      motionPreset="slide-in-bottom"
      size="lg"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontSize="18px" fontWeight="600">{title}</Dialog.Title>
            </Dialog.Header>

            <Separator />

            <Dialog.Body p={6}>
              <Fieldset.Root size="lg">
                <Fieldset.Content gap={0}>
                  {/* Person row + admin button */}
                  <Flex align="center" justify="space-between" mb="24px">
                    <Flex gap="10px" align="center">
                      <Avatar.Root size="sm">
                        <Avatar.Fallback />
                        <Avatar.Image src={user?.avatar_url || '/assets/images/avatar_placeholder.png'} rounded="full" />
                      </Avatar.Root>
                      <Flex direction="column">
                        <Text fontWeight="semibold">{user ? `${user.first_name} ${user.last_name}` : '—'}</Text>
                        <Text fontSize="sm" color="#738496">{user?.email || '—'}</Text>
                      </Flex>
                    </Flex>
                    <Button
                      onClick={()=> {
                        dispatch(promoteToAdmin({user_id : user?.id}))
                      }}
                      background="#2A3BEE"
                      disabled={user?.zenboard_admin}
                    >
                      {__('Promote to ZenBoard admin', 'zenboards')}
                    </Button>
                  </Flex>

                  {/* Permission Table */}
                  <Box border="1px solid #E0E4E8" borderRadius="6px">
                    <Table.Root>
                      <Table.Header>
                        <Table.Row bg="var(--zenboards-secondary-color)">
                          <Table.ColumnHeader width="40%" fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">Board</Table.ColumnHeader>
                          <Table.ColumnHeader width="40%" fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">Type</Table.ColumnHeader>
                          <Table.ColumnHeader width="20%" fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">Role</Table.ColumnHeader>
                        </Table.Row>
                      </Table.Header>

                      <Table.Body>
                        {user?.projects.map((row, i) => (
                          <Table.Row key={i}>
                            <Table.Cell fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)"> {row.title} </Table.Cell>
                            <Table.Cell fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)"> {row?.title} </Table.Cell>
                            <Table.Cell>
                              <Flex width="115px">
                                <Select
                                  defaultValue={{ value: row.role, label: row.role }}
                                  options={ROLE_OPTIONS}
                                  styles={roleSelectStyles}
                                  isSearchable={false}
                                  onChange={(e) => handleRoleChange(i, e.value)}
                                />
                              </Flex>
                            </Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Root>
                  </Box>
                </Fieldset.Content>
              </Fieldset.Root>
            </Dialog.Body>

            <Dialog.Footer borderTop="1px solid var(--zenboards-border-color)" padding="16px 24px">
              <Button size="sm" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button size="sm" background="#2A3BEE" onClick={handleUpdateUserRole}>{__('Save changes', 'zenboards')}</Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default UserDialog;
