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
  footerButtons = null,
}) => {
    const recipe = useRecipe({ key: "defaultBorderStyle" });
    const styles = recipe();
    console.log( {styles} );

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

