import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Text, Input } from '@chakra-ui/react'; // <-- Input added
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { app_route, copyToClipboard, formatCardDate, formatDateTimeRange, plugin_root_url, site_url } from '@ZUtils/helper';
import ZMenu from '@ZComponents/Chakra/ZBMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard } from '@ZRedux/slices/BoardSlice/cards/cards';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { areAllKeysFilled } from '@ZContainers/frontend/Pages/TaskPage/helper';
import CustomDateDropdown from '@ZContainers/frontend/Pages/TaskPage/TaskDetails/CustomDateSelector';
import ZBTable from '@ZComponents/Chakra/ZBTable';
import Select from "react-select";
import { updateCard } from '@ZRedux/slices/BoardSlice/cards/cards';

//icons
import { MdOutlineEdit } from "react-icons/md";
import { HiOutlineDuplicate } from "react-icons/hi";
import { IoShareOutline, IoShuffle } from "react-icons/io5";
import { LuArchive, LuCheck } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { GoPlus } from 'react-icons/go';
import { CiFlag1 } from 'react-icons/ci';
import { useFormikContext } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';

const cardData = [{}]

const ColumnCard = ({
  title,
  date_time = __('01/01/2021', 'zenboards'),
  assignee = [],
  columnId,
  cardId,
  taskId,
  cardIndex,
  columnIndex,
  openCardId,
  setOpenCardId,
  disableAssigneeEdit = false,
}) => {
  const boards = useSelector((state) => state.boards);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(title);
  useEffect(() => setTitleDraft(title), [title]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [isOpenAddDate, setOpenAddDate] = useState(false);
  const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
  const [openAddMembers, setOpenAddMembers] = useState(false);
  const { values, setFieldValue, handleSubmit } = useFormikContext();
  // Get the actual card data from the form values
  const cardData = values?.columns?.[columnIndex]?.cards?.[cardIndex] || {};
  const { boardId } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentBoardMembers = boards?.data.find((item) => parseInt(item.board_id) === boardId)?.board_assignee || [];

  const handleAssigneeMemberToCard = (member) => {
    dispatch(addMemberToCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_ids: [member?.ID || member?.id] }));
  }

  const handleRemoveMember = (member) => {
    const memberData = { board_id: boardId, column_id: columnId, card_id: cardId, user_id: member?.ID || member?.id };
    dispatch(removeMemberFromCard(memberData));
  }

  const shouldRender = openCardId === cardId && !disableAssigneeEdit;

  useEffect(() => {
    if (searchQuery) {
      const filteredMembers = currentBoardMembers.filter((member) => member?.name.toLowerCase().includes(searchQuery.toLowerCase()));
      setFilteredMembers(filteredMembers);
    } else setFilteredMembers(currentBoardMembers);
  }, [searchQuery, currentBoardMembers]);

  const tabView = localStorage.getItem("zenboard-board-type-view");
  const isListTab = tabView === "List";

  const priorityOptions = [
      { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
      { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
      { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
  ];

  const columnTile = (
    isEditingTitle ? (
      <Flex align="center" gap="8px" w="full">
        <Input
          size="sm"
          value={titleDraft}
          focusRing={"none"}
          onChange={(e) => setTitleDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleDone();
            if (e.key === 'Escape') { setIsEditingTitle(false); setTitleDraft(title); }
          }}
          autoFocus
        />
        <Button
          aria-label="Priority"
          size="xs"
          color="var(--zenboards-text-color)"
          borderRadius="4px"
          border="1px solid #E0E4E8"
          bg="#fff"
          onClick={handleDone}
        >
          <LuCheck/>
        </Button>
      </Flex>
    ) : (
      <Text fontSize={"sm"} fontWeight="normal" color="var(--zenboards-text-color)">{titleDraft}</Text>
    )
  );
  function handleDone() {
    const trimmed = (titleDraft ?? '').trim();
    if (!trimmed) { setIsEditingTitle(false); return; }

    try {
      setFieldValue?.(`columns[${columnIndex}].cards[${cardIndex}].title`, trimmed);
    } catch {}

    dispatch(updateCard({
      id: taskId,
      board_id: boardId,
      column_id: columnId,
      title: trimmed,
    }));

    setIsEditingTitle(false);
  }

  const columnMenu = (
    <ZMenu
      btnStyles={{
        color: "var(--zenboards-text-color)",
        borderRadius: "4px",
        border: "1px solid #E0E4E8 !important",
        bg:"#fff",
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
          icon: <MdOutlineEdit />,
          styles: { fontWeight: '600' },
          onClick: () => setIsEditingTitle(true),
        },
        {
          label: __("Duplicate", "zenboards"),
          value: "duplicate",
          icon: <HiOutlineDuplicate />,
          tag: __('Comming Soon', 'zenboards'),
          disabled: true,
          styles: { fontWeight: '600' },
          onClick: () => {},
        },
        {
          label: __("Share", "zenboards"),
          value: "share",
          icon: <IoShareOutline />,
          styles: { fontWeight: '600' },
          onClick: () => {
            copyToClipboard(site_url + `/workspace/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`)
          },
        },
        {
          label: __("Move", "zenboards"),
          value: "move",
          icon: <IoShuffle />,
          styles: { fontWeight: '600' },
          onClick: () => {},
        },
        {
          label: __("Archive", "zenboards"),
          value: "archive",
          icon: <LuArchive />,
          tag: __('Comming Soon', 'zenboards'),
          disabled: true,
          styles: { fontWeight: '600' },
          onClick: () => dispatch(archiveCard({ columnId, cardId, boardId })),
        },
        {
          label: __("Delete", "zenboards"),
          value: "delete",
          icon: <FaRegTrashCan />,
          styles: {
            color: 'fg.error',
            fontWeight: '600',
            _hover: { bg: 'bg.error', color: 'fg.error' },
          },
          onClick: () => dispatch(deleteCard({ columnId, cardId, boardId })),
        },
      ]}
    />
  );

  const data = {
    columns: [
      { header: "Name", accessor: "name", htmlWidth: "55%", textAlign: "left" },
      { header: "Assignees", accessor: "assignees", htmlWidth: "15%", textAlign: "left" },
      { header: "Date", accessor: "date", htmlWidth: "15%", textAlign: "left" },
      { header: "Priority", accessor: "priority", htmlWidth: "15%", textAlign: "left" },
    ],
    rows: [
      {
        name: (
          <Box
            display="flex"
            alignItems="center"
            justifyContent={"space-between"}
            onClick={() => {
              if (isEditingTitle) return; 
              setOpenCardId(null);
              navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
            }}
          >
            {columnTile}
            {columnMenu}
          </Box>
        ),
        assignees: (
          <>
            <AvatarGroup size="xs" stacking="last-on-top">
                {assignee && assignee?.length > 0 ? assignee.map((item) => (
                    <Avatar.Root size="xs" key={item.name || item.id}>
                        <Avatar.Fallback name={item.name} />
                        <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                    </Avatar.Root>
                )) : "..."}
            </AvatarGroup>
      
            {(openAddMembers) && (
                <SelectAndAddMembers
                    members={filteredMembers}
                    setSearchQuery={setSearchQuery}
                    assignees={assignee}
                    setIsOpen={setOpenAddMembers}
                    suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                    addAction={handleAssigneeMemberToCard}
                    removeAction={handleRemoveMember}
                    top={"90%"}
                    left={"-60%"}
                />
            )}
          </>
        ),
        date: (
          <>
            {areAllKeysFilled(cardData?.date_time) ? (
              <Box display="flex" alignItems="center" gap="4px" padding="4px 8px" bg="#E0E4E8" borderRadius="4px" width="fit-content">
                <FaRegCalendarAlt />
                <Text color="#161A1D" fontSize="12px" fontWeight="500">
                  {formatDateTimeRange ? formatDateTimeRange(cardData?.date_time) : ''}
                </Text>
              </Box>
            ) : (
              <Button
                fontSize="12px"
                fontWeight="400"
                color="#738496"
                bg="transparent"
                height="auto"
                borderRadius="4px"
                border={"1px solid #BAC2CB"}
                padding="8px 4px"
                onClick={() => { setOpenAddDate(prev => !prev); }}
                display="flex"
              >
                <FaRegCalendarAlt />
                {__("Set Dates", "zenboards")}
              </Button>
            )}

            {(isOpenAddDate) && (
                <CustomDateDropdown
                    setIsOpen={setOpenAddDate}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cardData={cardData}
                    top={"45px"}
                    left={"-50%"}
                />
            )}
          </>
        ),
        priority: (
          <>
            <Select
                name="board_type"
                options={priorityOptions}
                placeholder={
                    <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px">
                        <CiFlag1 /> {__('Select Priority', 'zenboards')}
                    </Text>
                }
                className="zenboards-select zenboards-select--width-full zenboards-select--transparent"
                classNamePrefix="zenboards-select"
                value={priorityOptions.find(opt => opt.value === cardData?.priority)}
                onChange={(e) => {
                    setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].priority`, e.value);
                    setFieldValue('column_id', columnId);
                    setFieldValue('task_id', taskId);
                    handleSubmit();
                }}
            />
          </>
        ),
      }
    ]
  };

  return (
    <>
      {isListTab ? (
        <ZBTable
          data={data}
          cellBorderInline={"none"}
          cellPadding={"8px"}
          margin={"0 !important"}
          isHeaderHide={true}
        />
      ) : (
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
              if (isEditingTitle) return;
              setOpenCardId(null);
              navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
            }}
          >
            {columnTile}
            {columnMenu}
          </Flex>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            padding="8px"
          >
            <AvatarGroupList avatars={assignee} isAssignable={false} />

            <Flex flexDirection="column" gap="8px">
              {!areAllKeysFilled(cardData?.date_time) ? (
                <Button
                  onClick={() => { setOpenAddDate(true); setOpenAddDateFromRight(false) }}
                  variant="subtle"
                  width="fit-content"
                  size="xs"
                ><FaRegCalendarAlt /> {__("Set Date", "zenboards")}</Button>
              ) : (
                <Box display="flex" alignItems="center" gap="8px" padding="4px 14px" bg="#E0E4E8" borderRadius="4px" width="fit-content">
                  {areAllKeysFilled(cardData?.date_time) && (
                    <>
                      <FaRegCalendarAlt />
                      <Text color="#161A1D" fontSize="14px" fontWeight="600">
                        {formatDateTimeRange ? formatDateTimeRange(cardData?.date_time) : ''}
                      </Text>
                    </>
                  )}
                </Box>
              )}
            </Flex>

            <Box
              position="absolute"
              top="108px"
              left="340px"
            >
              {(isOpenAddDate || isOpenAddDateFromRight) && (
                <CustomDateDropdown
                  setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                  columnIndex={columnIndex || ''}
                  cardIndex={cardIndex || ''}
                  cardData={cardData}
                />
              )}
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default ColumnCard;
