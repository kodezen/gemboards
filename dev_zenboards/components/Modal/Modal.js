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
import { __ } from '@wordpress/i18n';

const Modal = ({
  title = __("Modal Title", "zenboards"),
  size = "md",
  placement = "center",
  scrollBehavior = "outside",
  motionPreset = "slide-in-bottom",
  children,
  isOpen = false,
  onClose = () => { },
  closeOnInteractOutside = true,
  footerButtons = null,
  initialFocusEl = null,
  ...props
}) => {
  const recipe = useRecipe({ key: "defaultBorderStyle" });
  const defaultBorderStyles = recipe();

  const SIZE_WIDTH_MAP = {
    sm: "768px",
    md: "1242px",
    lg: "1440px",
    full: "100%",
  };

  const isCssUnit = (value) => {
    if (typeof value !== "string") return false;
    const cssUnitPattern = /^-?\d+(\.\d+)?(px|%|rem|em|vh|vw)$/;
    return cssUnitPattern.test(value);
  };

  const getResolvedWidth = (sizeKey) => {
    if (!sizeKey) return "auto";
    if (isCssUnit(sizeKey)) return sizeKey;
    return SIZE_WIDTH_MAP[sizeKey] || "auto";
  };

  const customWidth = getResolvedWidth(size);

  return (
    <Dialog.Root
      lazyMount={true}
      open={isOpen}
      onOpenChange={(e) => onClose(e.open)}
      placement={placement}
      initialFocusEl={initialFocusEl}
      scrollBehavior={scrollBehavior}
      motionPreset={motionPreset}
      closeOnInteractOutside={closeOnInteractOutside}
      modal={closeOnInteractOutside}
      className="zenboards-modal"
      {...props}
    >
      <div>
        <Portal>
          {closeOnInteractOutside && <DialogBackdrop />}
          <DialogPositioner>
            <DialogContent maxWidth={customWidth} maxH="800px" zIndex="9999">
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
      </div>
    </Dialog.Root>
  );
};

export default Modal;
