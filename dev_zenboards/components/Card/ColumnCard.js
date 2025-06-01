import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Text } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { formatCardDate } from '@ZUtils/helper';

const ColumnCard = ({
    title = __('New Card', 'zenboards'),
    date_time = __('01/01/2021', 'zenboards'),
    assignee = __('John Doe', 'zenboards'),
}) => {
    return (
        <Box
            cursor="pointer"
            bg="#ffffff"
            borderRadius="4px"
            border="1px solid"
            borderColor="#ffffff"
            display="flex"
            flexDirection="column"
            boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.20), 0px 1px 2px 0px rgba(20, 26, 36, 0.10)"

        >
            <Text 
                fontSize="16px"
                fontWeight="600"
                color="var(--zenboards-text-color)"
                padding="16px"
                borderBottom="1px solid"
                borderColor="gray.200"
            >
                {title}
            </Text>
            <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                padding="8px"
            >
                {/* TODO: add assignee avatars of assigned people */}
                <DemoAvatars />

                <Text
                    fontSize="12px"
                    fontWeight="500"
                    color="#758191"
                >
                    {formatCardDate(date_time.startDate, date_time.endDate, date_time.time)}
                </Text>
            </Box>
        </Box>
    );
};

export default ColumnCard;



const DemoAvatars = () => {
  return (
    <AvatarGroup gap="0" spaceX="-3" size="xs">
      <Avatar.Root>
        <Avatar.Fallback name="Uchiha Sasuke" />
        <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd" />
      </Avatar.Root>

      <Avatar.Root>
        <Avatar.Fallback name="Baki Ani" />
        <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c" />
      </Avatar.Root>

      <Avatar.Root>
        <Avatar.Fallback name="Uchiha Chan" />
        <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/105421.webp?s=269ff1b2bb9abe3ac1bc443d3a76e863" />
      </Avatar.Root>
      <Avatar.Root variant="solid">
        <Avatar.Fallback>+3</Avatar.Fallback>
      </Avatar.Root>
    </AvatarGroup>
  )
}
