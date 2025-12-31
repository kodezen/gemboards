import React, { useState } from "react";
import { __ } from "@wordpress/i18n";
import { useSortable, } from "@dnd-kit/sortable";
import { useDispatch, useSelector } from "react-redux";
import { deleteColumn } from "@GemBoardsRedux/slices/BoardSlice/columns/columns";
import { useParams } from "react-router-dom";
import SortableColumnList from "./SortableColumnList";
import SortableColumnGrid from "./SortableColumnGrid";

const SortableColumn = ({
  index: columnIndex,
  column = {},
  columns = [],
  setColumns,
  setCurrentColumnId,
  openCardId,
  setOpenCardId,
}) => {
  /** DnD setup for the column itself */
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: `column-${column.id}`,
    data: {
      type: "column",
      columnId: column.id,
    },
  });

  const { boardId } = useParams();
  const dispatch = useDispatch();
  const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
  const currentBoard = [...kanbanBoards, ...scrumBoards].find(
    (item) => Number(item?.id) === Number(boardId)
  );
  const [openTaskInput, setOpenTaskInput] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    assignees: [],
    priority: "",
    dueDate: null,
  });
  const getListColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
  const getGridColumnToggleKey = (id) => `zenboard-grid-column-toggle-${id}`;
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getListColumnToggleKey(column.id));
    return toggleState === null ? true : toggleState === "true";
  });

  const [collapse, setCollapse] = useState(() => {
    const collapseState = localStorage.getItem(getGridColumnToggleKey(column.id));
    return collapseState === null ? false : collapseState === "true";
  });

  const baseBg = column?.color;
  const isScrumBoard = currentBoard?.board_type === 'scrum';

  const tabView = isScrumBoard
    ? (localStorage.getItem("gemboardsScrumTab") || "ActiveSprint")
    : (localStorage.getItem("gemboardsKanbanTab") || "List");
  const isListTab = tabView === "List";
  const columnId = column?.id;
  
  const scrumTabGridView = isScrumBoard && localStorage.getItem(`gemboardsScrumTab-${boardId}`) === "ActiveSprint";
  const kanbanTabGridView = !isScrumBoard && localStorage.getItem(`gemboardsKanbanTab-${boardId}`) === "Grid";

  const handleDeleteColumn = (column_id) => {
    dispatch(deleteColumn({ column_id, board_id: currentBoard?.id }));
  };

  const handleCardReorder = (newCards) => {
    const updatedColumns = columns?.map((col) =>
      col.id === column.id ? { ...col, cards: newCards } : col
    );
    setColumns(updatedColumns);
  };

  const formatDate = (d) => {
    if (!d) return "";
    try {
      const date = typeof d === "string" ? new Date(d) : d;
      return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return String(d);
    }
  };

  const props = {
    toggleOn,
    collapse,
    setToggleOn,
    setCollapse,
    getListColumnToggleKey,
    getGridColumnToggleKey,
    setNodeRef,
    isListTab,
    column,
    listeners,
    attributes,
    handleDeleteColumn,
    baseBg,
    openTaskInput,
    columnIndex,
    columnId,
    openCardId,
    setOpenCardId,
    transform,
    transition,
    isDragging,
    tabView,
    handleCardReorder,
    setOpenTaskInput,
    formatDate,
    newTask,
    setNewTask,
    setCurrentColumnId,
    currentBoard,
  };

  return (
    <>
      {scrumTabGridView || kanbanTabGridView ? (
        <SortableColumnGrid {...props} />
      ) : (
        <SortableColumnList {...props} />
      )}
    </>
  );
};

export default SortableColumn;
