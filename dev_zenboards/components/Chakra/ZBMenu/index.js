import { useState } from "react";
import { Box, Button, Flex, Menu, Portal, Text } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs";
import { __ } from '@wordpress/i18n';
import { LuChevronRight } from "react-icons/lu";
import { is_pro } from "@ZBUtils/helper";
import Pro2 from "@ZBComponents/ZBProTags/Pro2";
import UpgradeToPro from "@ZBComponents/ZBProTags/UpgradeToPro";
import Tag2 from "@ZBComponents/MarketingTag/Tag2";

const renderLabel = (label) => {
    if (typeof label === "string") {
        return <Box dangerouslySetInnerHTML={{ __html: label }} />;
    }
    return label; // JSX
};

const RenderMenuItems = ({ items, handleProClick }) => {
    return items.map((item, i) => {
        if (item.type === "group") {
            return (
                <Menu.ItemGroup key={i}>
                    {item.label && (
                        <Menu.ItemGroupLabel>
                            {renderLabel(item.label)}
                        </Menu.ItemGroupLabel>
                    )}

                    <RenderMenuItems items={item.items || []} handleProClick={handleProClick}  />
                </Menu.ItemGroup>
            );
        }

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
                                <RenderMenuItems items={item.submenu} handleProClick={handleProClick}  />
                            </Menu.Content>
                        </Menu.Positioner>
                    </Portal>
                </Menu.Root>
            );
        }

        const isDisabled = item.is_pro && !is_pro;

        return (
            <Menu.Item
                key={i}
                // disabled={isDisabled}
                onClick={(e) => {
                    e.stopPropagation();
                    if (!isDisabled) {
                        item.onClick && item.onClick();
                    } else {
                        handleProClick();
                    }
                }}
                {...item.styles}
                opacity={1}
                _hover={{ bg: isDisabled ? 'inherit' : 'var(--zenboards-secondary-color)' }}
            >
                {item.desc ? (
                    <Flex gap={2}>
                        {item.icon}
                        <Flex direction="column" gap="2px">
                            {isDisabled ? (
                                <Flex alignItems="center" gap={2} width="100%">
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">{renderLabel(item.label)}</Text>
                                    <Pro2 />
                                </Flex>
                            ) : (
                                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">{renderLabel(item.label)}</Text>
                            )}
                            <Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--zenboards-font-color)">{item.desc}</Text>
                        </Flex>
                    </Flex>
                ) : (
                    <Flex alignItems="center" gap={2} width="100%">
                        {item.icon}
                        {isDisabled ? (
                            <Flex alignItems="center" justifyContent="space-between" gap={2} width="100%">
                                {renderLabel(item.label)}
                                <Pro2 />
                            </Flex>
                        ) : item?.tag ? (
                            <Flex alignItems="center" justifyContent="space-between" gap={2} width="100%">
                                {renderLabel(item.label)}
                                <Tag2 />
                            </Flex>
                        ) : (
                            renderLabel(item.label)
                        )}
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
    const [upgradeToPro, setUpgradeToPro] = useState(false);
    return (
        <>
            <Menu.Root positioning={positioning} onOpenChange={onOpenChange} color="red">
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
                            <RenderMenuItems
                                items={items}
                                handleProClick={() => setUpgradeToPro(true)}
                            />
                        </Menu.Content>
                    </Menu.Positioner>
                </Portal>
            </Menu.Root>

            <UpgradeToPro
                open={upgradeToPro}
                onOpenChange={setUpgradeToPro}
            />
        </>
    )
}

export default ZBMenu;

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