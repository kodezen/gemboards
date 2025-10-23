import { useState } from 'react';
import {
    Box,
    Button,
    HStack,
    Popover,
    Circle,
    Input,
    Portal,
    Flex,
    Grid,
    IconButton,
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';

const colors = [
    '#22A06B',
    '#6B38EC',
    '#388BFF',
    '#E2483D',
    '#CD519D',
    '#000',
    '#EA580C',
    '#E2B203',
    '#0891B2',
    '#E0E4E8',
];

const ItemBackground = ({ onColorChange, onIconChange }) => {
  const { setFieldValue } = useFormikContext();
  const [bgColor, setBgColor] = useState('#388BFF');
  const [letter, setLetter] = useState('M');

  const handleColorSelect = (color) => {
    setBgColor(color);
    setFieldValue('color', color);
    onColorChange?.(color);
  };

  const handleIconSelect = (letterItem) => {
    setLetter(letterItem);
    setFieldValue('icon', letterItem);
    onIconChange?.(letterItem);
  };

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
                    {__(letter, 'zenboards')}
                </IconButton>
            </Popover.Trigger>
            <Portal>
                <Popover.Positioner>
                    <Popover.Content style={{ zIndex: 9999 }} spaceY="20px">
                        <Popover.Arrow />
                        <Popover.Body>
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
                                                setFieldValue('color', color);
                                            }}
                                        />
                                    </Box>
                                ))}
                            </HStack>

                            <Flex
                                justifyContent={'space-between'}
                                gap={'4px'}
                            >
                                <Input placeholder="Search" size="xs" />
                                <Button
                                    variant="plain"
                                    border={'1px solid #CCE0FF'}
                                    color={'#0C66E4'}
                                    borderRadius={'4px'}
                                    size={'xs'}
                                >
                                    {__('Upload', 'zenboards')}
                                </Button>
                            </Flex>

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
                                            setFieldValue('icon', letterItem);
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
                        </Popover.Body>
                    </Popover.Content>
                </Popover.Positioner>
            </Portal>
        </Popover.Root>
    );
};

export default ItemBackground;
