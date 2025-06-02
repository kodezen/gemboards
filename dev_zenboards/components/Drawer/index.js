import {
  Box,
  CloseButton,
  Drawer,
  Portal,
  Text,
  useRecipe,
} from "@chakra-ui/react";

import './styles.scss';

const ZbDrawer = ({
  isOpen,
  onClose,
  closeOnInteractOutside = true,
  title = "Drawer Title",
  children,
  size = "xs",
  placement = "end",
  showCloseButton = true,
  initialFocusEl = null,
  footerButtons = null,
}) => {
  const recipe = useRecipe({ key: "defaultBorderStyle" });
  const defaultBorderStyles = recipe();

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(e) => onClose(e.open)}
      size={size}
      placement={placement}
      initialFocusEl={initialFocusEl}
      closeOnInteractOutside={closeOnInteractOutside}
      modal={closeOnInteractOutside}
    >
      <Portal>
        {closeOnInteractOutside && <Drawer.Backdrop />}
        <Drawer.Positioner
          style={!closeOnInteractOutside ? { pointerEvents: "none" } : ''}
        >
          <Drawer.Content>
            <Drawer.Header
              borderBottomWidth="1px"
              borderColor={defaultBorderStyles.borderColor}>
              <Text
                fontSize="sm"
                fontWeight="semibold"
                lineHeight="28px"
              >
                {title}
              </Text>
              {
                showCloseButton && (
                  <Drawer.CloseTrigger asChild>
                    <CloseButton
                      size="sm"
                      position="absolute"
                      top="1rem"
                      right="1rem"
                      css={defaultBorderStyles}
                    />
                  </Drawer.CloseTrigger>
                )
              }
            </Drawer.Header>
            <Drawer.Body>{children}</Drawer.Body>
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
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

export default ZbDrawer;