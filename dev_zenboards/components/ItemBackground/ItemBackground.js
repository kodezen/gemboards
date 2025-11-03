import { useState } from 'react';
import { Box, HStack, Popover, Circle, Portal, Grid, IconButton, } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const colors = [
    '#F43F5E',
    '#0EA5E9',
    '#10B981',
    '#8B5CF6',
    '#F59E0B',
    '#64748B',
    '#1E293B',
    '#A855F7',
    '#14B8A6',
    '#F87171',
    '#C084FC',
    '#60A5FA',
    '#4ADE80',
    '#FACC15',
    '#FB923C',
    '#94A3B8',
    '#18181B',
    '#F5F5F5',
];

const ItemBackground = ({onColorChange, onIconChange, showIcons = true}) => {
    const [bgColor, setBgColor] = useState('#388BFF');
    const [letter, setLetter] = useState('M');

    const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

    return (
        <Popover.Root
            positioning={{
                placement: 'bottom-start',
            }}
        >
            <Popover.Trigger asChild>
                <IconButton
                    size="sm"
                    variant="plain"
                    background={bgColor}
                    borderRadius=" 4px"
                    fontWeight=" 500"
                    fontSize="16px"
                    color='var(--zenboards-secondary-color)'
                    padding="2px 8px"
                >
                    {showIcons && __(letter, 'zenboards')}
                </IconButton>
            </Popover.Trigger>
            <Portal>
                <Popover.Positioner>
                    <Popover.Content style={{ zIndex: 9999 }} spaceY="20px">
                        <Popover.Arrow />
                        <Popover.Body marginTop="0 !important">
                            <Popover.Title fontWeight="medium" color="#586774">
                                {__('Color', 'zenboards')}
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
                                        bg={bgColor === color ? color : 'transparent'}
                                    >
                                        <Circle
                                            size="20px"
                                            bg={color || '#6B38EC'}
                                            cursor="pointer"
                                            display={'absolute'}
                                            border="2px solid #FFFF"
                                            onClick={() =>{
                                                setBgColor(color);
                                                onColorChange(color);
                                            }}
                                        />
                                    </Box>
                                ))}
                            </HStack>

                            {showIcons ? (
                                <Grid
                                    templateColumns="repeat(7, 1fr)"
                                    gap={'4px'}
                                    marginTop={'4px'}
                                >
                                    {letters.map((letterItem, index) => (
                                        <Box
                                            key={index}
                                            as="button"
                                            border="1px solid"
                                            borderColor="gray.300"
                                            borderRadius="md"
                                            textAlign="center"
                                            fontSize="14px"
                                            padding={'6px'}
                                            onClick={() => {
                                                setLetter(letterItem);
                                                onIconChange(letterItem);
                                            }}
                                            bg={letter === letterItem ? bgColor : "transparent"}
                                            _hover={{
                                                bg: "gray.100",
                                            }}
                                        >
                                            {__(letterItem, 'zenboards')}
                                        </Box>
                                    ))}
                                </Grid>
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
