import React from 'react';
import { Button, Dialog, Portal, Separator, Fieldset, Flex, Text, Avatar, CloseButton, Table, Box } from '@chakra-ui/react';
import Select from 'react-select';

// Static boards to match the screenshot
const STATIC_BOARDS = [
  { board: 'Dev Team', type: 'Docs', role: 'Member' },
  { board: 'Graphics Design', type: 'Kanban', role: 'Manager' },
  { board: 'Dev Team', type: 'Scrum', role: 'Guest' },
];

const ROLE_OPTIONS = [
  { value: 'Admin', label: 'Admin' },
  { value: 'Manager', label: 'Manager' },
  { value: 'Member', label: 'Member' },
  { value: 'Guest', label: 'Guest' },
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
                      variant="outline"
                      color="#454F59"
                      borderColor="#CBD1D7"
                      background={"#E0E4E8"}
                      bg="#EEF2F5"
                      _hover={{ bg: '#E7EDF2' }}
                      cursor="default"
                      size="sm"
                      fontSize="14px"
                      fontWeight="500"
                      padding="8px 14px"
                    >
                      Promote to ZenBoard admin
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
                        {STATIC_BOARDS.map((row, i) => (
                          <Table.Row key={i}>
                            <Table.Cell fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)"> {row.board} </Table.Cell>
                            <Table.Cell fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)"> {row.type} </Table.Cell>
                            <Table.Cell>
                              <Flex width="115px">
                                <Select
                                  defaultValue={{ value: row.role, label: row.role }}
                                  options={ROLE_OPTIONS}
                                  styles={roleSelectStyles}
                                  isSearchable={false}
                                  // UI-only; no state persisted
                                  onChange={() => { }}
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
              <Button size="sm" background="#2A3BEE">Save changes</Button>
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
