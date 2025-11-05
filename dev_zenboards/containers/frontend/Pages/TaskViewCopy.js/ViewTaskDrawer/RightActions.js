import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Text } from '@chakra-ui/react';

const RightActions = ({
    items = [],
}) => {
    return (
        <>
            {items.map((item, index) => (
                <Button
                    key={index}
                    width="100%"
                    gap="8px"
                    display="flex"
                    alignItems="center"
                    alignSelf="stretch"
                    justifyContent="flex-start"
                    flexShrink="0"
                    padding="4px 14px"
                    bg="gray.100"
                    position={item?.position ?? ""}
                    borderRadius="4px"
                    boxShadow="0px 0px 0px 1px var(--gray-muted, #CBD1D7) inset"
                    onClick={item?.action}
                >
                   <Box color="#000000">
                     {item.icon}
                   </Box>
                    <Text
                        color="#454F59"
                        fontSize="14px"
                        lineHeight="20px"
                        fontWeight="600"
                    >{item.label}</Text>
                </Button>
            ))}
        </>
    );
};

export default RightActions;