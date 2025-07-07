import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Text } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { getBoardInitialValue, } from './helper';
import { FilterIcon, MenuIcon } from '../../../../../assets/StaticIcons';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { getBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { createColumn, sortColumn, updateColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { createCard, moveCard, sortCardOrder, updateCard } from '@ZRedux/slices/BoardSlice/cards/cards';
import { generateSlug } from '@ZUtils/helper';
import { getMemberListOfBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import SortableColumn from './SortableColumn';
import Loader from '@ZComponents/Loader';
import TaskDrawer from './TaskDrawer/TaskDrawer';
import SubTopBar from '@ZComponents/SubTopBar';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import MembersDrawer from './MemberDrawer';

import './styles.scss';

const TaskPage = () => {
  const boards = useSelector((state) => state.boards);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [openColumnInput, setOpenColumnInput] = useState(false);
  const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
  const [OpenMemberDrawer, setOpenMemberDrawer] = useState(false);
  const [currentColumnId, setCurrentColumnId] = useState(null);
  const [openCardId, setOpenCardId] = useState(null);

  const prevColumnOrderRef = useRef([]);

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

  const handleDragStart = (event) => {
    const { active } = event;
    const { id } = active;

    const foundCard = columns
      .flatMap((col) => col.cards)
      .find((card) => `card-${card.id}` === active.id);

    if (foundCard) setActiveCard(foundCard);
  };

  /**
   * Handles the drag-and-drop end event for both columns and cards.
   * This function supports reordering columns and moving cards across columns or within the same column.
   */
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveCard(null);

    // Exit early if no valid drop target or dragging item onto itself
    if (!over || active.id === over.id) return;

    const isActiveColumn = active.id.startsWith('column-');
    const isOverColumn = over.id.startsWith('column-');

    /**
     * -----------------------------
     * Column Sorting Logic
     * -----------------------------
     */
    if (isActiveColumn && isOverColumn) {
      const activeColumnId = active.id.replace('column-', '');
      const overColumnId = over.id.replace('column-', '');

      const oldIndex = columns.findIndex(c => `${c.id}` === activeColumnId);
      const newIndex = columns.findIndex(c => `${c.id}` === overColumnId);

      const newColumns = [...columns];
      const [movedColumn] = newColumns.splice(oldIndex, 1);
      newColumns.splice(newIndex, 0, movedColumn);

      // Update sort order of columns after rearranging
      const sortedColumns = newColumns.map((col, index) => ({
        ...col,
        sort_order: index + 1,
      }));

      // Dispatch update only if sort order changed
      sortedColumns.forEach((col) => {
        const prevSortOrder = columns.find(c => c.id === col.id)?.sort_order;
        if (prevSortOrder !== col.sort_order) {
          dispatch(sortColumn({
            column_id: col.id,
            sort_order: col.sort_order,
            board_id: parseInt(urlBoardId)
          }));
        }
      });

      // Update column state with sorted columns
      setColumns(sortedColumns);
      return;
    }

    /**
     * -----------------------------
     * Card Sorting Logic
     * -----------------------------
     */
    if (active.id.startsWith('card-') && over.id) {
      const activeCardId = active.id.replace('card-', '');
      let overCardId = null;
      let overColumnId = null;

      // Determine if the card is dropped on another card or on an empty column
      if (over.id.startsWith('card-')) {
        overCardId = over.id.replace('card-', '');
      } else if (over.id.startsWith('column-')) {
        overColumnId = over.id.replace('column-', '');
      }

      let sourceColumnIndex, destinationColumnIndex;
      let sourceCardIndex, destinationCardIndex;

      // Identify source and destination positions for the card
      columns.forEach((column, colIndex) => {
        const cardIndex = column.cards.findIndex((c) => `${c.id}` === activeCardId);
        if (cardIndex !== -1) {
          sourceColumnIndex = colIndex;
          sourceCardIndex = cardIndex;
        }

        if (overCardId !== null) {
          const overCardIndex = column.cards.findIndex((c) => `${c.id}` === overCardId);
          if (overCardIndex !== -1 && destinationColumnIndex === undefined) {
            destinationColumnIndex = colIndex;
            destinationCardIndex = overCardIndex;
          }
        }

        if (overColumnId !== null && `${column.id}` === overColumnId && destinationColumnIndex === undefined) {
          destinationColumnIndex = colIndex;
          destinationCardIndex = column.cards.length; // Insert at end
        }
      });

      // Ensure valid source and destination
      if (sourceColumnIndex === undefined || destinationColumnIndex === undefined) return;

      const cardToMove = columns[sourceColumnIndex].cards[sourceCardIndex];

      // Dispatch card move to backend
      dispatch(moveCard({
        column_id: columns[destinationColumnIndex].id,
        card_id: cardToMove.id,
        board_id: parseInt(urlBoardId)
      }));

      // Deep clone columns to avoid mutating state directly
      let newColumns = columns.map(col => ({
        ...col,
        cards: [...col.cards]
      }));

      // Remove card from source
      newColumns[sourceColumnIndex].cards.splice(sourceCardIndex, 1);

      // Insert card into destination
      newColumns[destinationColumnIndex].cards.splice(destinationCardIndex, 0, cardToMove);

      // Generate updated sort order for destination column cards
      const updatableColumnData = newColumns[destinationColumnIndex].cards.map((card, index) => ({
        card_id: card.id,
        sort_order: index + 1
      }));

      // Dispatch updated card sort order
      dispatch(sortCardOrder({
        column_id: newColumns[destinationColumnIndex].id,
        cards: updatableColumnData,
        board_id: parseInt(urlBoardId)
      }));

      // Update state with new column/card arrangement
      setColumns(newColumns);
    }
  };

  useEffect(() => {
    setColumns(matchedBoard?.columns ?? []);
  }, [matchedBoard?.columns]);

  const onSubmit = (values, { resetForm, setSubmitting, setValues }) => {

    if (values.move_task) { //@todo: Complete this logic

      console.log(values.move_task);

      const currentColumn = columns.find(column => column.id === parseInt(values.move_task.current_column_id));
      const destinationColumn = columns.find(column => column.id === parseInt(values.move_task.column_id));
      const moveableCard = currentColumn.cards.find(card => card.id === parseInt(values.move_task.current_card_id));

      const isCurrentBoard = parseInt(values.move_task.board_id) === parseInt(urlBoardId);
      const isCurrentColumn = parseInt(currentColumn.id) === parseInt(values.move_task.current_column_id);

      if (isCurrentBoard && destinationColumn) { //@todo fix logics of frontend update the sort order
        console.log('entered form between stage');
        
        // Dispatch card move to backend
        dispatch(moveCard({
          column_id: destinationColumn.id,
          card_id: moveableCard.id,
          board_id: parseInt(urlBoardId)
        })).then(() => {
          const newColumns = columns.map(column => {
            if (column.id === destinationColumn.id) {
              return {
                ...column,
                cards: [...column.cards, moveableCard]
              };
            } 
            if (column.id === currentColumn.id) {
              return {
                ...column,
                cards: column.cards.filter(card => card.id !== moveableCard.id)
              }
            }
            return column;
          });

          const matchedColumnToSort = newColumns.find(column => column.id === destinationColumn.id);

          const sortableCards = matchedColumnToSort.cards.map((card, index) => ({
            card_id: card.id,
            sort_order: index + 1
          }));

          // Sync with backend and update state
          dispatch(sortCardOrder({
            column_id: destinationColumn.id,
            cards: sortableCards,
            board_id: parseInt(urlBoardId)
          })).then(({ meta: { arg } }) => {
            const updatedColumn = newColumns.find(column => column.id === parseInt(arg.column_id));

            if (updatedColumn.cards.length !== 0) {

              const newCard = updatedColumn.cards.map(card => {
                const matchedCard = arg.cards.find(cardArg => cardArg.card_id === card.id);
                return card.id === matchedCard.card_id ? { ...card, sort_order: matchedCard.sort_order } : card;
              });
              const sortedCards = newCard.sort((a, b) => a.sort_order - b.sort_order);
              
              const newColumnsToSet = newColumns.map(column =>
                column.id === parseInt(arg.column_id)
                ? { ...column, cards: sortedCards }
                : column
              );

              setColumns(newColumnsToSet);
            } else {
              const newCard = { ...moveableCard, sort_order: 1 };
              const newColumnsToSet = columns.map(column =>
                column.id === parseInt(arg.column_id)
                  ? { ...column, cards: [newCard] }
                  : column
              );

              setColumns(newColumnsToSet);
            }
          })
        }).finally(() => {
          resetForm();
          setSubmitting(false);
        });

        return;
      }

      if (isCurrentBoard && isCurrentColumn) {
        console.log('entered in stage');
        const targetPosition = parseInt(values.move_task.position);

        // Step 1: Remove the card from its current position
        let otherCards = currentColumn.cards.filter(card => card.id !== moveableCard.id);

        // Step 2: Insert the moveable card at the target index (position - 1)
        otherCards.splice(targetPosition - 1, 0, moveableCard);

        // Step 3: recalculate sort_order
        const cards = otherCards.map((card, index) => ({
          card_id: card.id,
          sort_order: index + 1
        }));

        // Sync with backend and update state
        dispatch(sortCardOrder({
          column_id: parseInt(currentColumn.id),
          cards,
          board_id: parseInt(urlBoardId)
        })).then(({ meta: { arg } }) => {
          const newColumn = columns.find(column => column.id === parseInt(arg.column_id));

          const newCard = newColumn.cards.map(card => {
            const matchedCard = arg.cards.find(cardArg => cardArg.card_id === card.id);
            return card.id === matchedCard.card_id ? { ...card, sort_order: matchedCard.sort_order } : card;
          });
          const sortedCards = newCard.sort((a, b) => a.sort_order - b.sort_order);

          const newColumns = columns.map(column =>
            column.id === parseInt(arg.column_id)
              ? { ...column, cards: sortedCards }
              : column
          );

          setColumns(newColumns);
        }).finally(() => {
          resetForm();
          setSubmitting(false);
        });
        return;
      }

      return;
    }

    if (values.task_id) {
      let taskFromValues;
      for (const column of values.columns) {
        const foundCard = column.cards.find(card => card.task_id === values.task_id);

        if (foundCard) {
          taskFromValues = foundCard;
          break;
        }
      }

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
      const currentColumn = columns.find((column) => column.id === values.column_id);
      const lastSortOrder = currentColumn?.cards?.length + 1 ?? 1;

      const cardData = {
        column_id: values.column_id,
        board_id: values.board_id,
        title: values.card_title,
        slug: values.card_slug,
        id: `temp-${Date.now()}`,

        // todo: change later when the ajax is fixed
        sprint_id: 1,
        sort_order: lastSortOrder,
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
        setColumns([...columns, { ...payload.res, cards: [] }]);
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
                <SubTopBar heading={matchedBoard?.board_title}>
                  <Flex width="100%" justifyContent="space-between">
                    <Flex alignItems="center" gap="12px">
                      <Flex fontSize="14px" fontWeight="400" align="center" gap="2px">
                        <MenuIcon />
                        {__("List", "zenboards")}
                      </Flex>
                      <Flex fontSize="14px" fontWeight="400" align="center" gap="2px">
                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.5 10.6667C14.5 10.2985 14.2015 10 13.8334 10H3.16669C2.7985 10 2.50002 10.2985 2.50002 10.6667V12C2.50002 12.3682 2.7985 12.6667 3.16669 12.6667H13.8334C14.2015 12.6667 14.5 12.3682 14.5 12V10.6667ZM14.5 4C14.5 3.63181 14.2015 3.33333 13.8334 3.33333H3.16669C2.7985 3.33333 2.50002 3.63181 2.50002 4V5.33333C2.50002 5.70152 2.7985 6 3.16669 6H13.8334C14.2015 6 14.5 5.70152 14.5 5.33333V4ZM15.8334 12C15.8334 13.1046 14.9379 14 13.8334 14H3.16669C2.06212 14 1.16669 13.1046 1.16669 12V10.6667C1.16669 9.5621 2.06212 8.66667 3.16669 8.66667H13.8334C14.9379 8.66667 15.8334 9.5621 15.8334 10.6667V12ZM15.8334 5.33333C15.8334 6.4379 14.9379 7.33333 13.8334 7.33333H3.16669C2.06212 7.33333 1.16669 6.4379 1.16669 5.33333V4C1.16669 2.89543 2.06212 2 3.16669 2H13.8334C14.9379 2 15.8334 2.89543 15.8334 4V5.33333Z" fill="#738496" />
                        </svg>
                        {__("Board", "zenboards")}
                      </Flex>
                    </Flex>
                    <Flex gap="8px">
                      <AvatarGroupList
                        avatars={matchedBoard?.board_assignee}
                        onClick={() => setOpenMemberDrawer(true)}
                        isAssignable={true}
                      />
                      {/* Member Drawer */}
                      <MembersDrawer assignedMember={matchedBoard?.board_assignee} open={OpenMemberDrawer} onClose={() => setOpenMemberDrawer(false)} boardId={urlBoardId} />

                      <Button mb="4px" variant="outline" onClick={() => setIsOpenTaskDrawer(true)}>
                        <FilterIcon />
                        {__('Filter', 'zenboards')}
                      </Button>
                    </Flex>
                  </Flex>
                </SubTopBar>

                <Box px="2" padding="12px" display="flex" gap="12px" alignItems="flex-start" bg="#ffffff" minH="calc(100vh - 8vh)" overflowX="auto" w="fit-content">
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
                  <Box cursor="pointer" display="flex" gap="8px" flexDirection="column" alignItems="center" justifyContent="center" borderRadius="4px" bg="#F6F7F8" border="1px solid" borderColor="gray.200" p="2px" width="200px" onClick={() => setOpenColumnInput(true)}>

                    {
                      !openColumnInput && (
                        <Box cursor="pointer" display="flex" gap="8px" alignItems="center" justifyContent="center" bg="#F6F7F8" borderRadius="4px" borderColor="gray.200" p="2px" width="100%">
                          <Box as="svg" viewBox="0 0 24 24" boxSize="32px" fill="currentColor" xmlns="http://www.w3.org/2000/svg" color="var(--zenboards-text-color)">
                            <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                          </Box>
                          <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                            {__('Add Another List', 'zenboards')}
                          </Text>
                        </Box>
                      )
                    }
                    {openColumnInput && (
                      <Box bg="#F6F7F8" p="3" borderRadius="md" w="200px">
                        <Input placeholder="Enter list Name" name="card_title" bg="#FFF" isRequired mb="2" color="black" borderColor="gray.600" _placeholder={{ color: "gray.400" }} _focus={{ borderColor: "blue.400" }}
                          onChange={(e) => {
                            setFieldValue('column_title', e.target.value);
                            setFieldValue('column_slug', generateSlug(e.target.value));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSubmit();
                            }
                          }}
                        />
                        <Flex gap="2" align="center">
                          <Button variant="solid" size="xs" bg="var(--zenboards-primary-color)" color="#FFF" onClick={handleSubmit}>
                            {__('Add List', 'zenboards')}
                          </Button>
                          <Button variant="solid" size="xs" bg="var(--zenboards-text-color)" color="#FFF" aria-label="Close"
                            onClick={(e) => { e.stopPropagation(); setOpenColumnInput(false); }}
                          >
                            {__('Cancel', 'zenboards')}
                          </Button>

                        </Flex>
                      </Box>
                    )}
                  </Box>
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