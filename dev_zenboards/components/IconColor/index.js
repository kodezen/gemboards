import { useState } from 'react';
import {
    Box,
    HStack,
    Popover,
    Circle,
    Portal,
    Flex,
    Grid
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const IconColor = ({ children, colors = [], textTitle, bgTitle, defaultTextColor, bgColors = [], defaultBgColor, onSelectColor, setOpenMenu, letters = [], defaultLetter, letterTitle }) => {
    const [textColor, setTextColor] = useState(defaultTextColor);
    const [bgColor, setBgColor] = useState(defaultBgColor);
    const [letter, setLetter] = useState(defaultLetter);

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
                            {
                                colors.length > 0 && (
                                    <>
                                        <Popover.Title fontWeight="medium" color="var(--zenboards-text-color)">
                                            {__(textTitle, 'zenboards')}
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
                                                        bg={color || 'var(--zenboards-primary-color'}
                                                        cursor="pointer"
                                                        display={'absolute'}
                                                        border="2px solid var(--zenboards-secondary-color)"
                                                        onClick={() => {
                                                            setTextColor(color);
                                                            if (onSelectColor) onSelectColor(color);
                                                            if (setOpenMenu) setOpenMenu(false);
                                                        }}
                                                    />
                                                </Box>
                                            ))}
                                        </HStack>

                                    </>
                                )
                            }

                            {
                                bgColors.length > 0 && (
                                    <>
                                        <Popover.Title fontWeight="medium" color="var(--zenboards-text-color)">
                                            {__(bgTitle, 'zenboards')}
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
                                                        border="2px solid var(--zenboards-secondary-color)"
                                                        onClick={() =>
                                                            setBgColor(color)
                                                        }
                                                    />
                                                </Box>
                                            ))}
                                        </HStack>

                                    </>
                                )}
                            {
                                letters.length > 0 && (
                                    <>
                                        <Popover.Title fontWeight="medium" color="var(--zenboards-text-color)">
                                            {__(letterTitle, 'zenboards')}
                                        </Popover.Title>

                                        <Flex flexWrap="wrap" gap={2}>
                                            {letters.map((ltr, index) => (
                                                <Box
                                                    key={index}
                                                    as="button"
                                                    border="1px solid"
                                                    borderColor="gray.300"
                                                    borderRadius="md"
                                                    textAlign="center"
                                                    fontSize="14px"
                                                    padding={'6px'}
                                                    onClick={() => setLetter(ltr)}
                                                    _hover={{ bg: 'gray.100' }}
                                                    bg={
                                                        letter === ltr
                                                            ? ltr
                                                            : 'transparent'
                                                    }
                                                >
                                                    {ltr}
                                                </Box>
                                            ))}
                                        </Flex>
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
