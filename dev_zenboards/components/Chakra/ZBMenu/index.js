import { Box, Button, Flex, Menu, Portal } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs";
import { __ } from '@wordpress/i18n';
import MarketingTag from "@ZBComponents/MarketingTag";
import { LuChevronRight } from "react-icons/lu";
import { IoIosLogOut } from "react-icons/io";

// const ZBMenu = ({
//     open = <BsThreeDots />,
//     items = [],
//     btnStyles = {},
//     positioning = {},
//     variant = 'plain',
//     onOpenChange,
// }) => {
//     console.log({ items })
//     return (
//         <Menu.Root positioning={positioning} onOpenChange={onOpenChange}>
//             <Menu.Trigger asChild>
//                 <Button
//                     variant={variant}
//                     size="xs"
//                     padding="0px"
//                     border="none"
//                     outline="none"
//                     {...btnStyles}
//                     onClick={(e) => e.stopPropagation()}
//                 >
//                     {open}
//                 </Button>
//             </Menu.Trigger>
//             <Portal>
//                 <Menu.Positioner>
//                     <Menu.Content zIndex="9999">
//                         {items.map((item, index) =>
//                             <Menu.Item
//                                 key={index}
//                                 value={item.value}
//                                 onClick={(e) => {
//                                     e.stopPropagation()
//                                     item.onClick()
//                                 }}
//                                 disabled={item?.disabled}
//                                 cursor={item?.disabled ? "no-drop" : "pointer"}
//                                 {...item.styles}
//                             >
//                                 {item?.desc ? (
//                                     <Flex gap={2}>
//                                         {item?.icon}
//                                         <Flex direction="column" gap="2px">
//                                             <Box>
//                                                 {__(item?.label, 'zenboards')}
//                                                 {item?.tag && <MarketingTag tag={item.tag} />}
//                                             </Box>
//                                             {item?.desc && item?.desc}
//                                         </Flex>
//                                     </Flex>
//                                 ) : (
//                                     <>
//                                         {item?.icon}
//                                         {__(item?.label, 'zenboards')}
//                                         {item?.tag && <MarketingTag tag={item.tag} />}
//                                     </>
//                                 )}
//                             </Menu.Item>
//                         )}
//                     </Menu.Content>
//                 </Menu.Positioner>
//             </Portal>
//         </Menu.Root>
//     )
// }

// export default ZBMenu;
const renderLabel = (label) => {
    if (typeof label === "string") {
        return <Box dangerouslySetInnerHTML={{ __html: label }} />;
    }
    return label; // JSX
};

const RenderMenuItems = ({ items }) => {
    return items.map((item, i) => {
        const hasSubmenu = Array.isArray(item.submenu) && item.submenu.length > 0;

        if (hasSubmenu) {
            return (
                <Menu.Root positioning={{ placement: "right-start", gutter: 2 }}>
                    <Menu.TriggerItem display="flex" justifyContent="space-between" alignItems="center">
                        <Flex alignItems="center" gap={2}>{item.icon} {renderLabel(item.label)}</Flex> <LuChevronRight />
                    </Menu.TriggerItem>
                    <Portal>
                        <Menu.Positioner>
                            <Menu.Content zIndex="9999">
                                <RenderMenuItems items={item.submenu} />
                            </Menu.Content>
                        </Menu.Positioner>
                    </Portal>
                </Menu.Root>
            );
        }

        return (
            <Menu.Item
                key={i}
                cursor={item.disabled ? "no-drop" : "pointer"}
                disabled={item.disabled}
                onClick={(e) => {
                    e.stopPropagation();
                    item.onClick && item.onClick();
                }}
                {...item.styles}
            >
                {item.desc ? (
                    <Flex gap={2}>
                        {item.icon}
                        <Flex direction="column" gap="2px">
                            <Box>
                                {renderLabel(item.label)}
                                {item?.tag && <MarketingTag tag={item.tag} />}
                            </Box>
                            {item.desc}
                        </Flex>
                    </Flex>
                ) : (
                    <Flex gap={2} width="100%">
                        {item.icon}
                        {renderLabel(item.label)}
                        {item?.tag && <MarketingTag tag={item.tag} />}
                    </Flex>
                )}
            </Menu.Item>
        );
    });
};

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
                    <Menu.Content zIndex="9999" cursor='pointer'>
                        <RenderMenuItems items={items} />
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    )
}

export default ZBMenu;
