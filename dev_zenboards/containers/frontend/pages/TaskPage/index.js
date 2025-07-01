import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
  Box, Button, Flex, Field, Input, Text, IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from '@chakra-ui/react';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import SortableColumn from './SortableColumn';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import Loader from '@ZComponents/Loader';

import './styles.scss';
import { createColumn, updateColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { Formik } from 'formik';
import { getBoardInitialValue, getUpdatedValues } from './helper';
import { createCard, updateCard } from '@ZRedux/slices/BoardSlice/cards/cards';
import { generateSlug } from '@ZUtils/helper';
import TaskDrawer from './TaskDrawer/TaskDrawer';
import { getMemberListOfBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

const TaskPage = () => {
  const boards = useSelector((state) => state.boards);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [openColumnInput, setOpenColumnInput] = useState(false);
  const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
  const [currentColumnId, setCurrentColumnId] = useState(null);
  const [openCardId, setOpenCardId] = useState(null);

  const dispatch = useDispatch();
  // const boardId = parseInt(app_route.board_id);
  const { boardId: urlBoardId } = useParams();

  const matchedBoard = boards?.data.find((item) => parseInt(item.board_id) === parseInt(urlBoardId));
  const [columns, setColumns] = useState(matchedBoard?.columns ?? []);


  useEffect(() => {
    setIsLoading(true);
    dispatch(getBoard(urlBoardId)).then(({ payload }) => {
      setColumns(payload.columns);
      dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
        setIsLoading(false);
      });
    });
  }, [urlBoardId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  // Triggered when a drag action starts
  const handleDragStart = (event) => {
    const { active } = event;
    const { id } = active;

    // Find the card being dragged based on its unique ID
    const foundCard = columns
      .flatMap((col) => col.cards) // Flatten all cards from all columns
      .find((card) => `card-${card.id}` === active.id); // Look for the matching card

    // If the card exists, set it as the currently active card (for styling or tracking)
    if (foundCard) setActiveCard(foundCard);
  };

  // Triggered when a drag action ends (either a card or a column is dropped)
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveCard(null); // Clear the active card (drag state cleanup)

    // If nothing is hovered or dragged item is dropped in same position, do nothing
    if (!over || active.id === over.id) return;

    // Check if a column (not a card) is being dragged
    const isActiveColumn = active.id.startsWith('column-');
    const isOverColumn = over.id.startsWith('column-');

    // If both active and over items are columns, reorder columns
    if (isActiveColumn && isOverColumn) {
      const activeColumnId = active.id.replace('column-', '');
      const overColumnId = over.id.replace('column-', '');

      const oldIndex = columns.findIndex(c => `${c.id}` === activeColumnId);
      const newIndex = columns.findIndex(c => `${c.id}` === overColumnId);

      const newColumns = [...columns];
      const [movedColumn] = newColumns.splice(oldIndex, 1); // Remove the dragged column
      newColumns.splice(newIndex, 0, movedColumn); // Insert it at the new position

      setColumns(newColumns); // Update state with new column order
      return;
    }

    if (active.id.startsWith('card-') && over.id) {
      // Extract clean IDs
      const activeCardId = active.id.replace('card-', '');
      // const overId = over.id.replace(/(card|column)-/, '');
      let overCardId = null;
      let overColumnId = null;

      if (over.id.startsWith('card-')) {
        overCardId = over.id.replace('card-', '');
      } else if (over.id.startsWith('column-')) {
        overColumnId = over.id.replace('column-', '');
      }


      // Otherwise, we're dragging a card — prepare to move it
      let sourceColumnIndex, destinationColumnIndex;
      let sourceCardIndex, destinationCardIndex;

      columns.forEach((column, colIndex) => {

        // Look for the source column and card index
        const cardIndex = column.cards.findIndex((c) => `${c.id}` === activeCardId);
        if (cardIndex !== -1) {
          sourceColumnIndex = colIndex;
          sourceCardIndex = cardIndex;
        }

        // Look for the destination column and card index
        if (overCardId !== null) {
          const overCardIndex = column.cards.findIndex((c) => `${c.id}` === overCardId);
          if (overCardIndex !== -1 && destinationColumnIndex === undefined) {
            destinationColumnIndex = colIndex;
            destinationCardIndex = overCardIndex;
          }
        }

        // If the card is dropped over an empty column (no target card),
        // fallback to placing it at the start of that column
        if (overColumnId !== null && `${column.id}` === overColumnId && destinationColumnIndex === undefined) {
          destinationColumnIndex = colIndex;
          destinationCardIndex = column.cards.length;
        }
      });

      // If either source or destination is not identified, exit early
      if (sourceColumnIndex === undefined || destinationColumnIndex === undefined) return;

      // Move the card from source to destination
      const cardToMove = columns[sourceColumnIndex].cards[sourceCardIndex];
      let newColumns = columns.map(col => ({
        ...col,
        cards: [...col.cards]  // shallow copy of nested array
      }));

      // Remove the card from its original location
      newColumns[sourceColumnIndex].cards.splice(sourceCardIndex, 1);

      // Insert it at the new location
      newColumns[destinationColumnIndex].cards.splice(destinationCardIndex, 0, cardToMove);

      // Update the state to reflect the new card arrangement
      setColumns(newColumns);
    }
  };

  /** @todo: apply sorting ajax.
   useEffect(()=>{
  
   },[columns])
    */

  useEffect(() => {
    setColumns(matchedBoard?.columns ?? []);
  }, [matchedBoard?.columns]);

  const onSubmit = (values, { resetForm, setSubmitting, setValues }) => {

    if (values.task_id) {
      let taskFromValues;
      for (const column of values.columns) {
        const foundCard = column.cards.find(card => card.task_id === values.task_id);
        console.log({ foundCard });
        if (foundCard) {
          taskFromValues = foundCard;
          break;
        }
      }

      //@todo: update the payload
      const updatedTask = {
        card_data: {
          board_id: taskFromValues.board_id,
          column_id: taskFromValues.column_id,
          due_date: taskFromValues?.due_date ?? "",
          sort_order: taskFromValues?.sort_order ?? 0,
          sprint_id: taskFromValues?.sprint_id ?? 0,
          archived: taskFromValues?.archived ?? false,
        },
        id: taskFromValues.task_id,
        title: taskFromValues.title,
        content: taskFromValues.description,
        excerpt: "",
      }

      dispatch(updateCard({ ...updatedTask, id: values.task_id })).finally(() => {
        setSubmitting(false);
      })
      return;
    }

    if (values.card_title) {
      const cardData = {
        column_id: values.column_id,
        board_id: values.board_id,
        title: values.card_title,
        slug: values.card_slug,
        id: `temp-${Date.now()}`,

        // todo: change later when the ajax is fixed
        sprint_id: 1,
        sort_order: 11,
        due_date: '10th Dec 2025'
      }
      dispatch(createCard(cardData))
        .finally(() => {
          setSubmitting(false);
        })
      return;
    }

    if (values.column_id) {
      const updatedColumnData = {
        id: values.column_id,
        board_id: values.board_id,
        column_title: values.column_title,
        column_slug: values.column_slug,
        sort_order: 10
      }
      dispatch(updateColumn(updatedColumnData)).finally(() => {
        setSubmitting(false);
        resetForm();
      })
      return;
    }

    if (values.column_title) {
      const newColumnData = {
        id: `temp-${Date.now()}`,
        board_id: values.board_id,
        column_title: values.column_title,
        column_slug: values.column_slug,
        sort_order: 10
      }

      dispatch(createColumn(newColumnData)).then(({ payload }) => {
        setColumns([...columns, {...payload.res, cards: []}]);
      }).finally(() => {
        setOpenColumnInput(false);
        setSubmitting(false);
        resetForm();
      });
      return;
    }

  }

  return (
    <>
      {isLoading ? <Loader /> : (

        <Formik
          enableReinitialize={true}
          initialValues={getBoardInitialValue(urlBoardId, boards.data)}
          onSubmit={onSubmit}
        >
          {({ handleSubmit, setFieldValue, values }) => {
            return (
              <>
                <Box
                  px="2"
                  padding="12px"
                  display="flex"
                  gap="12px"
                  alignItems="flex-start"
                  bg="#ffffff"
                  minH="calc(100vh - 8vh)"
                  overflowX="auto"
                  w="fit-content"
                >
                  <DndContext
                    sensors={sensors}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext items={columns.map(col => `column-${col.id}`)} strategy={horizontalListSortingStrategy}>
                      {columns.map((column, index) => (
                        <SortableColumn
                          key={column?.id}
                          index={index}
                          setCurrentColumnId={setCurrentColumnId}
                          column={column}
                          setColumns={setColumns}
                          columns={columns}
                          openCardId={openCardId}
                          setOpenCardId={setOpenCardId}
                        />
                      ))}
                    </SortableContext>

                    <DragOverlay>
                      {activeCard ? (
                        <Box transform="rotate(3deg)" opacity={0.8}>
                          <ColumnCard
                            title={activeCard.title}
                            date_time={activeCard.date_time}
                            assignee={activeCard.assignee}
                            isDragging
                          />
                        </Box>
                      ) : null}
                    </DragOverlay>
                  </DndContext>
                  <Box
                    cursor="pointer"
                    display="flex"
                    gap="8px"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    borderRadius="4px"
                    bg="#F6F7F8"
                    border="1px solid"
                    borderColor="gray.200"
                    p="2px"
                    width="200px"
                    onClick={() => setOpenColumnInput(true)}
                  >

                    {
                      !openColumnInput && (
                        <Box
                          cursor="pointer"
                          display="flex"
                          gap="8px"
                          alignItems="center"
                          justifyContent="center"
                          bg="#F6F7F8"
                          borderRadius="4px"
                          border="1px solid"
                          borderColor="gray.200"
                          p="2px"
                          width="100%"
                        >
                          <Box
                            as="svg"
                            viewBox="0 0 24 24"
                            boxSize="32px"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                            color="var(--zenboards-text-color)"
                          >
                            <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                          </Box>
                          <Text
                            fontSize="14px"
                            fontWeight="600"
                            color="var(--zenboards-text-color)"
                          >
                            {__('Add Another List', 'zenboards')}
                          </Text>
                        </Box>
                      )
                    }
                    {openColumnInput && (
                      <Box bg="#F6F7F8" p="3" borderRadius="md" w="200px">
                        <Input
                          placeholder="Enter list Name"
                          name="card_title"
                          bg="#FFF"
                          isRequired
                          onChange={(e) => {
                            setFieldValue('column_title', e.target.value);
                            setFieldValue('column_slug', generateSlug(e.target.value));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSubmit();
                            }
                          }}
                          mb="2"
                          color="black"
                          borderColor="gray.600"
                          _placeholder={{ color: "gray.400" }}
                          _focus={{ borderColor: "blue.400" }}
                        />
                        <Flex gap="2" align="center">
                          <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" onClick={handleSubmit}>
                            {__('Add List', 'zenboards')}
                          </Button>
                          <Button
                            variant="solid"
                            size="xs"
                            bg="var(--zenboards-text-color)"
                            color="#FFF"
                            onClick={(e) => { e.stopPropagation(); setOpenColumnInput(false); }}
                            aria-label="Close"
                          >
                            {__('Cancel', 'zenboards')}
                          </Button>

                        </Flex>
                      </Box>
                    )}
                  </Box>


                  {/* Need to remove after completing the top bar */}
                  <Button
                    variant="solid"
                    bg="var(--zenboards-primary-color)"
                    onClick={() => setIsOpenTaskDrawer(true)}
                  >
                    {__('Open Filter Drawer', 'zenboards')}
                  </Button>

                </Box>

                {/* Task Drawer */}
                <TaskDrawer
                  open={isOpenTaskDrawer}
                  onClose={() => setIsOpenTaskDrawer(false)}
                />
              </>
            )
          }}
        </Formik>
      )}
    </>
  );
};

export default TaskPage;