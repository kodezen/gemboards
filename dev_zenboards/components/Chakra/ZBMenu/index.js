import { Box, Button, Flex, Icon, Menu, Portal, Text } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs";
import { __ } from '@wordpress/i18n';
import MarketingTag from "@ZBComponents/MarketingTag";

const ZBMenu = ({
    open = <BsThreeDots />,
    items = [],
    btnStyles = {},
    positioning = {},
    variant = 'plain',
    onOpenChange,
}) => {
    return (
        <Menu.Root positioning={positioning} onOpenChange={onOpenChange}>
            <Menu.Trigger asChild>
                <Button
                    variant={variant}
                    size="xs"
                    padding="0px"
                    border="none"
                    outline="none"
                    {...btnStyles}
                    onClick={(e) => e.stopPropagation()}
                >
                    {open}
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
                                {...item.styles}
                            >
                                {item?.desc ? (
                                    <Flex gap={2}>
                                        {item?.icon}
                                        <Flex direction="column" gap="2px">
                                            <Box>
                                                {__(item?.label, 'zenboards')}
                                                {item?.tag && <MarketingTag tag={item.tag} />}
                                            </Box>
                                            {item?.desc && item?.desc}
                                        </Flex>
                                    </Flex>
                                ) : (
                                    <>
                                        {item?.icon}
                                        {__(item?.label, 'zenboards')}
                                        {item?.tag && <MarketingTag tag={item.tag} />}
                                    </>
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
