import {
  Button,
  CloseButton,
  Drawer,
  Portal,
} from "@chakra-ui/react"

const ZbDrawer = ({
  isOpen,
  onClose,
  title = "Drawer Title",
  children,
  footerButtons = null,
}) => {
  return (
    <Drawer.Root open={isOpen} onOpenChange={(e) => onClose(e.open)}>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>{title}</Drawer.Title>
            </Drawer.Header>

            <Drawer.Body>{children}</Drawer.Body>

            {footerButtons && (
              <Drawer.Footer>{footerButtons}</Drawer.Footer>
            )}

            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" position="absolute" top="1rem" right="1rem" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

export default ZbDrawer

