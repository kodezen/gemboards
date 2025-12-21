import React from 'react';
import { Box, Flex, Icon, Text, Button, Image } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { GoLock } from 'react-icons/go';
import { plugin_root_url } from '@ZBUtils/helper';

const Pro1 = ({
    title = __('Upgrade to unlock activity', 'zenboards'),
    subtitle = __(`That feature isn't available on your current plan`, 'zenboards'),
    image = "/assets/images/404page.svg"
}) => {
    return (
        <Box position="relative">
            <Image src={plugin_root_url + image} width="80%" m="0 auto" />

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
