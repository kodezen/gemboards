import React from 'react';
import { Button, Dialog, Portal, Separator, Fieldset, Flex, Text, Avatar, CloseButton, Input, Field, Checkbox } from '@chakra-ui/react';

const UserDialog = ({ isOpen = false, mode = 'add', dialogOpen = { isShow: false, data: null }, setDialogOpen = () => {}, onSubmit = () => {}, user = null }) => {
  return (
    <Dialog.Root open={isOpen} onOpenChange={() => {}} placement="center" motionPreset="slide-in-bottom" size="lg">
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontSize="16px" fontWeight="800">{mode === 'add' ? 'Add user' : 'Edit role'}</Dialog.Title>
            </Dialog.Header>

            <Separator />

            <Dialog.Body>
              <Fieldset.Root size="lg">
                <Fieldset.Content>
                  
                </Fieldset.Content>
              </Fieldset.Root>
            </Dialog.Body>

            <Dialog.Footer>
              {mode === 'add' && (
                <Button color="#454F59" border="1px solid #CBD1D7" background="none" isDisabled>
                  {'Cancel'}
                </Button>
              )}
              <Button marginTop="auto" background="#2A3BEE" isDisabled>
                {!dialogOpen.data && mode === 'add' ? 'Add user' : 'Done'}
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
