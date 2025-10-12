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
//icons
import { RiCloseLargeLine } from "react-icons/ri";
import { LuArchive } from "react-icons/lu";
import { IoIosArrowDown, IoIosArrowUp, IoMdCheckmark } from "react-icons/io";
import { GoPlus } from "react-icons/go";
import ZBTable from '@ZComponents/Chakra/ZBTable';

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

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const handleDeleteColumn = (column_id) => {
    dispatch(deleteColumn({ column_id, board_id: values.board_id }));
  };

  const taskInput = () => (
    <Box
      display="flex"
      flexDirection="column"
      width="100%"
      gap="8px"
      alignItems="start"
    >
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
          loading={isSubmitting}
          disabled={isSubmitting || !values?.card_title}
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

        {openTaskInput && taskInput()}

        {addTaskBtn && <Button variant="plain" minWidth="auto" width={isListTab ? 'fit-content' : "auto"} onClick={(e) => setOpenTaskInput(true)}> <GoPlus /> {__('Add Task', 'zenboards')} </Button>}
      </Flex>
    </Flex>
  );
};

export default SortableColumn;
