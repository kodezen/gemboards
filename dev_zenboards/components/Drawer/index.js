import {
  CloseButton,
  Drawer,
  Portal,
  useRecipe,
} from "@chakra-ui/react"

const ZbDrawer = ({
  isOpen,
  onClose,
  title = "Drawer Title",
  children,
  size = "xs",
  placement = "end",
  initialFocusEl = null,
  footerButtons = null,
}) => {
  const recipe = useRecipe({ key: "defaultBorderStyle" });
  const styles = recipe();

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(e) => onClose(e.open)}
      size={size}
      placement={placement}
      initialFocusEl={initialFocusEl}
    >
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
              <CloseButton
                size="sm"
                position="absolute"
                top="1rem"
                right="1rem"
                css={styles}
              />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

export default ZbDrawer

