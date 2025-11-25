import React, { useState } from "react";
import { __ } from "@wordpress/i18n";
import { useSortable, } from "@dnd-kit/sortable";
import { useDispatch, useSelector } from "react-redux";
import { deleteColumn } from "@ZBRedux/slices/BoardSlice/columns/columns";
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
  const { boardId } = useParams();
  const { data: kanabanBoards, scrumBoards } = useSelector((state) => state.boards);
  const currentBoard = [...kanabanBoards, ...scrumBoards].find(
    (item) => Number(item?.id) === Number(boardId)
  );

  const dispatch = useDispatch();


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

  const baseBg = column?.color;
  const getListColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
  // const tabView = localStorage.getItem("zenboard-board-type-view-kanban") || "Grid" || "active_sprint";
  // const tabView = localStorage.getItem("zenboard-board-type-view-kanban") || localStorage.getItem("zenboard-board-type-view-scrum");

  const isScrumBoard = currentBoard?.board_type === 'scrum';
  const tabView = isScrumBoard
    ? (localStorage.getItem("zenboard-board-type-view-scrum") || "ActiveSprint")
    : (localStorage.getItem("zenboard-board-type-view-kanban") || "List");

  const isListTab = tabView === "List";
  // const isListTab = tabView === "List" || tabView === "backlog";
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getListColumnToggleKey(column.id));
    return toggleState === null ? true : toggleState === "true";
  });

  const getGridColumnToggleKey = (id) => `zenboard-grid-column-toggle-${id}`;
  // const isGridTab = localStorage.getItem("zenboard-board-type-view") === ("Grid" || "active_sprint");
  const [collapse, setCollapse] = useState(() => {
    const collapseState = localStorage.getItem(getGridColumnToggleKey(column.id));
    return collapseState === null ? false : collapseState === "true";
  });

  const [openTaskInput, setOpenTaskInput] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    assignees: [],
    priority: "",
    dueDate: null,
  });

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


  return (
    <>
      {isListTab ? (
        <SortableColumnList
          toggleOn={toggleOn}
          setToggleOn={setToggleOn}
          getListColumnToggleKey={getListColumnToggleKey}
          setNodeRef={setNodeRef}
          isListTab={isListTab}
          column={column}
          listeners={listeners}
          attributes={attributes}
          handleDeleteColumn={handleDeleteColumn}
          baseBg={baseBg}
          openTaskInput={openTaskInput}
          columnIndex={columnIndex}
          columnId={column.id}
          openCardId={openCardId}
          setOpenCardId={setOpenCardId}
          transform={transform}
          transition={transition}
          isDragging={isDragging}
          tabView={tabView}
          handleCardReorder={handleCardReorder}
          setOpenTaskInput={setOpenTaskInput}
          formatDate={formatDate}
          newTask={newTask}
          setNewTask={setNewTask}
          setCurrentColumnId={setCurrentColumnId}
        />
      ) : (
        <SortableColumnGrid
          collapse={collapse}
          setCollapse={setCollapse}
          getGridColumnToggleKey={getGridColumnToggleKey}
          setNodeRef={setNodeRef}
          isListTab={isListTab}
          column={column}
          listeners={listeners}
          attributes={attributes}
          handleDeleteColumn={handleDeleteColumn}
          baseBg={baseBg}
          openTaskInput={openTaskInput}
          columnIndex={columnIndex}
          columnId={column.id}
          openCardId={openCardId}
          setOpenCardId={setOpenCardId}
          transform={transform}
          transition={transition}
          isDragging={isDragging}
          tabView={tabView}
          handleCardReorder={handleCardReorder}
          setOpenTaskInput={setOpenTaskInput}
          formatDate={formatDate}
          newTask={newTask}
          setNewTask={setNewTask}
          setCurrentColumnId={setCurrentColumnId}
        />
      )}
    </>
  );
};


export default SortableColumn;

