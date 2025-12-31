import React, { useEffect, useState, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Icon } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { handleDragEnd } from './helper.js';
import { PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { getBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import TaskFilter from './TaskFilter.js';
import AvatarGroupList from '@GemBoardsComponents/AvatarGroup';
import ZBTabs from '@GemBoardsComponents/Chakra/Tabs';
import ListTab from './components/TaskViewTabs/ListTab.js';
import GridTab from './components/TaskViewTabs/GridTab.js';
import { ViewTaskDetails } from './ViewTaskDrawer/index.js';
import Backlog from './scrum/TaskViewTabs/Backlog.js';
import ActiveSprint from './scrum/TaskViewTabs/ActiveSprint.js';
import { IoFilter } from "react-icons/io5";
import { GiAncientColumns } from "react-icons/gi";
import { FaList } from 'react-icons/fa6';
import { areColumnsEqual } from '@GemBoardsUtils/helper.js';
import { activeIcon, reportIcon, scrumIcon } from '../../../../../assets/staticIcons/index.js';
import { getProjectMembers } from '@GemBoardsRedux/slices/projectSlice/projectSlice.js';
import Report from './scrum/Report/index.js';

const TaskView = () => {
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const { projectMembers } = useSelector((state) => state.projects);
    const boards = [...kanbanBoards, ...scrumBoards];
    const [isLoading, setIsLoading] = useState(false);
    const [activeCard, setActiveCard] = useState(null);
    const [activeColumn, setActiveColumn] = useState(null);
    const [openColumnInput, setOpenColumnInput] = useState(false);
    const [isOpenTaskDrawer, setIsOpenTaskDrawer] = useState(false);
    const [OpenMemberDrawer, setOpenMemberDrawer] = useState(false);
    const [currentColumnId, setCurrentColumnId] = useState(null);
    const [openCardId, setOpenCardId] = useState(null);
    const dispatch = useDispatch();
    const { boardId } = useParams();
    const matchedBoard = boards?.find((item) => String(item.id) === String(boardId));
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const matchedColumns = matchedBoard?.columns ?? [];
    const [columns, setColumns] = useState(matchedColumns);
    const allColumnsRef = useRef(matchedColumns);
    const isScrumBoard = matchedBoard?.board_type === 'scrum';
    const isBacklogTab = matchedBoard?.board_type === 'scrum'
        ? localStorage.getItem(`zb-board-scrum-${boardId}`) === 'Backlog'
        : false;
    const isLoadingMoreRef = useRef(false);
    
    // console.log({isScrumBoard, isBacklogTab, matchedBoard, boardId});
    useEffect(() => {
        // setIsLoading(true);
        setPage(1);
        setHasMore(true);
        isLoadingMoreRef.current = false;
        
        dispatch(getBoard({ boardId , page: 1, isInitialLoad: true }))
            .then(({ payload }) => {
                const incoming = payload?.columns || [];
                allColumnsRef.current = incoming;
                setColumns(incoming);
        
                const pag = payload?.pagination;
                if (pag) {
                    setPage(pag.current_page);
                    setHasMore(pag.current_page < pag.total_pages);
                }
        
                setIsLoading(false);
            })
            .catch(() => {
                setIsLoading(false);
            });
    }, [boardId, isBacklogTab, dispatch]);

    useEffect(() => {
        if (!matchedBoard?.columns?.length) return;
        
        if (!isLoadingMoreRef.current && !areColumnsEqual(matchedColumns, allColumnsRef.current)) {
            allColumnsRef.current = matchedColumns;
            setColumns(matchedColumns);
        }
    }, [matchedColumns]);

    useEffect(() => {
        if(matchedBoard && !projectMembers[matchedBoard?.project_id]) {
            dispatch(getProjectMembers(matchedBoard?.project_id))
        }
    }, [matchedBoard?.project_id, dispatch, projectMembers])

    const menu = useSelector((state) => state.menu.data);
    const project = menu?.find(item => Number(item.id) === Number(matchedBoard?.project_id));

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 5 },
        })
    );

    const handleDragStart = (event) => {
        const { active } = event;
        const { id } = active;

        const foundCard = matchedColumns
            .flatMap((col) => col.cards)
            .find((card) => `card-${card.id}` === id);

        if (foundCard) setActiveCard(foundCard);

        if (String(id).startsWith('column-')) {
            const col = matchedColumns.find((c) => `column-${c.id}` === String(id));
            if (col) setActiveColumn(col);
        }
    };

    const loadMore = () => {
        if (isLoading || !hasMore || isLoadingMoreRef.current) return;

        const nextPage = page + 1;
        setIsLoading(true);
        isLoadingMoreRef.current = true;

        dispatch(getBoard({ boardId, page: nextPage, isLoadMore: true }))
            .then(({ payload }) => {
                const nextCols = payload?.columns || [];

                setColumns((prev) => {
                    const merged = prev.map((c) => ({ ...c, cards: [...(c.cards || [])] }));

                    const findIndex = (id) => merged.findIndex((m) => Number(m.id) === Number(id));

                    nextCols.forEach((incoming) => {
                        const idx = findIndex(incoming.id);
                        if (idx > -1) {
                            const existing = merged[idx];
                            const existingIds = new Set((existing.cards || []).map((c) => Number(c.id)));
                            const newCards = (incoming.cards || []).filter((c) => !existingIds.has(Number(c.id)));
                            merged[idx] = { ...existing, cards: [...existing.cards, ...newCards] };
                        } else {
                            merged.push({ ...incoming });
                        }
                    });

                    allColumnsRef.current = merged;

                    return merged;
                });

                const pag = payload?.pagination;
                if (pag) {
                    setPage(pag.current_page);
                    setHasMore(pag.current_page < pag.total_pages);
                }

                setIsLoading(false);
                isLoadingMoreRef.current = false;
            })
            .catch(() => {
                setIsLoading(false);
                isLoadingMoreRef.current = false;
            });
    };
    
    const handleScroll = (e) => {
        const el = e.target;
        const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 100;
        if (nearBottom && hasMore && !isLoading) {
            loadMore();
        }
    };

    const props = {
        handleDragStart,
        sensors,
        handleDragEnd: (event) => handleDragEnd(event, setActiveCard, matchedColumns, dispatch, setColumns, boardId),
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
        matchedBoard,
        loadMore, 
        hasMore, 
        isLoading,
        handleScroll
    };

    const scrumTabs = [
        {
            value: "Backlog",
            label: "Backlog",
            icon: scrumIcon,
            content: <Backlog {...props} />
        },
        {
            value: "ActiveSprint",
            label: "Active Sprint",
            icon: activeIcon,
            content: <ActiveSprint {...props} />
        },
        {
            value: "Report",
            label: "Report",
            icon: reportIcon,
            content: <Report {...props} />
        },
    ];

    const kanbanTabs = [
        {
            value: "List",
            label: "List",
            icon: FaList,
            content: <ListTab {...props} />
        },
        {
            value: "Grid",
            label: "Grid",
            icon: GiAncientColumns,
            content: <GridTab {...props} />
        },
    ]

    const handleApplyFilters = async (filterValues) => {
        const stage = filterValues?.stage || '';
        const search = (filterValues?.search || '').trim();
        const assignee_ids_arr = Array.isArray(filterValues?.assignee_ids)
            ? filterValues.assignee_ids.map(String)
            : (filterValues?.assignee_ids ? [String(filterValues.assignee_ids)] : []);

        // Reset pagination when applying filters
        setPage(1);
        setHasMore(true);
        isLoadingMoreRef.current = false;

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
                    const assignees = (card?.assignees || []).map(a => String(a.id));
                    const hasWanted = assignees.some(id => wantedIds.has(id));
                    const isUnassigned = !assignees.length;
                    return (wantedIds.size ? hasWanted : true) || (wantsUnassigned && isUnassigned);
                }),
            }));
        }

        setColumns(nextColumns);

        dispatch(getBoard({
            boardId,
            stage,
            search,
            assignee_ids: assignee_ids_arr.join(','),
            page: 1,
            isInitialLoad: true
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

                const pag = payload?.pagination;
                if (pag) {
                    setPage(pag.current_page);
                    setHasMore(pag.current_page < pag.total_pages);
                }
            });
    };

    return (
        <>
            <Box bg={project?.background_type === "gradient" ? project?.background : ""} bgImage={project?.background_type === "image" ? `url(${project?.background})`: undefined} bgSize="cover" backgroundPosition="center" bgRepeat="no-repeat">
                {isScrumBoard ? (
                    <ZBTabs
                        tabs={scrumTabs}
                        defaultValue={"Backlog"}
                        localStorageKey={`zb-board-scrum-${boardId}`}
                        key={`zb-board-scrum-${boardId}`}
                        padding="0"
                        externalItem={
                            <Flex alignItems="center" gap="8px">
                                <AvatarGroupList
                                    avatars={matchedBoard?.board_assignee}
                                    onClick={() => setOpenMemberDrawer(true)}
                                />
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
                                    {__('Filter', 'gemboards')}
                                </Button>
                            </Flex>
                        }
                    />
                ) : (
                    <ZBTabs
                        tabs={kanbanTabs}
                        defaultValue={"List"}
                        localStorageKey={`zb-board-kanban-${boardId}`}
                        key={`zb-board-kanban-${boardId}`}
                        padding="0"
                        externalItem={
                            <Flex alignItems="center" gap="8px">
                                <AvatarGroupList
                                    avatars={matchedBoard?.board_assignee}
                                    onClick={() => setOpenMemberDrawer(true)}
                                />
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
                                    {__('Filter', 'gemboards')}
                                </Button>
                            </Flex>
                        }
                    />
                )}
            </Box>

            <TaskFilter
                open={isOpenTaskDrawer}
                onClose={() => {
                    setIsOpenTaskDrawer(!isOpenTaskDrawer)
                }}
                members={matchedBoard?.board_assignee || []}
                columns={matchedBoard?.columns || []}
                onApply={handleApplyFilters}
            />

            <ViewTaskDetails isBacklog={Boolean(isBacklogTab)} setColumns={setColumns} />
        </>
    );
};

export default TaskView;
