import React, { useEffect, useState, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
    //   getBoardInitialValue,
    //   handleAddTaskComment,
    //   handleCreateCard,
    //   handleCreateColumn,
    handleDragEnd,
    // handleMoveCards,
    //   handleUpdateColumn,
    //   handleUpdateTaskPriority,
    //   moveCardWithinColumn,
    //   updateTaskCard
} from './helper.js';
import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { getBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { getMemberListOfBoard } from '@ZBRedux/slices/BoardSlice/boardMember/boardMember';
import TaskFilter from './components/TaskFilter';
import AvatarGroupList from '@ZBComponents/AvatarGroup';
import TaskSkeleton from '@ZBComponents/Skeletons/TasksSkeleton';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import ListTab from './components/TaskViewTabs/ListTab.js';
import GridTab from './components/TaskViewTabs/GridTab.js';
//icons
import { IoFilter } from "react-icons/io5";
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';
import Backlog from './scrum/scrumComponents/TaskViewTabs/Backlog.js';
import ActiveSprint from './scrum/scrumComponents/TaskViewTabs/ActiveSprint.js';


const TaskViewCopy = () => {
    const { data: kanabanBoards, scrumBoards } = useSelector((state) => state.boards);
    const [isLoading, setIsLoading] = useState(false);
    const [activeCard, setActiveCard] = useState(null);
    const [activeColumn, setActiveColumn] = useState(null);
    const [openColumnInput, setOpenColumnInput] = useState(false);
    const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
    const [OpenMemberDrawer, setOpenMemberDrawer] = useState(false);
    const [currentColumnId, setCurrentColumnId] = useState(null);
    const [openCardId, setOpenCardId] = useState(null);

    const dispatch = useDispatch();
    const { boardId: urlBoardId } = useParams();

    const tabView = localStorage.getItem("zenboard-board-type-view") || "backlog";
    const isBacklogTab = tabView === "backlog";

    const matchedBoard = [...kanabanBoards, ...scrumBoards].find((item) => parseInt(item.id) === parseInt(urlBoardId));
    const isScrumBoard = matchedBoard?.board_type === 'scrum';
    const matchedColumns = matchedBoard?.columns ?? [];
    const [columns, setColumns] = useState(matchedColumns);
    const allColumnsRef = useRef(matchedColumns);

    useEffect(() => {
        if (isBacklogTab) return;
        setIsLoading(true);
        dispatch(getBoard(urlBoardId)).then(({ payload }) => {
            const incoming = payload?.columns || [];
            allColumnsRef.current = incoming;
            setColumns(incoming);
            dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
                setIsLoading(false);
            });
        });
    }, [urlBoardId, isBacklogTab]);

    useEffect(() => {
        if (!matchedBoard?.columns?.length) return;
        if (matchedColumns !== allColumnsRef.current) {
            allColumnsRef.current = matchedColumns;
            setColumns(matchedColumns);
        }
    }, [matchedColumns?.length]);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    const handleDragStart = (event) => {
        const { active } = event;
        const { id } = active;

        // Card overlay
        const foundCard = matchedColumns
            .flatMap((col) => col.cards)
            .find((card) => `card-${card.id}` === id);

        if (foundCard) setActiveCard(foundCard);

        if (String(id).startsWith('column-')) {
            const col = matchedColumns.find((c) => `column-${c.id}` === String(id));
            if (col) setActiveColumn(col);
        }
    };

    const props = {
        handleDragStart,
        sensors,
        handleDragEnd: (event) => handleDragEnd(event, setActiveCard, matchedColumns, dispatch, setColumns, urlBoardId),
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
        setColumns,
        matchedBoard
    }

    const tabs = isScrumBoard ? [
        {
            value: "backlog",
            label: "Backlog",
            // icon: <GiAncientColumns />,
            content: <Backlog {...props} />
        },
        {
            value: "active_sprint",
            label: "Active Sprint",
            // icon: <GiAncientColumns />,
            content: <ActiveSprint {...props} />
        },
    ] : [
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
            {isLoading ? (
                <TaskSkeleton />
            ) : (
                <>
                    {/* <BoardTopBar /> */}

                    <ZBTabs
                        tabs={tabs}
                        // tabs={[]}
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
            )}
        </>
    );
};

export default TaskViewCopy;
