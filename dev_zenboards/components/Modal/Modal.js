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
  useRecipe,
  Box,
} from "@chakra-ui/react";

const Modal = ({
  open,
  onOpenChange,
  title = "Dialog Title",
  children,
  footerButtons = null,
  onSave,
  onCancel,
  showActions = true,
}) => {

  const recipe = useRecipe({ key: "defaultBorderStyle" });
    const defaultBorderStyles = recipe();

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

            {footerButtons && (
              <Box
                display="flex"
                gap={4}
                justifyContent="space-between"
                p={4}
                borderTopWidth="1px"
                borderColor={defaultBorderStyles.borderColor}>
                {footerButtons}
              </Box>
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
