import { Button, Menu, Portal } from "@chakra-ui/react"
import { ThreeDotIcon } from "../../../assets/StaticIcons"
import { __ } from '@wordpress/i18n';

const ZMenu = ({
    items = [],
    btnStyles = {},
    positioning = {}
}) => {
    return (
        <Menu.Root positioning={positioning}>
            <Menu.Trigger asChild cursor="pointer">
                <Button 
                {...btnStyles} 
                variant="subtle" 
                size="xs" 
                padding="0px" 
                border="none" 
                outline="none"                     
                onClick={(e) => e.stopPropagation()}
                >
                    <ThreeDotIcon />
                </Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        {items.map((item, index) => <Menu.Item
                            key={index}
                            value={item.value}
                            onClick={(e) =>{
                                e.stopPropagation()
                                item.onClick()
                            }}
                            // onClick={item.onClick}
                            cursor="pointer"
                            {...item.styles}
                        >
                            {item.icon}
                            {__(item.label, 'zenboards')}
                        </Menu.Item>)}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    )
}

export default ZMenu