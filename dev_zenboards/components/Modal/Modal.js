import {
  Dialog,
  Portal,
  Button,
  CloseButton,
  DialogHeader,
  DialogFooter,
  DialogBody,
  DialogContent,
  DialogPositioner,
  DialogBackdrop,
  DialogTitle,
  DialogTrigger,
  DialogCloseTrigger,
} from "@chakra-ui/react";

const Modal = ({
  open,
  onOpenChange,
  title = "Dialog Title",
  children,
  onSave,
  onCancel,
  showActions = true,
}) => {
  return (
    <Dialog.Root lazyMount open={open} onOpenChange={onOpenChange}>
      <Portal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{title}</DialogTitle>
            </DialogHeader>
            <DialogBody>{children}</DialogBody>
            {showActions && (
              <DialogFooter>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline" onClick={onCancel}>
                    Cancel
                  </Button>
                </Dialog.ActionTrigger>
                <Button onClick={onSave}>Save</Button>
              </DialogFooter>
            )}
            <DialogCloseTrigger asChild>
              <CloseButton size="sm" />
            </DialogCloseTrigger>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </Dialog.Root>
  );
};

export default Modal;
