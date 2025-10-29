import React, { useEffect, useState, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import {
  getBoardInitialValue,
  handleAddTaskComment,
  handleCreateCard,
  handleCreateColumn,
  handleDragEnd,
  handleMoveCards,
  handleUpdateColumn,
  handleUpdateTaskPriority,
  moveCardWithinColumn,
  updateTaskCard
} from './helper.js';
import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { getBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { getMemberListOfBoard } from '@ZBRedux/slices/BoardSlice/boardMember/boardMember';
import TaskFilter from './TaskFilter.js';
import AvatarGroupList from '@ZBComponents/AvatarGroup';
import AddMembers from '@ZBComponents/AddMembers/index.js';
import TaskSkeleton from '@ZBComponents/Skeletons/TasksSkeleton';
import { addCheckListInCard } from '@ZBRedux/slices/BoardSlice/checkList/checkList';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import ListTab from './TaskViewTabs/ListTab.js';
import GridTab from './TaskViewTabs/GridTab.js';
import BoardTopBar from '@ZBComponents/TobBar/BoardTopBar.js';
//icons
import { IoFilter } from "react-icons/io5";
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';

import './styles.scss';

const TaskView = () => {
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
  const allColumnsRef = useRef(matchedBoard?.columns ?? []);

  useEffect(() => {
    setIsLoading(true);
    dispatch(getBoard(urlBoardId)).then(({ payload }) => {
      const incoming = payload?.columns || [];
      allColumnsRef.current = incoming;
      setColumns(incoming);
      dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
        setIsLoading(false);
      });
    });
  }, [urlBoardId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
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

  const onSubmit = async (values, { resetForm, setSubmitting, setValues }) => {
    // console.log('onsubmit', values)
    try {
      // add checklists to card
      if (values?.task_id && values?.column_id && values?.board_id && values?.checklist_label) {
        const checklistData = {
          task_id: values?.task_id,
          label: values?.checklist_label,
          board_id: values?.board_id,
          column_id: values?.column_id,
        };

        dispatch(addCheckListInCard(checklistData)).finally(() => {
          resetForm();
          setSubmitting(false);
        });
        return;
      }

      // Card Move Logic
      if (values?.move_task) {
        // @todo: Complete this logic with board
        // Find current and destination columns based on submitted IDs
        const currentColumn = columns.find(column => column.id === parseInt(values?.move_task.current_column_id));
        const destinationColumn = columns.find(column => column.id === parseInt(values?.move_task.column_id));
        // Identify the card to be moved
        const moveableCard = currentColumn.cards.find(card => card.id === parseInt(values?.move_task.current_card_id));
        // Check if move is within the currently viewed board and/or column
        const isCurrentBoard = parseInt(values?.move_task.board_id) === parseInt(urlBoardId);
        const isCurrentColumn = parseInt(currentColumn.id) === parseInt(values?.move_task.current_column_id);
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
          );
          return;
        }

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
          );
          return;
        }
        return;
      }

      // Add new Comment into Task/Card
      if (values?.task_id && values?.comment) {
        handleAddTaskComment(dispatch, values, setSubmitting, resetForm);
        return;
      }

      // Update Existing Task/card
      if (values?.task_id) {
        if (values?.task_id && values?.priority) {
          handleUpdateTaskPriority(dispatch, values, resetForm, setSubmitting);
          return;
        }
        updateTaskCard(dispatch, values, setSubmitting);
        return;
      }

      // Create New Card (task)
      if (values?.card_title) {
        handleCreateCard(dispatch, values, setSubmitting, columns);
        return;
      }

      // Update Existing Column
      if (values?.column_id) {
        handleUpdateColumn(dispatch, values, setSubmitting, resetForm);
        return;
      }

      // Create New Column
      if (values?.column_title) {
        handleCreateColumn(dispatch, setOpenColumnInput, setColumns, columns, values, setSubmitting, resetForm);
        return;
      }
    } catch (error) {
      console.log({error})
    } finally {
      console.log('finally', values)
      const boardsData = useSelector((state) => state.boards);
      console.log({boardsData})
      setValues({...getBoardInitialValue(urlBoardId, boardsData.data)})
    }
    


  };

  return (
    <>
      {isLoading ? (
        <TaskSkeleton />
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={{
            ...getBoardInitialValue(urlBoardId, boards.data),
            filters: {
              search: '',
              stage: '',
              assignee_ids: [],
            }
          }}
          onSubmit={onSubmit}
        >
          {({ handleSubmit, setFieldValue, values }) => {
            console.log({values})
            const props = {
              handleDragStart,
              sensors,
              handleDragEnd: (event) => handleDragEnd(event, setActiveCard, columns, dispatch, setColumns, urlBoardId),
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
            const handleApplyFilters = async (filterValues) => {
              const stage = filterValues?.stage || '';
              const search = (filterValues?.search || '').trim();
              const assignee_ids_arr = Array.isArray(filterValues?.assignee_ids)
                ? filterValues.assignee_ids.map(String)
                : (filterValues?.assignee_ids ? [String(filterValues.assignee_ids)] : []);

              let nextColumns = allColumnsRef.current || [];

              if (stage) {
                const stageMatches = (col) => {
                  const slug = (col.slug || col.title?.toLowerCase().replace(/\s+/g, '-') || '').trim();
                  return slug === stage;
                };
                nextColumns = nextColumns.filter(stageMatches);
              }

              if (search) {
                const q = search.toLowerCase();
                nextColumns = nextColumns.map(col => ({
                  ...col,
                  cards: (col.cards || []).filter(card =>
                    String(card?.title || '').toLowerCase().includes(q) ||
                    String(card?.description || '').toLowerCase().includes(q)
                  ),
                }));
              }

              if (assignee_ids_arr.length) {
                const wantsUnassigned = assignee_ids_arr.includes('not-assigned');
                const wantedIds = new Set(assignee_ids_arr.filter(x => x !== 'not-assigned'));
                nextColumns = nextColumns.map(col => ({
                  ...col,
                  cards: (col.cards || []).filter(card => {
                    const assignees = (card?.assignee || []).map(a => String(a.id));
                    const hasWanted = assignees.some(id => wantedIds.has(id));
                    const isUnassigned = !assignees.length;
                    return (wantedIds.size ? hasWanted : true) || (wantsUnassigned && isUnassigned);
                  }),
                }));
              }

              setColumns(nextColumns);

              dispatch(getBoard({
                boardId: urlBoardId,
                stage,
                search,
                assignee_ids: assignee_ids_arr.join(','),
              })).then(({ payload }) => {
                const fresh = payload?.columns || [];
                allColumnsRef.current = fresh;

                let nc = fresh;

                if (stage) {
                  const stageMatches = (col) => {
                    const slug = (col.slug || col.title?.toLowerCase().replace(/\s+/g, '-') || '').trim();
                    return slug === stage;
                  };
                  nc = nc.filter(stageMatches);
                }

                if (search) {
                  const q = search.toLowerCase();
                  nc = nc.map(col => ({
                    ...col,
                    cards: (col.cards || []).filter(card =>
                      String(card?.title || '').toLowerCase().includes(q) ||
                      String(card?.description || '').toLowerCase().includes(q)
                    ),
                  }));
                }

                if (assignee_ids_arr.length) {
                  const wantsUnassigned = assignee_ids_arr.includes('not-assigned');
                  const wantedIds = new Set(assignee_ids_arr.filter(x => x !== 'not-assigned'));
                  nc = nc.map(col => ({
                    ...col,
                    cards: (col.cards || []).filter(card => {
                      const assignees = (card?.assignee || []).map(a => String(a.id));
                      const hasWanted = assignees.some(id => wantedIds.has(id));
                      const isUnassigned = !assignees.length;
                      return (wantedIds.size ? hasWanted : true) || (wantsUnassigned && isUnassigned);
                    }),
                  }));
                }

                setColumns(nc);
              });
            };
            return (
              <>
                <BoardTopBar />

                <ZBTabs
                  tabs={tabs}
                  defaultValue="List"
                  localStorageKey="zenboard-board-type-view"
                  externalItem={
                    <Flex alignItems="center" gap="8px" mt="-8px">
                      <AvatarGroupList
                        avatars={matchedBoard?.board_assignee}
                        onClick={() => setOpenMemberDrawer(true)}
                      // isAssignable={true}
                      />

                      {/* TODO: IT WILL BE ADDED IN THE FUTURE & This component has to be reuseable */}
                      {/* <AddMembers
                          assignedMember={matchedBoard?.board_assignee}
                          open={OpenMemberDrawer}
                          onClose={() => setOpenMemberDrawer(false)}
                          boardId={urlBoardId}
                        /> */}

                      <Button variant="outline" size="sm" onClick={() => setIsOpenTaskDrawer(true)}>
                        <IoFilter />
                        {__('Filter', 'zenboards')}
                      </Button>
                    </Flex>
                  }
                />

                <TaskFilter
                  open={isOpenTaskDrawer}
                  onClose={() => {
                    setIsOpenTaskDrawer(false)
                  }}
                  members={matchedBoard?.board_assignee || []}
                  columns={matchedBoard?.columns || []}
                  onApply={handleApplyFilters}
                />
              </>
            )
          }}
        </Formik>
      )}
    </>
  );
};

export default TaskView;
