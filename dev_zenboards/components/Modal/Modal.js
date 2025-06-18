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
  Text,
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
            <DialogHeader
            borderBottomWidth="1px"
              borderColor={defaultBorderStyles.borderColor}
            >
              <DialogTitle
              >
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  lineHeight="28px"
                >
                  {title}
                </Text>
              </DialogTitle>
              {!footerButtons &&
                <DialogCloseTrigger asChild>
                  <CloseButton size="sm" />
                </DialogCloseTrigger>
              }
            </DialogHeader>
            <DialogBody>{children}</DialogBody>

            {footerButtons && (
              <Box
                display="flex"
                gap={4}
                justifyContent="flex-end"
                p={4}>
                {footerButtons}
              </Box>
            )}
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </Dialog.Root>
  );
};

export default Modal;
