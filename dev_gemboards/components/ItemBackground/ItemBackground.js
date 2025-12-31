import { useState } from 'react';
import {
    Box,
    HStack,
    Popover,
    Circle,
    Portal,
    Grid,
    Text,
    Separator,
    Button,
} from '@chakra-ui/react';
import { __, sprintf } from '@wordpress/i18n';
import IconPicker from '@GemBoardsComponents/IconPicker/IconPicker';
import { kodeZenCustomColors } from '@GemBoardsUtils/helper';
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";

const allIcons = { ...FaIcons, ...MdIcons };

const ItemBackground = ({ onColorChange, onIconChange, showIcons = true, defaultIcon, defaultColor }) => {
    const [bgColor, setBgColor] = useState(defaultColor ?? (() => {
        const randomColor = kodeZenCustomColors[Math.floor(Math.random() * kodeZenCustomColors.length)];
        return randomColor || '#388BFF';
    }));

    const [selectedLetter, setSelectedLetter] = useState(defaultIcon);
    const [selectedIcon, setSelectedIcon] = useState(null);

    const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

    const ButtonContent = () => {
        if (selectedIcon && allIcons[selectedIcon]) {
            const IconComponent = allIcons[selectedIcon];
            return <IconComponent size={18} />;
        }
        const displayLetter = selectedLetter || letters[Math.floor(Math.random() * letters.length)];
        return <Text as={'span'} fontWeight="500">{displayLetter}</Text>;
    };

    return (
        <Popover.Root positioning={{ placement: 'bottom-start' }}>
            <Popover.Trigger asChild>
                <Button
                    size="sm"
                    variant="plain"
                    background={bgColor}
                    borderRadius="4px"
                    color="var(--gemboards-secondary-color)"
                    padding="2px"
                    fontWeight="500"
                    fontSize="16px"
                    minWidth="24px"
                    height="24px"
                >
                    {showIcons && <ButtonContent />}
                </Button>
            </Popover.Trigger>

            <Portal>
                <Popover.Positioner>
                    <Popover.Content style={{ zIndex: 9999 }} spaceY="20px">
                        <Popover.Arrow />
                        <Popover.Body marginTop="0 !important">
                            <Popover.Title fontWeight="medium" color="#586774">
                                {__('Color', 'gemboards')}
                            </Popover.Title>

                            <HStack spacing={2} paddingBlock="16px" wrap="wrap">
                                {kodeZenCustomColors.map((color, index) => (
                                    <Box
                                        key={index}
                                        p="2px"
                                        borderRadius="full"
                                        bg={bgColor === color ? color : 'transparent'}
                                    >
                                        <Circle
                                            size="20px"
                                            bg={color}
                                            cursor="pointer"
                                            border="2px solid #fff"
                                            onClick={() => {
                                                setBgColor(color);
                                                onColorChange?.(color);
                                            }}
                                        />
                                    </Box>
                                ))}
                            </HStack>

                            {showIcons ? (
                                <>
                                    <Grid templateColumns="repeat(7, 1fr)" gap={'4px'} marginTop={'4px'}>
                                        {letters.map((letter) => (
                                            <Box
                                                key={letter}
                                                as="button"
                                                border="1px solid"
                                                borderColor="gray.300"
                                                borderRadius="md"
                                                textAlign="center"
                                                fontSize="14px"
                                                p="4px"
                                                bg={selectedLetter === letter && !selectedIcon ? bgColor : 'transparent'}
                                                _hover={{ bg: 'gray.100' }}
                                                onClick={() => {
                                                    setSelectedLetter(letter);
                                                    setSelectedIcon(null);
                                                    onIconChange?.(letter);
                                                }}
                                            >
                                                {/* translators: %s: letter */}
                                                {sprintf(
                                                    __('%s', 'gemboards'),
                                                    letter,
                                                )}
                                            </Box>
                                        ))}
                                    </Grid>

                                    <HStack margin="16px 0">
                                        <Separator flex="1" />
                                        <Text flexShrink="0">Or</Text>
                                        <Separator flex="1" />
                                    </HStack>

                                    <IconPicker
                                        onSelect={(iconName) => {
                                            setSelectedIcon(iconName);
                                            setSelectedLetter(null);
                                            onIconChange?.(iconName);
                                        }}
                                    />
                                </>
                            ) : (
                                null
                            )}
                        </Popover.Body>
                    </Popover.Content>
                </Popover.Positioner>
            </Portal>
        </Popover.Root>
    );
};

export default ItemBackground;
