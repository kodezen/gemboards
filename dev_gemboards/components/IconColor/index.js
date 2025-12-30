import { useState } from 'react';
import {
    Box,
    HStack,
    Popover,
    Circle,
    Portal,
    Flex
} from '@chakra-ui/react';
import { __, sprintf } from '@wordpress/i18n';

const IconColor = ({ children, colors = [], textTitle, bgTitle, defaultTextColor, bgColors = [], defaultBgColor, onSelectColor, setOpenMenu, textColorSaveHandler = null, bgColorSaveHandler = null }) => {
    const [textColor, setTextColor] = useState(defaultTextColor);
    const [bgColor, setBgColor] = useState(defaultBgColor);

    return (
        <Popover.Root
            positioning={{
                placement: 'bottom-start',
            }}
        >
            <Popover.Trigger asChild>
                <Flex
                    alignItems={'center'}
                    justifyContent={'center'}
                    color={textColor}
                    bg={bgColor}
                >
                    {children}
                </Flex>
            </Popover.Trigger>

            <Portal>
                <Popover.Positioner>
                    <Popover.Content style={{ zIndex: 9999 }} spaceY="20px">
                        <Popover.Arrow />
                        <Popover.Body>
                            {colors.length > 0 && (
                                <>
                                    <Popover.Title fontWeight="medium" color="var(--gemboards-text-color)">
                                        {/* translators: %s: textTitle */}
                                        {sprintf(
                                            __('%s', 'gemboards'),
                                            textTitle,
                                        )}
                                    </Popover.Title>

                                    <HStack
                                        spacing={2}
                                        paddingBlock={'16px'}
                                        wrap="wrap"
                                    >
                                        {colors.map((color, index) => (
                                            <Box
                                                key={index}
                                                p="2px"
                                                borderRadius="full"
                                                tabIndex={0}
                                                bg={
                                                    textColor === color
                                                        ? color
                                                        : 'transparent'
                                                }
                                            >
                                                <Circle
                                                    size="20px"
                                                    bg={color || 'var(--gemboards-primary-color'}
                                                    cursor="pointer"
                                                    display={'absolute'}
                                                    border="2px solid var(--gemboards-secondary-color)"
                                                    onClick={() => {
                                                        setTextColor(color);
                                                        if (onSelectColor) onSelectColor(color);
                                                        if (setOpenMenu) setOpenMenu(false);
                                                        if (textColorSaveHandler) textColorSaveHandler(color);
                                                    }}
                                                />
                                            </Box>
                                        ))}
                                    </HStack>
                                </>
                            )}

                            {bgColors.length > 0 && (
                                <>
                                    <Popover.Title fontWeight="medium" color="var(--gemboards-text-color)">
                                        {/* translators: %s: bgTitle */}
                                        {sprintf(
                                            __('%s', 'gemboards'),
                                            bgTitle,
                                        )}
                                    </Popover.Title>

                                    <HStack
                                        spacing={2}
                                        paddingBlock={'16px'}
                                        wrap="wrap"
                                    >
                                        {bgColors.map((color, index) => (
                                            <Box
                                                key={index}
                                                p="2px"
                                                borderRadius="full"
                                                tabIndex={0}
                                                bg={
                                                    bgColor === color
                                                        ? color
                                                        : 'transparent'
                                                }
                                            >
                                                <Circle
                                                    size="20px"
                                                    bg={color || '#6B38EC'}
                                                    cursor="pointer"
                                                    display={'absolute'}
                                                    border="2px solid var(--gemboards-secondary-color)"
                                                    onClick={() => {
                                                        setBgColor(color);
                                                        if (bgColorSaveHandler) bgColorSaveHandler(color);
                                                    }}
                                                />
                                            </Box>
                                        ))}
                                    </HStack>

                                </>
                            )}
                        </Popover.Body>
                    </Popover.Content>
                </Popover.Positioner>
            </Portal>
        </Popover.Root>
    );
};

export default IconColor;
