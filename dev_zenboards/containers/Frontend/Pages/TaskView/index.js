import React, { useEffect, useState, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Icon } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { handleDragEnd } from './helper.js';
import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { getBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { getMemberListOfBoard } from '@ZBRedux/slices/BoardSlice/boardMember/boardMember';
import TaskFilter from './TaskFilter.js';
import AvatarGroupList from '@ZBComponents/AvatarGroup';
import TaskSkeleton from '@ZBComponents/Skeletons/TasksSkeleton';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import ListTab from './components/TaskViewTabs/ListTab.js';
import GridTab from './components/TaskViewTabs/GridTab.js';
import { ViewTaskDetails } from './ViewTaskDrawer/index.js';
import Backlog from './scrum/TaskViewTabs/Backlog.js';
import ActiveSprint from './scrum/TaskViewTabs/ActiveSprint.js';

//icons
import { IoFilter } from "react-icons/io5";
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';
import { areColumnsEqual } from '@ZBUtils/helper.js';
import { activeIcon, scrumIcon } from '../../../../../assets/staticIcons/index.js';

const TaskView = () => {
    const { data: kanabanBoards, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanabanBoards, ...scrumBoards];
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

    const matchedBoard = boards?.find((item) => Number(item.id) === Number(urlBoardId));
    const matchedColumns = matchedBoard?.columns ?? [];
    const [columns, setColumns] = useState(matchedColumns);
    const allColumnsRef = useRef(matchedColumns);

    const isScrumBoard = matchedBoard?.board_type === 'scrum';
    const isBacklogTab = localStorage.getItem('zb-board-scrum') === 'Backlog';

    useEffect(() => {
        if (Boolean(matchedBoard) && matchedBoard?.board_type === 'kanaban' && !Boolean(matchedBoard?.columns)) {
            setIsLoading(true);
            dispatch(getBoard(urlBoardId)).then(({ payload }) => {
                const incoming = payload?.columns || [];
                allColumnsRef.current = incoming;
                setColumns(incoming);
                dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
                    setIsLoading(false);
                });
            });
        }
    }, [urlBoardId, matchedBoard]);

    // useEffect(() => {
    //     //if (isBacklogTab) return;
    //     setIsLoading(true);
    //     dispatch(getBoard(urlBoardId)).then(({ payload }) => {
    //         const incoming = payload?.columns || [];
    //         allColumnsRef.current = incoming;
    //         setColumns(incoming);
    //         dispatch(getMemberListOfBoard(urlBoardId)).then(() => {
    //             setIsLoading(false);
    //         });
    //     });
    // }, [urlBoardId, isBacklogTab]);

    useEffect(() => {
        if (!matchedBoard?.columns?.length) return;
        if (!areColumnsEqual(matchedColumns, allColumnsRef.current)) {
            allColumnsRef.current = matchedColumns;
            setColumns(matchedColumns);
        }
    }, [matchedColumns]);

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
    };

    const scrumTabs = [
        {
            value: "Backlog",
            label: "Backlog",
            icon: scrumIcon(),
            content: <Backlog {...props} />
        },
        {
            value: "ActiveSprint",
            label: "Active Sprint",
            icon: activeIcon(),
            content: <ActiveSprint {...props} />
        },
    ];

    const kanabanTabs = [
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

        if (matchedBoard.board_type === 'scrum') {
            if (isBacklogTab) {
                nextColumns = [
                    {
                        id: 0,
                        title: 'Backlog',
                        slug: 'backlog',
                        cards: matchedBoard.backlog_cards
                    },
                    ...matchedBoard.sprints
                ]
            } else {
                nextColumns = allColumnsRef.current || [];
            }
        }

        if (stage) {
            const stageMatches = (col) => {
                const slug = (col.slug || col.title?.toLowerCase().replace(/\s+/g, '-') || '').trim();
                return slug === stage;
            };
            nextColumns = nextColumns.filter(stageMatches);
        }

        if (search) {// todo: update it later after member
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
                    const assignees = (card?.assignees || []).map(a => String(a.id));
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
        }))
            .then(({ payload }) => {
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
                            const assignees = (card?.assignees || []).map(a => String(a.id));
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
                    {isScrumBoard ? (
                        <ZBTabs
                            tabs={scrumTabs}
                            defaultValue={"Backlog"}
                            localStorageKey="zb-board-scrum"
                            key="zb-board-scrum"
                            externalItem={
                                <Flex alignItems="center" gap="8px">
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

                                    <Button
                                        variant="outline"
                                        fontSize="12px"
                                        fontWeight="500"
                                        lineHeight="16px"
                                        height="32px"
                                        marginBottom="4px"
                                        padding="4px 8px"
                                        size="xs"
                                        onClick={() => setIsOpenTaskDrawer(!isOpenTaskDrawer)}
                                    >
                                        <Icon as={IoFilter} boxSize="16px" />
                                        {__('Filter', 'zenboards')}
                                    </Button>
                                </Flex>
                            }
                        />
                    ) : (
                        <ZBTabs
                            tabs={kanabanTabs}
                            defaultValue={"List"}
                            localStorageKey="zb-board-kanaban"
                            key="zb-board-kanaban"
                            externalItem={
                                <Flex alignItems="center" gap="8px">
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

                                    <Button
                                        variant="outline"
                                        fontSize="12px"
                                        fontWeight="500"
                                        lineHeight="16px"
                                        height="32px"
                                        marginBottom="4px"
                                        padding="4px 8px"
                                        size="xs"
                                        onClick={() => setIsOpenTaskDrawer(!isOpenTaskDrawer)}
                                    >
                                        <Icon as={IoFilter} boxSize="16px" />
                                        {__('Filter', 'zenboards')}
                                    </Button>
                                </Flex>
                            }
                        />
                    )}

                    <TaskFilter
                        open={isOpenTaskDrawer}
                        onClose={() => {
                            setIsOpenTaskDrawer(!isOpenTaskDrawer)
                        }}
                        members={matchedBoard?.board_assignee || []}
                        columns={matchedBoard?.columns || []}
                        onApply={handleApplyFilters}
                    />
                </>
            )}

            <ViewTaskDetails isBacklog={Boolean(isBacklogTab)} />
        </>
    );
};

export default TaskView;
