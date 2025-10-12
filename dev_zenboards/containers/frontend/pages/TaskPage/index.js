import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { getBoardInitialValue, handleAddTaskComment, handleCreateCard, handleCreateColumn, handleDragEnd, handleMoveCards, handleUpdateColumn, moveCardWithinColumn, updateTaskCard } from './helper.js';
import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { getBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { getMemberListOfBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import TaskDrawer from './TaskDrawer/TaskDrawer.js';
import SubTopBar from '@ZComponents/SubTopBar';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import MembersDrawer from './MemberDrawer';
import TaskSkeleton from '@ZComponents/Skeletons/TasksSkeleton';
import { addCheckListInCard } from '@ZRedux/slices/BoardSlice/checkList/checkList';
import ZBTabs from '@ZComponents/Chakra/Tabs';
//icons
import { IoFilter } from "react-icons/io5";
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';
import ListTab from './components/BoardTabs/listTab.js';
import GridTab from './components/BoardTabs/gridTab.js';

import './styles.scss';
import { useQuery } from '@ZUtils/helper.js';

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

  const location = useQuery();
  const task_id = Number(location.get('task_id')) ?? null;
  // Normal sensors
  const pointerSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );
  // Empty sensors disable all dragging
  const disabledSensors = useSensors();
  const sensors = task_id ? disabledSensors : pointerSensors;

  const handleDragStart = (event) => {

    if (task_id) return; // disable drag if task_id is present in URL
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
            const props = {
              handleDragStart,
              sensors,
              handleDragEnd: (event) => {
                if (task_id) return; // disable drag if task_id is present in URL
                handleDragEnd(event, setActiveCard, columns, dispatch, setColumns, urlBoardId)
              },
              setActiveColumn,
              setActiveCard,
              columns,
              openCardId,
              setOpenCardId,
              activeCard,
              activeColumn,
              setOpenColumnInput,
              openColumnInput,
              setCurrentColumnId,
              setColumns
            }
            const tabs = [
              {
                value: "List",
                label: "List",
                icon: <FaList />,
                content: <ListTab {...props} />
              },
              {
                value: "Grid",
                label: "Grid",
                icon: <GiAncientColumns />,
                content: <GridTab {...props} />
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
                  onClose={() => {
                    setIsOpenTaskDrawer(false)
                  }}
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
