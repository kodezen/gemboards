import React, { useState, useMemo, useRef } from 'react';
import { Box, Button, Editable, EditablePreview, Flex, IconButton, Input, Text, } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SortableCard from '@ZComponents/Card/SortableCard';
import { useFormikContext } from 'formik';
import ZBMenu from '@ZComponents/Chakra/ZBMenu';
import { useDispatch } from 'react-redux';
import { deleteColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { generateSlug } from '@ZUtils/helper';
import { adjustColor, generatePastelColor } from './helper.js';
import ZBEditableText from '@ZComponents/Chakra/ZBEditableText';
import { Avatar, AvatarGroup, Icon } from "@chakra-ui/react";
import Select from "react-select";
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';

//icons
import { CiFlag1 } from "react-icons/ci";
import { FaRegCalendarAlt } from "react-icons/fa";
import { RiCloseLargeLine } from "react-icons/ri";
import { LuArchive } from "react-icons/lu";
import { IoIosArrowDown, IoIosArrowUp, IoMdCheckmark } from "react-icons/io";
import { FiUserPlus, FiCalendar, FiFlag } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import ZBTable from '@ZComponents/Chakra/ZBTable';
import CustomDateDropdown from './TaskDetails/CustomDateSelector.js';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers/index.js';
import { useEffect } from 'react';

const SortableColumn = ({
  index: columnIndex,
  column,
  columns,
  setColumns,
  setCurrentColumnId,
  openCardId,
  setOpenCardId,
}) => {
  const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: `column-${column.id}` });
  const [openTaskInput, setOpenTaskInput] = useState(false);
  const [isValueChanged, setIsValueChanged] = useState(true);
  const [editableValue, setEditableValue] = useState(column?.title ?? column?.res?.title);
  const dispatch = useDispatch();
  const colorRef = useRef(generatePastelColor(String(column?.id)));
  const baseBg = colorRef.current;
  const editableBg = useMemo(() => adjustColor(baseBg, -12), [baseBg]);
  const editableColor = useMemo(() => adjustColor(baseBg, -50), [baseBg]);
  const getColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
  const tabView = localStorage.getItem("zenboard-board-type-view") || "Grid";
  const isListTab = tabView === "List";
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getColumnToggleKey(column.id));
    return toggleState === null ? false : toggleState === 'true';
  });
  const showCards = !isListTab || toggleOn;
  const addTaskBtn = showCards && !openTaskInput;
  const cardData = column?.cards?.[0] || {};
  const taskPriority = [];
  const [openAddDate, setOpenAddDate] = useState(false);
  const [openAddMembers, setOpenAddMembers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMembers, setFilteredMembers] = useState([]);
  const currentBoardMembers = values?.board_members || [];

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns?.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const handleDeleteColumn = (column_id) => {
    dispatch(deleteColumn({ column_id, board_id: values.board_id }));
  };

  const handleAddMember = (member) => {
      // const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
      // dispatch(addMemberToCard(memberData));
  }

  const handleRemoveMember = (member) => {
      // const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
      // dispatch(removeMemberFromCard(memberData));
  }

  // useEffect(() => {
  //     if (searchQuery) {
  //         const filteredMembers = currentBoardMembers.filter((member) => member?.name.toLowerCase().includes(searchQuery.toLowerCase()));
  //         setFilteredMembers(filteredMembers);
  //     } else setFilteredMembers(currentBoardMembers);
  // }, [searchQuery, currentBoardMembers]);

  const priorityOptions = [
      { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
      { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
      { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
  ];

  const listTaskRow = () => (
    <Flex
      role="row"
      align="center"
      gap="8px"
      px="12px"
      py="8px"
      mr={"10px"}
      bg="#FFF"
      borderRadius="md"
      border="1px solid"
      borderColor="gray.200"
    >
      {/* Name (55%) */}
      <Box flexBasis="55%" flexShrink={0}>
        <Flex align="center" justifyContent={"space-between"} gap="8px">
          <Input
            width="fit-content"
            minWidth={"100px"}
            name="card_title"
            placeholder="Enter task name"
            onChange={(e) => {
              const value = e.target.value;
              setCurrentColumnId(column?.id);
              setFieldValue('card_title', value);
              setFieldValue('card_slug', generateSlug(value));
              setFieldValue('column_id', column?.id);
            }}
          />
          <Flex align="center" gap="4px">
            <Button
                aria-label="Assign"
                size="xs"
                color= "var(--zenboards-text-color)"
                borderRadius= "4px"
                border= "1px solid #E0E4E8"
                bg="#fff"
                outline="none"
                onClick={(e) => e.stopPropagation()}
            >
                <FiUserPlus />
            </Button>
            <Button
                aria-label="Date"
                size="xs"
                color= "var(--zenboards-text-color)"
                borderRadius= "4px"
                border= "1px solid #E0E4E8"
                bg="#fff"
                outline="none"
                onClick={(e) => e.stopPropagation()}
            >
                <FiCalendar />
            </Button>
            <Button
                aria-label="Priority"
                size="xs"
                color= "var(--zenboards-text-color)"
                borderRadius= "4px"
                border= "1px solid #E0E4E8"
                bg="#fff"
                outline="none"
                onClick={(e) => e.stopPropagation()}
            >
                <FiFlag />
            </Button>
            <Button
              size="xs"
              bg={"#E0E4E8"}
              ml={"8px"}
              color={"#454F59"}
              onClick={(e) => {
                e.stopPropagation();
                setOpenTaskInput(false);
              }}
              leftIcon={<RiCloseLargeLine />}
            >
              {__('Cancel', 'zenboards')}
            </Button>
            <Button
              size="xs"
              bg="var(--zenboards-primary-color)"
              color="#FFF"
              isDisabled={isSubmitting || !values?.card_title}
              onClick={handleSubmit}
              leftIcon={<IoMdCheckmark />}
            >
              {__('Save', 'zenboards')}
            </Button>
          </Flex>
        </Flex>
      </Box>

      {/* Assignees (15%) */}
      <Box flexBasis="15%" flexShrink={0} position={"relative"}>
        <AvatarGroup size="xs" stacking="last-on-top">
          {/* Show added assignees here */}
          {cardData?.assignee?.map((item) => (
              <Avatar.Root size="xs" key={item.name}>
                  <Avatar.Fallback name={item.name} />
                  <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
              </Avatar.Root>
          ))}
          <Avatar.Root size="xs" onClick={() => { setOpenAddMembers(prev => !prev) }} cursor="pointer">
              <Avatar.Fallback>
                  <Icon as={GoPlus} fontSize="20px" />
              </Avatar.Fallback>
          </Avatar.Root>
      </AvatarGroup>

      {(openAddMembers && openTaskInput) && (
          <SelectAndAddMembers
              members={filteredMembers}
              setSearchQuery={setSearchQuery}
              assignees={cardData?.assignee}
              setIsOpen={ setOpenAddMembers}
              suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
              addAction={handleAddMember}
              removeAction={handleRemoveMember}
              top={"45px"}
              left={"-50%"}
          />
      )}
      </Box>

      {/* Date (15%) */}
      <Box flexBasis="15%" flexShrink={0} position={"relative"}>
        <Button
            fontSize="12px"
            fontWeight="400"
            color="#738496"
            bg="transparent"
            height="auto"
            borderRadius="4px"
            border={"1px solid #BAC2CB"}
            padding="8px 4px"
            onClick={() => { setOpenAddDate(prev=> !prev); }}
            display="flex"
        >
            <FaRegCalendarAlt />
            {__("Set Dates", "zenboards")}
        </Button>
        {(openAddDate && openTaskInput) && (
            <CustomDateDropdown
                setIsOpen={setOpenAddDate}
                columnIndex={columnIndex}
                // cardIndex={cardIndex}
                cardData={cardData}
                top={"45px"}
                left={"-50%"}
            />
        )}
      </Box>

      {/* Priority (15%) */}
      <Box flexBasis="15%" flexShrink={0}>
        <Select
            name="board_type"
            options={priorityOptions}
            placeholder={
                <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px">
                    <CiFlag1 /> {__('Select Priority', 'zenboards')}
                </Text>
            }
            className="zenboards-select zenboards-select--width-full"
            classNamePrefix="zenboards-select"
            defaultValue={priorityOptions.find(opt => opt.value === (taskPriority.length > 0 ? taskPriority[0].value : ''))}
            onChange={(e) => {
                setFieldValue('priority', e.value)
                setFieldValue('column_id', cardData?.column_id);
                setFieldValue('task_id', cardData?.task_id);
                handleSubmit();
            }}
        />
      </Box>
    </Flex>
  );

  const gridTaskBox = () => (
    <Box display="flex" flexDirection="column" width="100%" gap="8px" alignItems="start">
      <Input
        width="100%"
        bg="#FFF"
        name="card_title"
        placeholder="Enter task name"
        onChange={(e) => {
          const value = e.target.value;
          setCurrentColumnId(column?.id);
          setFieldValue('card_title', value);
          setFieldValue('card_slug', generateSlug(value));
          setFieldValue('column_id', column?.id);
        }}
      />
      <Box display="flex" alignItems="center" gap="8px">
        <Button
          variant="solid"
          size="xs"
          bg="var(--zenboards-primary-color)"
          color="#FFF"
          isDisabled={isSubmitting || !values?.card_title}
          onClick={handleSubmit}
        >
          {__('Save', 'zenboards')}
        </Button>
        <Button
          variant="solid"
          size="xs"
          onClick={(e) => {
            e.stopPropagation();
            setOpenTaskInput(false);
          }}
        >
          {__('Close', 'zenboards')}
        </Button>
      </Box>
    </Box>
  );


  const handleEditableChange = (details) => {
    setEditableValue(details.value);
    setFieldValue('column_id', column?.id ?? column.res.id);
    setFieldValue('column_title', details.value);
    setFieldValue('column_slug', generateSlug(details.value));
    setFieldValue('sort_order', column?.sort_order ?? column.res.sort_order);
  };

  const data = {
    columns: [
      { header: "Name", accessor: "name", htmlWidth: "55%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Assignees", accessor: "assignees", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Date", accessor: "date", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Priority", accessor: "priority", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
    ],
    rows: [
      {
        name: "",
        assignees: "",
        date: "",
        priority: ''
      }
    ]
  };

  return (
    <Flex width="100%" alignItems={`${toggleOn ? "flex-start" : "center"}`}>
      {isListTab && (
        <Button
          onClick={() => setToggleOn(prev => {
            const newValue = !prev;
            localStorage.setItem(getColumnToggleKey(column.id), newValue);
            return newValue;
          })}
          variant="plain"
          minWidth="auto"
          padding={0}
          marginTop={`${toggleOn ? "12px" : "0"}`}
        >
          {toggleOn ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </Button>
      )}

      <Flex
        key={`column_${column.id}`}
        ref={setNodeRef}
        style={{
          transform: CSS.Transform.toString(transform),
          transition,
          opacity: isDragging ? 0.5 : 1,
        }}
        borderColor="gray.200"
        borderRadius="md"
        p="12px"
        gap={isListTab ? "0px" : "8px"}
        direction="column"
        width={`${tabView === "Grid" ? "256px" : "100%"}`}
        bg={isListTab ? "" : baseBg}
      >
        <Box
          {...attributes}
          {...listeners}
          display="flex"
          justifyContent={!isListTab && "space-between"}
          alignItems="center"
          cursor="grab"
          padding={isListTab ? "4px" : "0px"}
          gap={isListTab ? "6px" : "0px"}
          borderRadius="4px"
          bg={isListTab ? baseBg : ""}
        >
          <ZBEditableText
            value={editableValue}
            onValueChange={handleEditableChange}
            onSubmit={handleSubmit}
            placeholder="Click to edit"
            fontSize="14px"
            fontWeight="600"
            width="auto"
            bg={editableBg}
            color={editableColor}
            isSubmitting={isSubmitting}
          />

          <Box display="flex" gap="8px" alignItems="center">
            <ZBMenu
              btnStyles={{ bg: 'transparent', }}
              items={[
                {
                  label: __('Delete', 'zenboards'),
                  value: 'delete',
                  icon: <LuArchive />,
                  styles: {
                    color: 'fg.error',
                    fontWeight: '600',
                    _hover: {
                      bg: 'bg.error',
                      color: 'fg.error',
                    },
                  },
                  onClick: () => handleDeleteColumn(column?.id),
                },
              ]}
            />

            {!openTaskInput && (
              <Button
                variant="plain"
                onClick={(e) => setOpenTaskInput(true)}
                padding={0}
                minWidth="auto"
              >
                <GoPlus /> {tabView === "List" && __('Add Task', 'zenboards')}
              </Button>
            )}
          </Box>
        </Box>

        {showCards && (
          <>
            {isListTab && column?.cards.length > 0 && (
              <ZBTable
                data={data}
                margin='0 !important'
                isBodyHide={true}
              />
            )}

            {column?.cards && (
              <SortableContext
                key={`${column?.sort_order}-${column?.cards?.length ?? 0}`} // key changes when cards are added
                items={column?.cards?.map(card => `card-${card?.id}`)}
                strategy={verticalListSortingStrategy}
              >
                {column?.cards?.length > 0 && column?.cards?.map((card, cardIndex) => (
                  <SortableCard
                    key={card?.sort_order}
                    card={card}
                    columnId={column?.id}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cards={column?.cards ?? []}
                    onReorder={handleCardReorder}
                    openCardId={openCardId}
                    setOpenCardId={setOpenCardId}
                  />
                ))}
              </SortableContext>
            )}
          </>
        )}

        {openTaskInput && (isListTab ? listTaskRow() : gridTaskBox())}

        {addTaskBtn && <Button variant="plain" minWidth="auto" width={isListTab ? 'fit-content' : "auto"} onClick={(e) => setOpenTaskInput(true)}> <GoPlus /> {__('Add Task', 'zenboards')} </Button>}

      </Flex>
    </Flex>
  );
};

export default SortableColumn;
