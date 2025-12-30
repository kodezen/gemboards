import React from "react";
import { Button, Flex, Icon, Menu, Portal, Text } from "@chakra-ui/react"
import { BsThreeDots } from "react-icons/bs";
import { __ } from '@wordpress/i18n';
import { LuChevronRight } from "react-icons/lu";
import { is_pro } from "@GemBoardsUtils/helper";
import Pro2 from "@GemBoardsComponents/GemBoardProTags/Pro2";
import Tag2 from "@GemBoardsComponents/MarketingTag/Tag2";
import { upgradeProModal } from "@GemBoardsRedux/slices/upgradeToProSlice/upgradeToProSlice";
import { useDispatch } from "react-redux";

const renderLabel = (label) => {
    if (typeof label === "string") {
        return <Text as={'span'} dangerouslySetInnerHTML={{ __html: label }} />;
    }
    return label; // JSX
};

const renderIcon = (icon) => {
    if (!icon) return;
    if (typeof icon === 'function') {
        return <Icon as={icon} />;
    }
    if (React.isValidElement(icon)) {
        return icon;
    }
    return <Icon as={icon} />;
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

                    <RenderMenuItems items={item.items || []} handleProClick={handleProClick} />
                </Menu.ItemGroup>
            );
        }

        const hasSubmenu = Array.isArray(item.submenu) && item.submenu.length > 0;

        const icon = renderIcon(item.icon);

        if (hasSubmenu) {
            return (
                <Menu.Root key={i} positioning={{ placement: "right-start", gutter: 2 }}>
                    <Menu.TriggerItem display="flex" justifyContent="space-between" alignItems="center">
                        <Flex alignItems="center" gap={2}>{icon}{renderLabel(item.label)}</Flex> <LuChevronRight />
                    </Menu.TriggerItem>

                    <Portal>
                        <Menu.Positioner>
                            <Menu.Content zIndex="9999">
                                <RenderMenuItems items={item.submenu} handleProClick={handleProClick} />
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
                opacity={1}
                _hover={{ bg: isDisabled ? 'inherit' : 'var(--gemboards-secondary-color)' }}
                {...item.styles}
            >
                {item.desc ? (
                    <Flex gap={2}>
                        {icon}
                        <Flex direction="column" gap="2px">
                            {isDisabled ? (
                                <Flex alignItems="center" gap={2} width="100%">
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-black)">{renderLabel(item.label)}</Text>
                                    <Pro2 />
                                </Flex>
                            ) : (
                                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-black)">{renderLabel(item.label)}</Text>
                            )}
                            <Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--gemboards-font-color)">{item.desc}</Text>
                        </Flex>
                    </Flex>
                ) : (
                    <Flex alignItems="center" gap={2} width="100%">
                        {icon}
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

const GemBoardMenu = ({
    open = <BsThreeDots />,
    items = [],
    btnStyles = {},
    positioning = {},
    variant = 'plain',
    onOpenChange,
}) => {
    const dispatch = useDispatch();
    const handlePro = () => {
        if (!is_pro) {
            dispatch(upgradeProModal(true));
        }
    }
    
    const openIcon = renderIcon(open);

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
                        {openIcon}
                    </Button>
                </Menu.Trigger>
                <Portal>
                    <Menu.Positioner>
                        <Menu.Content zIndex="9999" cursor='pointer'>
                            <RenderMenuItems
                                items={items}
                                handleProClick={() => handlePro()}
                            />
                        </Menu.Content>
                    </Menu.Positioner>
                </Portal>
            </Menu.Root>
        </>
    )
}

export default GemBoardMenu;
