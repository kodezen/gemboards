import {
  Box,
  CloseButton,
  Drawer,
  Portal,
  Text,
  useRecipe,
} from "@chakra-ui/react";
import { __ } from '@wordpress/i18n';
import { useEffect } from "react";

import './styles.scss';

const ZbDrawer = ({
  title = "Drawer Title",
  size = "xs",
  placement = "end",
  isOpen,
  onClose,
  children,
  closeOnInteractOutside = true,
  showCloseButton = true,
  initialFocusEl = null,
  footerButtons = null,
  shrinkPageOnOpen = false,
}) => {
  const recipe = useRecipe({ key: "defaultBorderStyle" });
  const defaultBorderStyles = recipe();

  const renderSwitch = () => {
    switch (size) {
      case "xs":
        return "-xs";
      case "sm":
        return "-sm";
      case "md":
        return "-md";
      case "lg":
        return "-lg";
      case "xl":
        return "-xl";
      case "full":
        return "-full";
      default:
        return "-xs";
    }
  }
  
  useEffect(() => {
    if (!shrinkPageOnOpen) return;

    const className = `zenboards-drawer-open--${placement + renderSwitch()}`;

    if (isOpen) {
      document.body.classList.add(className);
    } else {
      document.body.classList.remove(className);
    }

    return () => {
      document.body.classList.remove(className);
    };
  }, [isOpen, shrinkPageOnOpen, placement]);

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(e) => onClose(e.open)}
      size={size}
      
      placement={placement}
      initialFocusEl={initialFocusEl}
      closeOnInteractOutside={closeOnInteractOutside}
      modal={closeOnInteractOutside && !shrinkPageOnOpen}
    >
      <Portal>
        {(closeOnInteractOutside || !shrinkPageOnOpen)  && <Drawer.Backdrop />}
        <Drawer.Positioner
          right={placement === "end" ? 0 : 'unset'}
          style={(!closeOnInteractOutside || shrinkPageOnOpen) ? { pointerEvents: "auto", insetInlineStart: "unset"} : {}}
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
                {__(title, 'zenboards')}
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
            <Drawer.Body> {children}</Drawer.Body>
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