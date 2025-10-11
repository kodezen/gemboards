import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon, Input, Text } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { adjustColor, generatePastelColor, getBoardInitialValue, handleAddTaskComment, handleCreateCard, handleCreateColumn, handleDragEnd, handleMoveCards, handleUpdateColumn, moveCardWithinColumn, updateTaskCard } from './helper';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { horizontalListSortingStrategy, verticalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { getBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { generateSlug } from '@ZUtils/helper';
import { getMemberListOfBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import SortableColumn from './SortableColumn';
import TaskDrawer from './TaskDrawer/TaskDrawer';
import SubTopBar from '@ZComponents/SubTopBar';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import MembersDrawer from './MemberDrawer';
import TaskSkeleton from '@ZComponents/Skeletons/TasksSkeleton';
import { addCheckListInCard } from '@ZRedux/slices/BoardSlice/checkList/checkList';
import ZBTabs from '@ZComponents/Chakra/Tabs';
//icons
import { IoFilter } from "react-icons/io5";
import { GoPlus } from 'react-icons/go';
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';

import './styles.scss';
import ZBEditableText from '@ZComponents/Chakra/ZBEditableText';
import { BsThreeDots } from 'react-icons/bs';

const TaskPage = () => {
  const boards = useSelector((state) => state.boards);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [activeColumn, setActiveColumn] = useState(null);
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

    // Card overlay
    const foundCard = columns
      .flatMap((col) => col.cards)
      .find((card) => `card-${card.id}` === id);

    if (foundCard) setActiveCard(foundCard);

    if (String(id).startsWith('column-')) {
      const col = columns.find((c) => `column-${c.id}` === String(id));
      if (col) setActiveColumn(col);
    }
  };

  useEffect(() => {
    setColumns(matchedBoard?.columns ?? []);
  }, [matchedBoard?.columns]);

  const onSubmit = (values, { resetForm, setSubmitting }) => {

    /**
     * -----------------------------
     * add checklists to card
     * -----------------------------
     */
    if (values.task_id && values.column_id && values.board_id && values.checklist_label) {
      const checklistData = {
        task_id: values.task_id,
        label: values.checklist_label,
        board_id: values.board_id,
        column_id: values.column_id,
      };

      dispatch(addCheckListInCard(checklistData)).finally(() => {
        resetForm();
        setSubmitting(false);
      });
      return;
    }

    /**
     * -----------------------------
     * Card Move Logic
     * -----------------------------
     */
    if (values.move_task) { //@todo: Complete this logic with board

      // Find current and destination columns based on submitted IDs
      const currentColumn = columns.find(column => column.id === parseInt(values.move_task.current_column_id));
      const destinationColumn = columns.find(column => column.id === parseInt(values.move_task.column_id));
      // Identify the card to be moved
      const moveableCard = currentColumn.cards.find(card => card.id === parseInt(values.move_task.current_card_id));
      // Check if move is within the currently viewed board and/or column
      const isCurrentBoard = parseInt(values.move_task.board_id) === parseInt(urlBoardId);
      const isCurrentColumn = parseInt(currentColumn.id) === parseInt(values.move_task.current_column_id);
      // Case 1: Move card across columns (same board)

      if (isCurrentBoard && destinationColumn) {
        handleMoveCards(
          dispatch, 
          setColumns, 
          values, 
          resetForm, 
          setSubmitting, 
          moveableCard, 
          destinationColumn, 
          currentColumn,
          urlBoardId,
          columns
        )
        // Send move action to backend
        return;
      }

      // CASE 2: Move card within the same column (change order only)
      if (isCurrentBoard && isCurrentColumn) {
        moveCardWithinColumn(
          dispatch, 
          setColumns, 
          moveableCard, 
          currentColumn, 
          values, 
          resetForm, 
          setSubmitting,
          urlBoardId,
          columns
        )
        return;
      }
      return;
    }

    // Add new Comment into Task/Card
    if (values.task_id && values.comment) {
      handleAddTaskComment(dispatch, values, setSubmitting, resetForm)
      return;
    }

    //  Update Existing Task/card
    if (values.task_id) {
      // Update task priority
      if (values.task_id && values.priority) {
        handleUpdateTaskPriority(values, resetForm, setSubmitting)
        return;
      }

      // update the task card
      updateTaskCard(dispatch, values, setSubmitting)
      return;
    }

    // Create New Card (task)
    if (values.card_title) {
      handleCreateCard(dispatch, values, setSubmitting, columns)
      return;
    }

    // Update Existing Column
    if (values.column_id) {
      handleUpdateColumn(dispatch, values, setSubmitting, resetForm)
      return;
    }

    // Create New Column
    if (values.column_title) {
      handleCreateColumn(dispatch, setOpenColumnInput, setColumns, columns, values, setSubmitting, resetForm)
      return;
    }
  };

  return (
    <>
      {isLoading ? (
        <TaskSkeleton />
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={getBoardInitialValue(urlBoardId, boards.data)}
          onSubmit={onSubmit}
        >
          {({ handleSubmit, setFieldValue, values }) => {
            const tabs = [
              {
                value: "List",
                label: "List",
                icon: <FaList />,
                content: <>
                  <Flex direction="column" padding="12px" gap="12px" alignItems="flex-start" minH="calc(100vh - 8vh)" >
                    <DndContext
                      sensors={sensors}
                      onDragStart={handleDragStart}
                      onDragEnd={(event) => {
                        handleDragEnd(event, setActiveCard, columns, dispatch, setColumns, urlBoardId);
                        setActiveColumn(null); 
                      }}
                      onDragCancel={() => {
                        setActiveCard(null);
                        setActiveColumn(null); 
                      }}
                    >
                      <SortableContext
                        items={columns.map(col => `column-${col.id}`)}
                        strategy={verticalListSortingStrategy}
                      >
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
                        {activeColumn ? (
                          <Flex
                            opacity={0.85}
                            transform="rotate(1deg)"
                            w="100%"
                            borderWidth="1px"
                            borderRadius="md"
                            alignItems={"center"}
                            gap={"15px"}
                            p="4px"
                            bg={generatePastelColor(String(activeColumn?.id))}
                          >
                            <ZBEditableText
                              value={activeColumn.title}
                              placeholder="Click to edit"
                              fontSize="14px"
                              fontWeight="600"
                              width="auto"
                              bg={adjustColor(generatePastelColor(String(activeColumn?.id)), -12)}         
                              previewProps = {{
                                color:`${adjustColor(generatePastelColor(String(activeColumn?.id)), -50)}`
                              }}
                            />
                            <Icon size="sm">
                              <BsThreeDots />
                            </Icon>
                            <GoPlus />
                            <Text fontSize={"14px"}>Add Task</Text>
                          </Flex>
                        ) : null}
                      </DragOverlay>
                    </DndContext>

                    <Box
                      cursor="pointer"
                      display="flex"
                      gap="8px"
                      flexDirection="column"
                      alignItems="flex-start"
                      justifyContent="center"
                      borderRadius="4px"
                      p="2px"
                      width="100%"
                      onClick={() => setOpenColumnInput(true)}
                    >
                      {!openColumnInput && (
                        <Box
                          cursor="pointer"
                          display="flex"
                          alignItems="center"
                          gap="2px"
                          borderWidth="1px"
                          borderRadius="4px"
                          borderColor="var(--zenboards-border-color)"
                          p="6px 10px"
                          width="100%"
                        >
                          <Icon as={GoPlus} size="sm" />
                          <Text fontSize="14px" whiteSpace="nowrap" fontWeight="600" color="var(--zenboards-text-color)">
                            {__('Add Another List', 'zenboards')}
                          </Text>
                        </Box>
                      )}

                      {openColumnInput && (
                        <Box bg="#F6F7F8" p="3" borderRadius="md" w="100%">
                          <Input
                            placeholder="Enter list Name"
                            name="card_title"
                            bg="#FFF"
                            isRequired
                            mb="2"
                            color="black"
                            borderColor="gray.600"
                            _placeholder={{ color: "gray.400" }}
                            _focus={{ borderColor: "blue.400" }}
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
                            <Button
                              variant="solid"
                              size="xs"
                              bg="var(--zenboards-text-color)"
                              color="#FFF"
                              aria-label="Close"
                              onClick={(e) => { e.stopPropagation(); setOpenColumnInput(false); }}
                            >
                              {__('Cancel', 'zenboards')}
                            </Button>
                          </Flex>
                        </Box>
                      )}
                    </Box>
                  </Flex>
                </>
              },
              {
                value: "Grid",
                label: "Grid",
                icon: <GiAncientColumns />,
                content: <>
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
                      onDragEnd={(event) => {
                        handleDragEnd(event, setActiveCard, columns, dispatch, setColumns, urlBoardId);
                        setActiveColumn(null);
                      }}
                      onDragCancel={() => {
                        setActiveCard(null);
                        setActiveColumn(null);
                      }}
                    >
                      <SortableContext
                        items={columns.map(col => `column-${col.id}`)}
                        strategy={horizontalListSortingStrategy}
                      >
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
                        {activeColumn ? (
                          <Box
                            opacity={0.85}
                            transform="rotate(1deg)"
                            w="256px"
                            borderWidth="1px"
                            borderRadius="md"
                            p="12px"
                            bg="#fafafa"
                          >
                            <Text fontWeight="700" fontSize="14px" mb="8px">
                              {activeColumn.title}
                            </Text>
                            <Box h="48px" borderWidth="1px" borderRadius="md" bg="white" />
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
                      minWidth="256px"
                      onClick={() => setOpenColumnInput(true)}
                    >
                      {!openColumnInput && (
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
                        >
                          <GoPlus />
                          <Text fontSize="14px" whiteSpace="nowrap" fontWeight="600" color="var(--zenboards-text-color)">
                            {__('Add Another List', 'zenboards')}
                          </Text>
                        </Box>
                      )}

                      {openColumnInput && (
                        <Box bg="#F6F7F8" p="3" borderRadius="md" minWidth="256px">
                          <Input
                            placeholder="Enter list Name"
                            name="card_title"
                            bg="#FFF"
                            isRequired
                            mb="2"
                            color="black"
                            borderColor="gray.600"
                            _placeholder={{ color: "gray.400" }}
                            _focus={{ borderColor: "blue.400" }}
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
                            <Button
                              variant="solid"
                              size="xs"
                              bg="var(--zenboards-text-color)"
                              color="#FFF"
                              aria-label="Close"
                              onClick={(e) => { e.stopPropagation(); setOpenColumnInput(false); }}
                            >
                              {__('Cancel', 'zenboards')}
                            </Button>
                          </Flex>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </>
              },
            ]

            return (
              <Box background="#FFFFFF">
                <ZBTabs
                  tabs={tabs}
                  defaultValue="List"
                  localStorageKey="zenboard-board-type-view"
                  externalItem={
                    <>
                      <Flex gap="8px">
                        <AvatarGroupList
                          avatars={matchedBoard?.board_assignee}
                          onClick={() => setOpenMemberDrawer(true)}
                          isAssignable={true}
                        />
                        {/* Member Drawer */}
                        <MembersDrawer
                          assignedMember={matchedBoard?.board_assignee}
                          open={OpenMemberDrawer}
                          onClose={() => setOpenMemberDrawer(false)}
                          boardId={urlBoardId}
                        />

                        <Button mb="4px" variant="outline" onClick={() => setIsOpenTaskDrawer(true)}>
                          <IoFilter />
                          {__('Filter', 'zenboards')}
                        </Button>
                      </Flex>
                    </>
                  }
                />

                <SubTopBar heading={matchedBoard?.board_title}>
                  <Flex width="100%" justifyContent="space-between">
                    <Flex gap="8px">
                      <AvatarGroupList
                        avatars={matchedBoard?.board_assignee}
                        onClick={() => setOpenMemberDrawer(true)}
                        isAssignable={true}
                      />
                      {/* Member Drawer */}
                      <MembersDrawer
                        assignedMember={matchedBoard?.board_assignee}
                        open={OpenMemberDrawer}
                        onClose={() => setOpenMemberDrawer(false)}
                        boardId={urlBoardId}
                      />

                      <Button mb="4px" variant="outline" onClick={() => setIsOpenTaskDrawer(true)}>
                        <IoFilter />
                        {__('Filter', 'zenboards')}
                      </Button>
                    </Flex>
                  </Flex>
                </SubTopBar>

                {/* Task Drawer */}
                <TaskDrawer
                  open={isOpenTaskDrawer}
                  onClose={() => setIsOpenTaskDrawer(false)}
                />
              </Box>
            )
          }}
        </Formik>
      )}
    </>
  );
};

export default TaskPage;
