import React from 'react';
import { Box } from '@chakra-ui/react';

const MarketingTag = ({ tag, color = null }) => {
    return (
        <Box
            alignItems="center"
            background={color ? color : "#DCFFF1"}
            borderRadius="4px"
            color="#22A06B"
            display="inline-flex"
            fontSize="10px"
            lineHeight="14px"
            fontWeight="400"
            height="fit-content"
            padding="1px 4px"
            textTransform="uppercase"
            // transform="translateY(-10px)"
        >{tag}</Box>
    );
};

export default MarketingTag;
