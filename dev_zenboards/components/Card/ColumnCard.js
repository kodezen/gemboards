import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Text } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { app_route, formatCardDate } from '@ZUtils/helper';
import ZMenu from '@ZComponents/Menu';
import { ArchiveIcon, CopyIcon, PencilIcon, ShareIcon, ShuffleIcon, TrashIcon } from '../../../assets/StaticIcons';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard } from '@ZRedux/slices/BoardSlice/cards/cards';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';

const ColumnCard = ({
  title = __('New Card', 'zenboards'),
  date_time = __('01/01/2021', 'zenboards'),
  assignee = [],
  columnId,
  cardId,
  setIsOpenModal,
  cardIndex,
  columnIndex,
  openCardId,
  setOpenCardId,
  disableAssigneeEdit = false,
}) => {
  const boards = useSelector((state) => state.boards);

  const dispatch = useDispatch();
  const boardId = parseInt(app_route.board_id);

  const currentBoardMembers = boards?.data.find((item) => parseInt(item.board_id) === boardId)?.board_assignee;

  const handleAssigneeMemberToCard = (member) => {
    dispatch(addMemberToCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: member?.ID || member?.id }));
  }

  const shouldRender = openCardId === cardId && !disableAssigneeEdit;

  // console.log("disableAssigneeEdit: ", disableAssigneeEdit, "openCardId: ", openCardId, "cardId: ", cardId, "shouldRender: ", shouldRender);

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
              onClick: () => dispatch(deleteCard({ columnId, cardId, boardId })),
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
        <Box position={shouldRender ? "relative" : ''}>
          <AvatarGroup gap="0" spaceX="-3" size="xs" onClick={(e) => e.stopPropagation()}>
            {assignee.length > 0 ? assignee.map((member) => (
              <Avatar.Root key={member.id}>
                <Avatar.Fallback name={member.name} />
                <Avatar.Image src={member.avatar} />
              </Avatar.Root>
            )) : (
              <Avatar.Root onClick={() => {
                setOpenCardId(prev => prev === cardId ? null : cardId);
              }}>
                <Avatar.Fallback name="+" />
                <Avatar.Image src="" />
              </Avatar.Root>
            )}
          </AvatarGroup>

          {shouldRender && (
            <SelectAndAddMembers
              key={`card-${cardId}-${disableAssigneeEdit ? 'disabled' : 'enabled'}`}
              setIsOpen={setOpenCardId}
              suffix="column-card"
              members={currentBoardMembers}
              addAction={handleAssigneeMemberToCard}
            />
          )}

        </Box>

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