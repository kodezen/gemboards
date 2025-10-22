import { Button, Menu, Portal } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs";
import { __ } from '@wordpress/i18n';
import MarketingTag from "@ZBComponents/MarketingTag";

const ZBMenu = ({
    items = [],
    btnStyles = {},
    positioning = {},
    variant = 'subtle'
}) => {
    return (
        <Menu.Root positioning={positioning}>
            <Menu.Trigger asChild cursor="pointer">
                <Button
                    variant={variant}
                    size="xs"
                    padding="0px"
                    border="none"
                    outline="none"
                    {...btnStyles}
                    onClick={(e) => e.stopPropagation()}
                >
                    <BsThreeDots />
                </Button>
            </Menu.Trigger>

            <Portal>
                <Menu.Positioner>
                    <Menu.Content zIndex="9999">
                        {items.map((item, index) => 
                        <Menu.Item
                            key={index}
                            value={item.value}
                            onClick={(e) => {
                                e.stopPropagation()
                                item.onClick()
                            }}
                            disabled={item?.disabled}
                            cursor={item?.disabled ? "no-drop" : "pointer"}
                            margin="8px 0"
                            {...item.styles}
                        >
                            {item.icon}
                            {__(item.label, 'zenboards')}
                            {item?.tag && (
                                <MarketingTag
                                    tag={item.tag}
                                />
                            )}
                        </Menu.Item>
                    )}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    )
}

export default ZBMenu;
