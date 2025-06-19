import { Button, Menu, Portal } from "@chakra-ui/react"
import { ThreeDotIcon } from "../../../assets/StaticIcons"

const ZMenu = ({
    items = []
}) => {
    return (
        <Menu.Root>
            <Menu.Trigger asChild cursor="pointer">
                <Button variant="subtle" size="xs" padding="0px" border="none" outline="none">
                    <ThreeDotIcon />
                </Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        {items.map((item, index) => <Menu.Item
                            key={index}
                            value={item.value}
                            onClick={item.onClick}
                            cursor="pointer"
                            {...item.styles}
                            >
                            {item.label}
                        </Menu.Item>)}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    )
}

export default ZMenu