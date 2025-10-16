import { Box } from '@chakra-ui/react';
import React from 'react';

const MarketingTag = ({tag, color=null}) => {
    return (
        <Box
            alignItems={"center"}
            background={color ? color :"#ffa943"}
            borderRadius={"2px"}
            color={"#fff"}
            display={"inline-flex"}
            fontSize={"10px"}
            height={"fit-content"}
            lineHeight={"1"}
            marginLeft={"3px"}
            padding={"4px 6px"}
            textTransform={"uppercase"}
            transform={"translateY(-10px)"}
        >{tag}</Box>
    );
};

export default MarketingTag;