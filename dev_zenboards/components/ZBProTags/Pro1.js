import React from 'react';
import { Box, Flex, Icon, Text, Button } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { GoLock } from 'react-icons/go';

const Pro1 = ({
    children,
    title = __('Upgrade to unlock activity', 'zenboards'),
    subtitle = __(`That feature isn't available on your current plan`, 'zenboards'),
    opacity = 0.4,
    height = "380px",
}) => {
    return (
        <Box position="relative" height={height} bg="linear-gradient(180deg, rgba(246, 247, 248, 0.00) 0%, rgba(246, 247, 248, 0.80) 49.95%, #F6F7F8 100%)">
            <Box opacity={opacity}>
                {children}
            </Box>

            <Box
                position="absolute"
                bottom="0"
                left="0"
                width="100%"
                height="160px"
                pointerEvents="none"
            />

            <Box
                position="absolute"
                bottom="0"
                left="50%"
                transform="translateX(-50%)"
                textAlign="center"
                width="100%"
            >
                <Flex justify="center">
                    <Text
                        boxShadow="var(--zenboards-box-shadow)"
                        p={2}
                        borderRadius="4px"
                        bg="#fff"
                        width="fit-content"
                        mb={2}
                    >
                        <Icon as={GoLock} />
                    </Text>
                </Flex>

                <Text fontSize="18px" fontWeight="500" mb="2px">
                    {title}
                </Text>

                <Text fontSize="12px" color="var(--zenboards-font-color)">
                    {subtitle}
                </Text>

                <Button bg="var(--zenboards-primary-color)" color="#fff" m="16px 0 40px 0">
                    {__('Upgrade to premium', 'zenboards')}
                </Button>
            </Box>
        </Box>
    );
};

export default Pro1;
