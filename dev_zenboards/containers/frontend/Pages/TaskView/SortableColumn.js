import React, { useState, useMemo, useRef, useEffect, useDeferredValue } from 'react';
import {
  Box, Button, Flex, IconButton, Input, Text, Avatar, AvatarGroup, Icon, Menu, Portal
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import SortableCard from '@ZBComponents/Card/SortableCard';
import { useFormikContext } from 'formik';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useDispatch } from 'react-redux';
import { deleteColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { generateSlug, plugin_root_url } from '@ZBUtils/helper';
import { adjustColor, generatePastelColor } from './helper.js';
import ZBEditableText from '@ZBComponents/Chakra/ZBEditableText';
import Select from "react-select";
import { IoIosArrowDown, IoIosArrowUp, IoMdCheckmark } from "react-icons/io";
import { LuArchive } from "react-icons/lu";
import { RiArrowDownSLine, RiArrowDropUpLine, RiArrowUpSLine, RiCloseLargeLine } from "react-icons/ri";
import { FiUserPlus, FiCalendar, FiFlag } from "react-icons/fi";
import { CiFlag1 } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import ZBTable from '@ZBComponents/Chakra/ZBTable';
import CustomDateDropdown from './ViewTask/CustomDateSelector.js';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers/index.js';
import { setTaskPriority } from '@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions';
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards'; 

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
  const dispatch = useDispatch();
  const colorRef = useRef(generatePastelColor(String(column?.id)));

  const baseBg = column?.column_color || colorRef.current;
  const editableBg = useMemo(() => adjustColor(baseBg, -6), [baseBg]);
  const editableBgHovered = useMemo(() => adjustColor(baseBg, -12), [baseBg]);
  const editableColor = useMemo(() => adjustColor(baseBg, -50), [baseBg]);

  const getColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
  const tabView = localStorage.getItem("zenboard-board-type-view") || "Grid";
  const isListTab = tabView === "List";
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getColumnToggleKey(column.id));
    return toggleState === null ? false : toggleState === 'true';
  });
  const showCards = !isListTab || toggleOn;
  const [openTaskInput, setOpenTaskInput] = useState(false);

  const [newTask, setNewTask] = useState({
    title: '',
    assignees: [],   
    priority: '',    
    dueDate: null,   
  });

  const [openAddMembers, setOpenAddMembers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const currentBoardMembers = values?.board_members || [];

  // keep filtered list in sync
  const deferredQuery = useDeferredValue(searchQuery);

  // const filteredMembers = useMemo(() => {
  //   const list = currentBoardMembers || [];
  //   const q = (deferredQuery ?? '').trim().toLowerCase();
  //   if (!q) return list;
  //   return list.filter(m => (m?.name || '').toLowerCase().includes(q));
  // }, [currentBoardMembers, deferredQuery]);

  const [openAddDate, setOpenAddDate] = useState(false);

  const priorityOptions = [
    { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
    { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
    { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
  ];

  const handleUpdateCardPriority = (card, priority) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === column.id
          ? { ...col, cards: (col.cards || []).map(c => c.task_id === card.task_id ? { ...c, priority } : c) }
          : col
      )
    );

    dispatch(setTaskPriority({
      task_id: card.task_id,
      priority,
      board_id: values.board_id,
      column_id: column.id,
    }));
  };

  const handleUpdateCardDate = (card, date) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === column.id
          ? { ...col, cards: (col.cards || []).map(c => c.task_id === card.task_id ? { ...c, due_date: date } : c) }
          : col
      )
    );

    const updatedTask = {
      id: card.task_id,
      title: card.title,
      content: card.description,
      excerpt: "",
      card_data: {
        board_id: card.board_id ?? values.board_id,
        column_id: card.column_id ?? column.id,
        due_date: date,
        sort_order: card.sort_order || 0,
        sprint_id: card.sprint_id || 0,
        archived: card.archived || false,
      },
    };

    dispatch(updateCard(updatedTask));
  };

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns?.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const handleDeleteColumn = (column_id) => {
    dispatch(deleteColumn({ column_id, board_id: values.board_id }));
  };

  const addAssigneeLocal = (member) => {
    setNewTask((prev) => {
      if (prev.assignees.some((m) => (m.ID || m.id) === (member.ID || member.id))) return prev;
      return { ...prev, assignees: [...prev.assignees, member] };
    });
  };
  const removeAssigneeLocal = (member) => {
    setNewTask((prev) => ({
      ...prev,
      assignees: prev.assignees.filter((m) => (m.ID || m.id) !== (member.ID || member.id))
    }));
  };

  const [editableValue, setEditableValue] = useState(column?.title ?? column?.res?.title);
  const handleEditableChange = (details) => {
    setEditableValue(details.value);
    setFieldValue('column_id', column?.id ?? column.res.id);
    setFieldValue('column_title', details.value);
    setFieldValue('column_slug', generateSlug(details.value));
    setFieldValue('sort_order', column?.sort_order ?? column.res.sort_order);
  };

  const tableHeaderData = {
    columns: [
      { header: "Name", accessor: "name", htmlWidth: "55%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Assignees", accessor: "assignees", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Date", accessor: "date", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
      { header: "Priority", accessor: "priority", htmlWidth: "15%", textAlign: "left", color:'#586774', fontWeight:"medium", background:"none", borderInline:"none", padding:"16px 7px !important", textTransform:'none' },
    ],
    rows: [{ name: "", assignees: "", date: "", priority: '' }]
  };

  const formatDate = (d) => {
    if (!d) return '';
    try {
      const date = typeof d === 'string' ? new Date(d) : d;
      return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return String(d);
    }
  };

  const listTaskRow = () => (
    <Flex
      role="row"
      align="center"
      gap="8px"
      p="8px 12px"
      borderBottom="1px solid var(--zenboards-border-color)"
    >
      {/* Name (55%) */}
      <Box flexBasis="55%" flexShrink={0}>
        <Flex align="center" justifyContent="space-between" gap="8px">
          <Input
            name="card_title"
            placeholder={__('Enter task name', 'zenboards')}
            value={newTask.title}
            size="xs"
            onChange={(e) => {
              const value = e.target.value;
              setNewTask((prev) => ({ ...prev, title: value }));
              setCurrentColumnId(column?.id);
              setFieldValue('card_title', value);
              setFieldValue('card_slug', generateSlug(value));
              setFieldValue('column_id', column?.id);
            }}
            padding={0}
            style={{
                caretColor: 'var(--zenboards-primary-color)',
                outline: 'none',
                border: 'none',
            }}
          />

          <Flex align="center" gap="6px">
            {/* Rgiht now commented. Will be used later */}
            {/* Assignees picker button */}
            {/* <Box position="relative">
              <Button
                aria-label="Assign"
                size="xs"
                color="var(--zenboards-text-color)"
                borderRadius="4px"
                border="1px solid var(--zenboards-border-color)"
                bg="#fff"
                onClick={() => setOpenAddMembers(!openAddMembers)}
                leftIcon={<FiUserPlus />}
              >
                <FiUserPlus />
              </Button>
              {openAddMembers && (
                <SelectAndAddMembers
                  members={filteredMembers}
                  setSearchQuery={setSearchQuery}
                  assignees={newTask.assignees}
                  setIsOpen={setOpenAddMembers}
                  suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                  addAction={addAssigneeLocal}
                  removeAction={removeAssigneeLocal}
                  top="43px"
                  left="-85px"
                />
              )}
            </Box> */}

            {/* Date picker */}
            <Box position="relative">
              {/* <Button
                aria-label="Date"
                size="xs"
                color="var(--zenboards-text-color)"
                borderRadius="4px"
                border="1px solid var(--zenboards-border-color)"
                bg="#fff"
                onClick={() => setOpenAddDate((p) => !p)}
                leftIcon={<FiCalendar />}
              >
                <FiCalendar />
              </Button>
              {(openAddDate && openTaskInput) && (
                <CustomDateDropdown
                  setIsOpen={setOpenAddDate}
                  columnIndex={columnIndex}
                  onDateChange={(dateVal) => {
                    setNewTask((prev) => ({ ...prev, dueDate: dateVal }));
                    setFieldValue('due_date', dateVal);
                    setFieldValue('column_id', column?.id);
                  }}
                  top="43px"
                  left="-85px"
                />
              )} */}
            </Box>

            {/* Priority select */}
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button
                  aria-label="Priority"
                  size="xs"
                  color="var(--zenboards-text-color)"
                  borderRadius="4px"
                  height="auto"
                  padding={1}
                  border="1px solid var(--zenboards-border-color)"
                  bg="transparent"
                >
                  {/* {newTask.priority
                    ? newTask.priority.charAt(0).toUpperCase() + newTask.priority.slice(1)
                    : <FiFlag />} */}
                  <FiFlag />
                </Button>
              </Menu.Trigger>

              <Portal>
                <Menu.Positioner>
                  <Menu.Content minW="180px" p="4px">
                    <Menu.Item
                      value="high"
                      onClick={() => {
                        setNewTask(prev => ({ ...prev, priority: 'high' }));
                        setFieldValue('priority', 'high');
                        setFieldValue('column_id', column?.id);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <CiFlag1 />
                        <Text as="span" color="#C9372C">{__('High', 'zenboards')}</Text>
                      </span>
                    </Menu.Item>

                    <Menu.Item
                      value="medium"
                      onClick={() => {
                        setNewTask(prev => ({ ...prev, priority: 'medium' }));
                        setFieldValue('priority', 'medium');
                        setFieldValue('column_id', column?.id);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <CiFlag1 />
                        <Text as="span" color="#E2B203">{__('Medium', 'zenboards')}</Text>
                      </span>
                    </Menu.Item>

                    <Menu.Item
                      value="low"
                      onClick={() => {
                        setNewTask(prev => ({ ...prev, priority: 'low' }));
                        setFieldValue('priority', 'low');
                        setFieldValue('column_id', column?.id);
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <CiFlag1 />
                        <Text as="span" color="#454F59">{__('Low', 'zenboards')}</Text>
                      </span>
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>

            {/* Actions */}
            <Button
              size="xs"
              bg="var(--zenboards-border-color)"
              color="#454F59"
              onClick={(e) => {
                e.stopPropagation();
                setOpenTaskInput(false);
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
              }}
              padding="2px 8px"
              height="auto"
              boxShadow="0 0 0 1px #CBD1D7 inset;"
            >
              {__('Cancel', 'zenboards')}
            </Button>
            <Button
              size="xs"
              bg="var(--zenboards-primary-color)"
              color="#FFF"
              isDisabled={isSubmitting || !newTask.title}
              onClick={() => {
                setFieldValue('assignees', newTask.assignees);
                setFieldValue('priority', newTask.priority || null);
                setFieldValue('due_date', newTask.dueDate || null);
                setFieldValue('column_id', column?.id);
                handleSubmit();
                setOpenTaskInput(false);
                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
              }}
              padding="2px 8px"
              height="auto"
            >
              {__('Save', 'zenboards')}
            </Button>
          </Flex>
        </Flex>
      </Box>

      {/* Assignees (15%) */}
      <Box flexBasis="15%" flexShrink={0} position="relative">
        <AvatarGroup size="sm" max={4}>
          {newTask.assignees.map((member) => (
            <Avatar
              key={member?.ID || member?.id}
              name={member?.name || 'User'}
              src={member?.src ? member.src : `${plugin_root_url}/assets/images/avatar_placeholder.png`}
            />
          ))}
        </AvatarGroup>
      </Box>

      {/* Date (15%) */}
      <Box flexBasis="15%" flexShrink={0} position="relative">
        <Text fontSize="sm" color="gray.700">{formatDate(newTask.dueDate)}</Text> {/* Date is not showing here */}
      </Box>

      {/* Priority (15%) */}
      <Box flexBasis="15%" flexShrink={0}>
        <Flex align="center" gap="6px">
          {newTask.priority ? <CiFlag1 /> : null}
          <Text fontSize="sm" color="gray.700">
            {newTask.priority
              ? newTask.priority.charAt(0).toUpperCase() + newTask.priority.slice(1)
              : ''}
          </Text>
        </Flex>
      </Box>
    </Flex>
  );

  const gridTaskBox = () => (
    <Box display="flex" flexDirection="column" width="100%" gap="8px" alignItems="start">
      <Input
        width="100%"
        bg="#FFF"
        name="card_title"
        placeholder={__('Enter task name', 'zenboards')}
        value={newTask.title}
        onChange={(e) => {
          const value = e.target.value;
          setNewTask((prev) => ({ ...prev, title: value }));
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
          isDisabled={isSubmitting || !newTask.title}
          onClick={() => {
            setFieldValue('assignees', newTask.assignees);
            setFieldValue('priority', newTask.priority || null);
            setFieldValue('due_date', newTask.dueDate || null);
            setFieldValue('column_id', column?.id);
            handleSubmit();
            setOpenTaskInput(false);
            setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
          }}
        >
          {__('Save', 'zenboards')}
        </Button>
        <Button
          variant="solid"
          size="xs"
          onClick={(e) => {
            e.stopPropagation();
            setOpenTaskInput(false);
            setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
          }}
        >
          {__('Close', 'zenboards')}
        </Button>
      </Box>
    </Box>
  );

  const data = tableHeaderData;

  return (
    <Flex width="100%" alignItems="flex-start" gap={isListTab ? "4px" : "0px"}>
      {isListTab && (
        <Button
          onClick={() => setToggleOn(prev => {
            const newValue = !prev;
            localStorage.setItem(getColumnToggleKey(column.id), newValue);
            return newValue;
          })}
          variant="plain"
          minWidth="auto"
          height="auto"
          padding={1}
          marginTop="6px"
          _hover={{ bg: 'var(--zenboards-secondary-color)' }}
        >
          {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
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
        borderRadius="6px"
        p={`${tabView === "Grid" ? "6px" : "0px"}`}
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
          gap={isListTab ? "4px" : "0px"}
          borderRadius="4px"
          height={isListTab ? "40px" : "auto"}
          bg={isListTab ? baseBg : ""}
        >
          <ZBEditableText
            value={editableValue}
            onValueChange={handleEditableChange}
            onSubmit={handleSubmit}
            placeholder={__('Click to edit', 'zenboards')}
            fontWeight="500"
            bg={editableBg}
            color={editableColor}
            hoveredBg={editableBgHovered}
            isSubmitting={isSubmitting}
          />

          <Box display="flex" gap="4px" alignItems="center">
            <ZBMenu
              btnStyles={{ bg: 'transparent' }}
              items={[
                {
                  label: __('Delete', 'zenboards'),
                  value: 'delete',
                  icon: <LuArchive />,
                  styles: {
                    color: 'fg.error',
                    fontWeight: '600',
                    _hover: { bg: 'bg.error', color: 'fg.error' },
                  },
                  onClick: () => handleDeleteColumn(column?.id),
                },
              ]}
            />

            {!openTaskInput && (
              <Button
                variant="plain"
                justifyContent="flex-start"
                gap="4px"
                minWidth="auto"
                height="auto"
                padding={tabView !== "List" && 0}
                onClick={() => setOpenTaskInput(true)}
              >
                <GoPlus /> {tabView === "List" && __('Add Task', 'zenboards')}
              </Button>
            )}
          </Box>
        </Box>

        {showCards && (
          <>
            {isListTab && (column?.cards?.length ?? 0) > 0 && (
              <ZBTable data={data} margin="0 !important" isBodyHide />
            )}

            {column?.cards && (
              <SortableContext
                key={`${column?.sort_order}-${column?.cards?.length ?? 0}`}
                items={column?.cards?.map(card => `card-${card?.id}`)}
                strategy={verticalListSortingStrategy}
              >
                {(column?.cards?.length ?? 0) > 0 && column.cards.map((card, cardIndex) => (
                  <SortableCard
                    key={card?.id}
                    card={card}
                    columnId={column?.id}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cards={column?.cards ?? []}
                    onReorder={handleCardReorder}
                    openCardId={openCardId}
                    setOpenCardId={setOpenCardId}
                    onCardPriorityChange={(priority) => handleUpdateCardPriority(card, priority)}
                    onCardDateChange={(dateVal) => handleUpdateCardDate(card, dateVal)}
                  />
                ))}
              </SortableContext>
            )}
          </>
        )}

        {openTaskInput && (isListTab ? listTaskRow() : gridTaskBox())}

        {!openTaskInput && showCards && (
          <Button
            variant="plain"
            justifyContent="flex-start"
            gap="4px"
            minWidth="auto"
            height="auto"
            width={isListTab ? 'fit-content' : "auto"}
            padding="4px 8px"
            marginTop={isListTab ? "8px" : "0px"}
            onClick={() => setOpenTaskInput(true)}
          >
            <GoPlus /> {__('Add Task', 'zenboards')}
          </Button>
        )}
      </Flex>
    </Flex>
  );
};

export default SortableColumn;
