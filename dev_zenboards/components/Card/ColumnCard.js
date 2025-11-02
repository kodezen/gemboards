import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text, Input, Icon } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { copyToClipboard, formatDateTimeRange, plugin_root_url, site_url } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import AvatarGroupList from '@ZBComponents/AvatarGroup';
import { areAllKeysFilled } from '../../containers/frontend/Pages/TaskView/helper.js';
import CustomDateDropdown from '@ZBContainers/frontend/Pages/TaskView/ViewTask/CustomDateSelector';
import ZBTable from '@ZBComponents/Chakra/ZBTable';
import Select from "react-select";
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormikContext } from 'formik';

//icons
import { MdOutlineEdit } from "react-icons/md";
import { HiOutlineDuplicate } from "react-icons/hi";
import { IoShareOutline, IoShuffle } from "react-icons/io5";
import { LuArchive, LuCheck } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { CiFlag1 } from 'react-icons/ci';
import { RxDragHandleDots2 } from 'react-icons/rx';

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
  listeners
}) => {
  const boards = useSelector((state) => state.boards);
  const { boardId: urlBoardId } = useParams();

  const matchedBoard = boards?.data.find((item) => parseInt(item.board_id) === parseInt(urlBoardId));

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(title);
  useEffect(() => setTitleDraft(title), [title]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [isOpenAddDate, setOpenAddDate] = useState(false);
  const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
  const [openAddMembers, setOpenAddMembers] = useState(false);
  // const { values, setFieldValue, handleSubmit } = useFormikContext();
  // Get the actual card data from the form values
  const cardData = matchedBoard?.columns?.[columnIndex]?.cards?.[cardIndex] || {};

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
  }, [searchQuery]);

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
          <LuCheck />
        </Button>
      </Flex>
    ) : (
      <Flex align="center" gap="8px" w="full">
        {!isListTab && (
          <Button
            {...listeners}
            aria-label="drag"
            // as={RxDragHandleDots2}
            size="sm"
            variant="plain"
            minW="auto"
            height={"auto"}
            padding={0}
            color="var(--zenboards-text-color)"
            cursor="grab"
            zIndex="10"
            _hover={{ bg: 'transparent', color: 'gray.700' }}
            _active={{ cursor: 'grabbing' }}
          >
            <RxDragHandleDots2 />
          </Button>
        )}
        <Text fontSize={"sm"} fontWeight="normal" color="var(--zenboards-text-color)">{titleDraft}</Text>
      </Flex>
    )
  );

  function handleDone() {
    const trimmed = (titleDraft ?? '').trim();
    if (!trimmed) { setIsEditingTitle(false); return; }

    try {
      // setFieldValue?.(`columns[${columnIndex}].cards[${cardIndex}].title`, trimmed);
    } catch { }

    dispatch(updateCard({
      id: taskId,
      board_id: boardId,
      column_id: columnId,
      title: trimmed,
    }));

    setIsEditingTitle(false);
  }

  const columnMenu = (
    <ZBMenu
      btnStyles={{
        color: "var(--zenboards-text-color)",
        bg: "#fff",
        height: "auto",
        _hover: {
          bg: "var(--zenboards-border-color)",
          color: "var(--zenboards-text-color)",
        },
        padding: "4px",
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
          onClick: () => { },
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
          onClick: () => { },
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
      { header: "", accessor: "drag", htmlWidth: "5%", textAlign: "center" },
      { header: "Name", accessor: "name", htmlWidth: "50%", textAlign: "left" },
      { header: "Assignees", accessor: "assignees", htmlWidth: "15%", textAlign: "left" },
      { header: "Date", accessor: "date", htmlWidth: "15%", textAlign: "left" },
      { header: "Priority", accessor: "priority", htmlWidth: "15%", textAlign: "left" },
    ],
    rows: [
      {
        drag: (
          <Button
            {...listeners}
            aria-label="drag"
            // as={RxDragHandleDots2}
            size="sm"
            variant="plain"
            minW="auto"
            height={"auto"}
            padding={0}
            color="var(--zenboards-text-color)"
            cursor="grab"
            zIndex="10"
            _hover={{ bg: 'transparent', color: 'gray.700' }}
            _active={{ cursor: 'grabbing' }}
          >
            <RxDragHandleDots2 />
          </Button>
        ),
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
                onClick={() => { setOpenAddDate(prev => !prev); }}
                display="flex"
                variant="plain"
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
              className="zenboards-select zenboards-select--width-full zenboards-select--transparent zenboards-select--task-view-priority-in-row"
              classNamePrefix="zenboards-select"
              value={priorityOptions.find(opt => opt.value === cardData?.priority)}
              onChange={(e) => {
                // setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].priority`, e.value);
                // setFieldValue('column_id', columnId);
                // setFieldValue('task_id', taskId);
                // handleSubmit();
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
          margin={"0 0 0 -38px !important"}
          width='calc(100% + 38px)'
          isHeaderHide={true}
        />
      ) : (
        <Box
          cursor="pointer"
          bg="#ffffff"
          borderRadius="4px"
          border="1px solid #ffffff"
          display="flex"
          flexDirection="column"
          boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.20), 0px 1px 2px 0px rgba(20, 26, 36, 0.10)"
        >
          <Flex
            padding="16px"
            alignItems="center"
            justifyContent="space-between"
            borderBottom="1px solid var(--zenboards-border-color)"
            onClick={() => {
              if (isEditingTitle) return;
              setOpenCardId(null);
              navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
            }}
          >
            {columnTile}
            {columnMenu}
          </Flex>

          <Flex
            justifyContent="flex-end"
            alignItems="center"
            padding="8px"
          >
            <AvatarGroupList avatars={assignee} isAssignable={true} fontSize='16px' />
          </Flex>
        </Box>
      )}
    </>
  );
};

export default ColumnCard;
