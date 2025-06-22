import {
  Dialog,
  Portal,
  CloseButton,
  DialogHeader,
  DialogBody,
  DialogContent,
  DialogPositioner,
  DialogBackdrop,
  DialogTitle,
  DialogCloseTrigger,
  useRecipe,
  Box,
  Text,
} from "@chakra-ui/react";
import {__} from '@wordpress/i18n';
import './styles.scss';

const Modal = ({
  title = __("Modal Title", "zenboards"),
  size = "xs",
  placement = "center",
  scrollBehavior = "outside",
  motionPreset = "slide-in-bottom",
  children,
  isOpen = false,
  onClose = () => {},
  closeOnInteractOutside = true,
  footerButtons = null,
  initialFocusEl = null,
  ...props
}) => {
  const recipe = useRecipe({ key: "defaultBorderStyle" });
  const defaultBorderStyles = recipe();
  return (
    <Dialog.Root
      lazyMount={true}
      open={isOpen}
      onOpenChange={(e) => onClose(e.open)}
      size={size}
      placement={placement}
      initialFocusEl={initialFocusEl}
      scrollBehavior={scrollBehavior}
      motionPreset={motionPreset}
      closeOnInteractOutside={closeOnInteractOutside}
      modal={closeOnInteractOutside}
      className="zenboards-modal"
      {...props}
    >
      <Portal>
        {closeOnInteractOutside && <DialogBackdrop />}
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
              <DialogCloseTrigger asChild>
                <CloseButton
                  size="sm"
                  position="absolute"
                  top="1rem"
                  right="1rem"
                  css={defaultBorderStyles}
                />
              </DialogCloseTrigger>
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
