import React from 'react';
import { Box, Flex, Icon, Text, Button, Image } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { GoLock } from 'react-icons/go';
import { plugin_root_url } from '@ZBUtils/helper';

const Pro1 = ({
    title = __('Upgrade to unlock activity', 'zenboards'),
    subtitle = __(`That feature isn't available on your current plan`, 'zenboards'),
    image = "/assets/images/activity.png"
}) => {
    return (
        <Box bg="#fff" position="relative">
            <Image
                src={plugin_root_url + image}
                width="100%"
                zIndex={1}
                alt={__('activity', 'zenboards')}
            />

            <Image
                src={plugin_root_url + "/assets/images/overlay.png"}
                position="absolute"
                top="0"
                left="0"
                width="100%"
                height="100%"
                zIndex={2}
                alt={__('overlay', 'zenboards')}
            />

            <Box
                position="absolute"
                top="95%"
                left="50%"
                transform="translateX(-50%)"
                textAlign="center"
                width="100%"
                zIndex={3}
                pointerEvents="auto"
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

                <Button
                    bg="var(--zenboards-primary-color)"
                    color="#fff"
                    m="16px 0 40px 0"
                    onClick={() =>
                        window.open(
                            'https://zenboards.pro/pricing/',
                            '_blank'
                        )
                    }
                >
                    {__('Upgrade to premium', 'zenboards')}
                </Button>
            </Box>
        </Box>
    );
};

export default Pro1;
