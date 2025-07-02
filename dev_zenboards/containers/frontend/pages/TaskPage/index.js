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

import { createColumn, updateColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { Formik } from 'formik';
import { getBoardInitialValue, getUpdatedValues } from './helper';
import { createCard, updateCard } from '@ZRedux/slices/BoardSlice/cards/cards';
import { generateSlug } from '@ZUtils/helper';
import TaskDrawer from './TaskDrawer/TaskDrawer';
import { getMemberListOfBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import SubTopBar from '@ZComponents/SubTopBar';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import './styles.scss';
import MembersDrawer from './MemberDrawer';

const TaskPage = () => {
  const boards = useSelector((state) => state.boards);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [openColumnInput, setOpenColumnInput] = useState(false);
  const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
  const [OpenMemberDrawer, setOpenMemberDrawer] = useState(false);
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

  const handleDragStart = (event) => {
    const { active } = event;
    const { id } = active;

    const foundCard = columns
      .flatMap((col) => col.cards)
      .find((card) => `card-${card.id}` === active.id);

    if (foundCard) setActiveCard(foundCard);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveCard(null);
    if (!over || active.id === over.id) return;

    const isActiveColumn = active.id.startsWith('column-');
    const isOverColumn = over.id.startsWith('column-');

    if (isActiveColumn && isOverColumn) {
      const activeColumnId = active.id.replace('column-', '');
      const overColumnId = over.id.replace('column-', '');

      const oldIndex = columns.findIndex(c => `${c.id}` === activeColumnId);
      const newIndex = columns.findIndex(c => `${c.id}` === overColumnId);

      const newColumns = [...columns];
      const [movedColumn] = newColumns.splice(oldIndex, 1);
      newColumns.splice(newIndex, 0, movedColumn);

      setColumns(newColumns);
      return;
    }

    if (active.id.startsWith('card-') && over.id) {
      const activeCardId = active.id.replace('card-', '');
      let overCardId = null;
      let overColumnId = null;

      if (over.id.startsWith('card-')) {
        overCardId = over.id.replace('card-', '');
      } else if (over.id.startsWith('column-')) {
        overColumnId = over.id.replace('column-', '');
      }

      let sourceColumnIndex, destinationColumnIndex;
      let sourceCardIndex, destinationCardIndex;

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
          destinationCardIndex = column.cards.length;
        }
      });

      if (sourceColumnIndex === undefined || destinationColumnIndex === undefined) return;

      const cardToMove = columns[sourceColumnIndex].cards[sourceCardIndex];
      let newColumns = columns.map(col => ({
        ...col,
        cards: [...col.cards]
      }));

      newColumns[sourceColumnIndex].cards.splice(sourceCardIndex, 1);

      newColumns[destinationColumnIndex].cards.splice(destinationCardIndex, 0, cardToMove);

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
                <SubTopBar
                  heading={matchedBoard?.board_title}
                >
                  <Flex
                    width="100%"
                    justifyContent="space-between"
                  >
                    <Flex
                      alignItems="center"
                      gap="6px">
                      <Flex
                        fontSize="14px"
                        fontWeight="400"
                        align="center"
                        gap="2px"
                      >

                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.50649 11.3333C2.87468 11.3333 3.17316 11.6318 3.17316 12C3.17316 12.3682 2.87468 12.6667 2.50649 12.6667H2.49998C2.13179 12.6667 1.83331 12.3682 1.83331 12C1.83331 11.6318 2.13179 11.3333 2.49998 11.3333H2.50649ZM14.5 11.3333C14.8682 11.3333 15.1666 11.6318 15.1666 12C15.1666 12.3682 14.8682 12.6667 14.5 12.6667H5.83331C5.46512 12.6667 5.16665 12.3682 5.16665 12C5.16665 11.6318 5.46512 11.3333 5.83331 11.3333H14.5ZM2.50649 7.33334C2.87468 7.33334 3.17316 7.63182 3.17316 8.00001C3.17316 8.3682 2.87468 8.66668 2.50649 8.66668H2.49998C2.13179 8.66668 1.83331 8.3682 1.83331 8.00001C1.83331 7.63182 2.13179 7.33334 2.49998 7.33334H2.50649ZM14.5 7.33334C14.8682 7.33334 15.1666 7.63182 15.1666 8.00001C15.1666 8.3682 14.8682 8.66668 14.5 8.66668H5.83331C5.46512 8.66668 5.16665 8.3682 5.16665 8.00001C5.16665 7.63182 5.46512 7.33334 5.83331 7.33334H14.5ZM2.50649 3.33334C2.87468 3.33334 3.17316 3.63182 3.17316 4.00001C3.17316 4.3682 2.87468 4.66668 2.50649 4.66668H2.49998C2.13179 4.66668 1.83331 4.3682 1.83331 4.00001C1.83331 3.63182 2.13179 3.33334 2.49998 3.33334H2.50649ZM14.5 3.33334C14.8682 3.33334 15.1666 3.63182 15.1666 4.00001C15.1666 4.3682 14.8682 4.66668 14.5 4.66668H5.83331C5.46512 4.66668 5.16665 4.3682 5.16665 4.00001C5.16665 3.63182 5.46512 3.33334 5.83331 3.33334H14.5Z" fill="#141A24" />
                        </svg>
                        List
                      </Flex>
                      <Flex
                        fontSize="14px"
                        fontWeight="400"
                        align="center"
                        gap="2px"
                      >
                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.5 10.6667C14.5 10.2985 14.2015 10 13.8334 10H3.16669C2.7985 10 2.50002 10.2985 2.50002 10.6667V12C2.50002 12.3682 2.7985 12.6667 3.16669 12.6667H13.8334C14.2015 12.6667 14.5 12.3682 14.5 12V10.6667ZM14.5 4C14.5 3.63181 14.2015 3.33333 13.8334 3.33333H3.16669C2.7985 3.33333 2.50002 3.63181 2.50002 4V5.33333C2.50002 5.70152 2.7985 6 3.16669 6H13.8334C14.2015 6 14.5 5.70152 14.5 5.33333V4ZM15.8334 12C15.8334 13.1046 14.9379 14 13.8334 14H3.16669C2.06212 14 1.16669 13.1046 1.16669 12V10.6667C1.16669 9.5621 2.06212 8.66667 3.16669 8.66667H13.8334C14.9379 8.66667 15.8334 9.5621 15.8334 10.6667V12ZM15.8334 5.33333C15.8334 6.4379 14.9379 7.33333 13.8334 7.33333H3.16669C2.06212 7.33333 1.16669 6.4379 1.16669 5.33333V4C1.16669 2.89543 2.06212 2 3.16669 2H13.8334C14.9379 2 15.8334 2.89543 15.8334 4V5.33333Z" fill="#738496" />
                        </svg>
                        Board
                      </Flex>
                    </Flex>
                    <Flex gap="8px">
                      <AvatarGroupList
                           onClick={() => setOpenMemberDrawer(true)}
                      />
                      {/* Member Drawer */}
                      <MembersDrawer
                        open={OpenMemberDrawer}
                        onClose={() => setOpenMemberDrawer(false)}
                      />
                      <Button
                        mb="4px"
                        variant="outline"
                        onClick={() => setIsOpenTaskDrawer(true)}
                      >
                        <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.83334 11.3333C10.2015 11.3333 10.5 11.6318 10.5 12C10.5 12.3682 10.2015 12.6667 9.83334 12.6667H7.16668C6.79849 12.6667 6.50001 12.3682 6.50001 12C6.50001 11.6318 6.79849 11.3333 7.16668 11.3333H9.83334ZM11.8333 7.33334C12.2015 7.33334 12.5 7.63182 12.5 8.00001C12.5 8.3682 12.2015 8.66668 11.8333 8.66668H5.16668C4.79849 8.66668 4.50001 8.3682 4.50001 8.00001C4.50001 7.63182 4.79849 7.33334 5.16668 7.33334H11.8333ZM14.5 3.33334C14.8682 3.33334 15.1667 3.63182 15.1667 4.00001C15.1667 4.3682 14.8682 4.66668 14.5 4.66668H2.50001C2.13182 4.66668 1.83334 4.3682 1.83334 4.00001C1.83334 3.63182 2.13182 3.33334 2.50001 3.33334H14.5Z" fill="#141A24" />
                        </svg>

                        {__('Filter', 'zenboards')}
                      </Button>
                    </Flex>
                  </Flex>
                </SubTopBar>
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