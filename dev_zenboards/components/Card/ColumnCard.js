import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Text } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { app_route, formatCardDate } from '@ZUtils/helper';
import ZMenu from '@ZComponents/Menu';
import { ArchiveIcon, CopyIcon, PencilIcon, ShareIcon, ShuffleIcon, TrashIcon } from '../../../assets/StaticIcons';
import { useDispatch } from 'react-redux';
import { archiveCard, deleteCard } from '@ZRedux/slices/BoardSlice/cards/cards';

const ColumnCard = ({
  title = __('New Card', 'zenboards'),
  date_time = __('01/01/2021', 'zenboards'),
  assignee = __('John Doe', 'zenboards'),
  columnId,
  cardId,
  setIsOpenModal
}) => {
  const dispatch = useDispatch();
  const boardId = parseInt(app_route.board_id);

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
      <Flex
        padding="16px"
        alignItems="center"
        justifyContent="space-between"
        borderBottom="1px solid"
        borderColor="gray.200"
        onClick={() => {
          setIsOpenModal(true);
        }}
      >
        <Text
          fontSize="16px"
          fontWeight="600"
          color="var(--zenboards-text-color)"
        >
          {title}
        </Text>
        <ZMenu
          btnStyles={{
            bg: "transparent",
            color: "var(--zenboards-text-color)",
            _hover: {
              bg: "gray.200",
              color: "var(--zenboards-text-color)",
            },
          }}
          positioning={{ placement: "bottom-end" }}
          items={[
            {
              label: __("Edit", "zenboards"),
              value: "edit",
              icon: <PencilIcon />,
              styles: {
                fontWeight: '600',
              },
              onClick: () => { },
            },
            {
              label: __("Duplicate", "zenboards"),
              value: "duplicate",
              icon: <CopyIcon />,
              styles: {
                fontWeight: '600',
              },
              onClick: () => { },
            },
            {
              label: __("Share", "zenboards"),
              value: "share",
              icon: <ShareIcon />,
              styles: {
                fontWeight: '600',
              },
              onClick: () => { },
            },
            {
              label: __("Move", "zenboards"),
              value: "move",
              icon: <ShuffleIcon />,
              styles: {
                fontWeight: '600',
              },
              onClick: () => { },
            },
            {
              label: __("Archive", "zenboards"),
              value: "archive",
              icon: <ArchiveIcon />,
              styles: {
                fontWeight: '600',
              },
              onClick: () => dispatch(archiveCard({ columnId, cardId, boardId })),
            },
            {
              label: __("Delete", "zenboards"),
              value: "delete",
              icon: <TrashIcon />,
              styles: {
                color: 'fg.error',
                fontWeight: '600',
                _hover: {
                  bg: 'bg.error',
                  color: 'fg.error',
                },
              },
              onClick: () => {
                e.stopPropagation();
                dispatch(deleteCard({ columnId, cardId, boardId }))
              },
            },
          ]}
        />
      </Flex>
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