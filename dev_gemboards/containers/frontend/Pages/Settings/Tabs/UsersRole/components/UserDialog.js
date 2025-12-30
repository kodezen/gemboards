import React, { useState, useEffect } from 'react';
import { Button, Dialog, Portal, Separator, Fieldset, Flex, Text, Avatar, CloseButton, Table, Box } from '@chakra-ui/react';
import Select from 'react-select';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import { promoteToAdmin, updateUserRole } from '@GemBoardsRedux/slices/userSlice/userSlice';
import { current_user_can } from '@GemBoardsUtils/helper';

const ROLE_OPTIONS = [
  { label: __('Manager', 'text-domain'), value: 'manager' },
  { label: __('Member', 'text-domain'), value: 'member' },
  { label: __('Guest', 'text-domain'), value: 'guest' },
];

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

const UserDialog = ({
  isOpen = false,
  mode = 'manage',
  dialogOpen = { isShow: false, data: null },
  setDialogOpen = () => {},
  user = null
}) => {
  const title = 'Manage permission';
  const [roles, setRoles] = useState([]);
  const [initialRoles, setInitialRoles] = useState([]);
  const [hasChanges, setHasChanges] = useState(false);
  const isUserManageEverything = current_user_can?.manage_options;
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?.projects) {
      const mapped = user.projects.map((p) => ({
        permission_id: p.permission_id,
        role: p.role,
      }));
      setRoles(mapped);
      setInitialRoles(mapped);
      setHasChanges(false);
    }
  }, [user]);

  const handleRoleChange = (index, newRole) => {
    setRoles((prev) => {
      const updated = prev.map((r, i) =>
        i === index ? { ...r, role: newRole } : r
      );
      // Comparing with initialRoles to check if any change made
      const changed = updated.some(
        (r, i) => r.role !== initialRoles[i]?.role
      );
      setHasChanges(changed);
      return updated;
    });
  };

  const handleUpdateUserRole = () => {
    if (user?.id && roles.length > 0) {
      dispatch(
        updateUserRole({
          userId: parseInt(user.id),
          permissions: roles,
        })
      );
      setDialogOpen(false);
    }
  };

  const showName =
    user?.first_name || user?.last_name
      ? `${user?.first_name} ${user?.last_name}`
      : user?.username || '—';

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
              <Dialog.Title fontSize="18px" fontWeight="600">
                {title}
              </Dialog.Title>
            </Dialog.Header>

            <Separator />

            <Dialog.Body p={6}>
              <Fieldset.Root size="lg">
                <Fieldset.Content gap={0}>
                  <Flex align="center" justify="space-between" mb="24px">
                    <Flex gap="10px" align="center">
                      <Avatar.Root size="sm">
                        <Avatar.Fallback />
                        <Avatar.Image
                          src={user?.avatar_url || '/assets/images/avatar_placeholder.png'}
                          rounded="full"
                        />
                      </Avatar.Root>
                      <Flex direction="column">
                        <Text fontWeight="semibold">{showName}</Text>
                        <Text fontSize="sm" color="#738496">
                          {user?.email || '—'}
                        </Text>
                      </Flex>
                    </Flex>
                    <Button
                      onClick={()=> {
                        dispatch(promoteToAdmin({user_id : user?.id}))
                      }}
                      background="#2A3BEE"
                      disabled={user?.zenboard_admin || isUserManageEverything}
                    >
                      {__('Promote to Gemboards admin', 'gemboards')}
                    </Button>
                  </Flex>

                  <Box border="1px solid #E0E4E8" borderRadius="6px">
                    <Table.Root>
                      <Table.Header>
                        <Table.Row bg="var(--gemboards-secondary-color)">
                          <Table.ColumnHeader width="40%">Board</Table.ColumnHeader>
                          <Table.ColumnHeader width="40%">Type</Table.ColumnHeader>
                          <Table.ColumnHeader width="20%">Role</Table.ColumnHeader>
                        </Table.Row>
                      </Table.Header>

                      <Table.Body>
                        {user?.projects.map((row, i) => (
                          <Table.Row key={i}>
                            <Table.Cell>{row?.title}</Table.Cell>
                            <Table.Cell>{row?.type}</Table.Cell>
                            <Table.Cell>
                              <Flex width="115px">
                                <Select
                                  value={ROLE_OPTIONS.find(opt => opt.value === roles[i]?.role)}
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

            <Dialog.Footer borderTop="1px solid var(--gemboards-border-color)" padding="16px 24px">
              <Button size="sm" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                background="#2A3BEE"
                onClick={handleUpdateUserRole}
                disabled={!hasChanges}
              >
                {__('Save changes', 'gemboards')}
              </Button>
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
