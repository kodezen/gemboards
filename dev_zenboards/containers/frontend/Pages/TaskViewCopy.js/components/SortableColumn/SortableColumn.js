import React, { useState, useMemo, useRef, useDeferredValue } from "react";
import { Box, Button, Flex, Icon, Text } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "@ZBComponents/Card/SortableCard";
import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
import { useDispatch, useSelector } from "react-redux";
import { deleteColumn } from "@ZBRedux/slices/BoardSlice/columns/columns";
import { adjustColor, generatePastelColor } from "../../helper";
import ZBEditableText from "@ZBComponents/Chakra/ZBEditableText";
import { LuArchive } from "react-icons/lu";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import { CiFlag1 } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import ZBTable from "@ZBComponents/Chakra/ZBTable";
import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import { updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
import { useParams } from "react-router-dom";
import ListRow from "../SingleTaskItems/ListRow";
import GridRow from "../SingleTaskItems/GridRow";
import { RxDragHandleDots2 } from "react-icons/rx";
import { primaryBtn } from "../../../../../../../assets/scss/chakra";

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
  const {data: kanabanBoards, scrumBoards} = useSelector((state) => state.boards);
  const currentBoard = [...kanabanBoards, ...scrumBoards].find(
    (item) => Number(item?.id) === Number(boardId)
  );

  const dispatch = useDispatch();
  const colorRef = useRef(generatePastelColor(String(column?.id)));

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

  const baseBg = column?.column_color || colorRef.current;
  const editableBg = useMemo(() => adjustColor(baseBg, -6), [baseBg]);
  const editableBgHovered = useMemo(() => adjustColor(baseBg, -12), [baseBg]);
  const editableColor = useMemo(() => adjustColor(baseBg, -50), [baseBg]);

  const getColumnToggleKey = (id) => `zenboard-column-toggle-${id}`;
  const tabView = localStorage.getItem("zenboard-board-type-view") || "Grid" || "active_sprint";
  const isListTab = tabView === "List" || tabView === "backlog";
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getColumnToggleKey(column.id));
    return toggleState === null ? false : toggleState === "true";
  });
  const showCards = !isListTab || toggleOn;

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

  const handleUpdateCardPriority = (card, priority) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === column.id
          ? {
            ...col,
            cards: (col.cards || []).map((c) =>
              c.task_id === card.task_id ? { ...c, priority } : c
            ),
          }
          : col
      )
    );

    dispatch(
      setTaskPriority({
        task_id: card.task_id,
        priority,
        board_id: currentBoard.board_id,
        column_id: column.id,
      })
    );
  };

  const handleUpdateCardDate = (card, date) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === column.id
          ? {
            ...col,
            cards: (col.cards || []).map((c) =>
              c.task_id === card.task_id ? { ...c, due_date: date } : c
            ),
          }
          : col
      )
    );

    const updatedTask = {
      id: card.task_id,
      title: card.title,
      content: card.description,
      excerpt: "",
      card_data: {
        board_id: card.board_id ?? currentBoard.board_id,
        column_id: card.column_id ?? column.id,
        due_date: date,
        sort_order: card.sort_order || 0,
        sprint_id: card.sprint_id || 0,
        archived: card.archived || false,
      },
    };

    dispatch(updateCard(updatedTask));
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

  const tableHeaderData = {
    columns: [
      {
        header: "Name",
        accessor: "name",
        htmlWidth: "55%",
        textAlign: "left",
        color: "#586774",
        fontWeight: "medium",
        background: "none",
        borderInline: "none",
        padding: "16px 7px !important",
        textTransform: "none",
      },
      {
        header: "Assignees",
        accessor: "assignees",
        htmlWidth: "15%",
        textAlign: "left",
        color: "#586774",
        fontWeight: "medium",
        background: "none",
        borderInline: "none",
        padding: "16px 7px !important",
        textTransform: "none",
      },
      {
        header: "Date",
        accessor: "date",
        htmlWidth: "15%",
        textAlign: "left",
        color: "#586774",
        fontWeight: "medium",
        background: "none",
        borderInline: "none",
        padding: "16px 7px !important",
        textTransform: "none",
      },
      {
        header: "Priority",
        accessor: "priority",
        htmlWidth: "15%",
        textAlign: "left",
        color: "#586774",
        fontWeight: "medium",
        background: "none",
        borderInline: "none",
        padding: "16px 7px !important",
        textTransform: "none",
      },
    ],
    rows: [{ name: "", assignees: "", date: "", priority: "" }],
  };

  return (
    <Flex
      width="100%"
      alignItems="flex-start"
      gap={isListTab ? "4px" : "0px"}
      key={`column_${column.id}`}
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      {isListTab && (
        <>
          <Icon
            {...listeners}
            aria-label="drag"
            as={RxDragHandleDots2}
            size="sm"
            variant="ghost"
            color="gray.500"
            cursor="grab"
            zIndex="10"
            marginTop="12px"
            _hover={{ bg: 'transparent', color: 'gray.700' }}
            _active={{ cursor: 'grabbing' }}
          />
          <Button
            onClick={() =>
              setToggleOn((prev) => {
                const newValue = !prev;
                localStorage.setItem(getColumnToggleKey(column.id), newValue);
                return newValue;
              })
            }
            variant="plain"
            minWidth="auto"
            height="auto"
            padding={1}
            marginTop="6px"
            _hover={{ bg: "var(--zenboards-secondary-color)" }}
          >
            {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
          </Button>
        </>
      )}

      <Flex
        borderRadius="6px"
        p={(tabView === "Grid" || tabView === "active_sprint") ? "6px" : "0px"}
        direction="column"
        gap={isListTab ? "0px" : "8px"}
        width={(tabView === "Grid" || tabView === "active_sprint") ? "256px" : "100%"}
        bg={isListTab ? "" : baseBg}
      >
        {/* Column header */}
        <Box
          {...attributes}
          // {...listeners}
          display="flex"
          justifyContent={"space-between"}
          alignItems="center"
          cursor="grab"
          padding={isListTab ? "4px" : "0px"}
          borderRadius="4px"
          height={isListTab ? "32px" : "auto"}
          bg={isListTab ? baseBg : ""}
        >
          <Flex
            justifyContent={!isListTab && "space-between"}
            alignItems="center"
          >
            <Flex align="center" gap="8px">
              {/* Drag handle icon — only this triggers drag */}
              {!isListTab && (
                <Icon
                  {...listeners}
                  aria-label="drag"
                  as={RxDragHandleDots2}
                  size="sm"
                  variant="ghost"
                  color="gray.500"
                  cursor="grab"
                  zIndex="10"
                  _hover={{ bg: 'transparent', color: 'gray.700' }}
                  _active={{ cursor: 'grabbing' }}
                />
              )}

              <ZBEditableText
                value={column?.title || "Untitled"}
                onValueChange={(val) => { }}
                onSubmit={() => { }}
                placeholder={__("Click to edit", "zenboards")}
                fontWeight="500"
                fontSize="12px"
                lineHeight="16px"
                bg={editableBg}
                color={editableColor}
                hoveredBg={editableBgHovered}
                isSubmitting={false}
              />
            </Flex>

            <Box display="flex" gap="4px" alignItems="center">
              <ZBMenu
                btnStyles={{ bg: "transparent" }}
                items={[
                  {
                    label: __("Delete", "zenboards"),
                    value: "delete",
                    icon: <LuArchive />,
                    styles: {
                      color: "fg.error",
                      fontWeight: "600",
                      _hover: { bg: "bg.error", color: "fg.error" },
                    },
                    onClick: () => handleDeleteColumn(column?.id),
                  },
                ]}
              />

              {!openTaskInput && (
                <Button
                  variant="plain"
                  justifyContent="flex-start"
                  gap="4px"
                  minWidth="auto"
                  height="auto"
                  padding={tabView !== "List" && 0}
                  onClick={() => setOpenTaskInput(true)}
                >
                  <GoPlus /> {tabView === "List" && __("Add Task", "zenboards")}
                </Button>
              )}
            </Box>
          </Flex>

          {tabView === "backlog" && (
            <Button {...primaryBtn} size="sm" height="24px !important" padding="0 12px !important"
              onClick={(e) => {
                e.stopPropagation;

              }}
            >
              {column.is_active && __("Complete sprint", "zenboards")}
              {!column.is_active && !column.is_completed && __('Start sprint', 'zenboards')}
            </Button>
          )}
        </Box>

        {/* Cards area */}
        {showCards && (
          <>
            {isListTab && (column?.cards?.length ?? 0) > 0 && (
              <ZBTable data={tableHeaderData}
                // margin="0 0 0 -45px !important"
                isBodyHide
              />
            )}

            <SortableContext
              id={`Sortable-${column.id}`}
              items={(column?.cards ?? []).map((c) => `card-${c.id}`)}
              strategy={verticalListSortingStrategy}
            >
              {(column?.cards?.length ?? 0) > 0 ? (
                column.cards.map((card, cardIndex) => (
                  <SortableCard
                    key={card.id}
                    card={card}
                    columnId={column.id}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cards={column.cards}
                    onReorder={handleCardReorder}
                    openCardId={openCardId}
                    setOpenCardId={setOpenCardId}
                    onCardPriorityChange={(priority) =>
                      handleUpdateCardPriority(card, priority)
                    }
                    onCardDateChange={(date) => handleUpdateCardDate(card, date)}
                  />
                ))
              ) : (
                // This acts as a droppable area for empty columns
                <Box
                  id={`dropzone-${column.id}`}
                // data-type="card-container"
                // data-column-id={column.id}
                // height="60px"
                // minH="60px"
                // border="2px dashed var(--zenboards-border-color)"
                // borderRadius="8px"
                // bg="rgba(255,255,255,0.1)"
                />
              )}

            </SortableContext>
          </>
        )}

        {/* Add new task row */}
        {openTaskInput &&
          (isListTab ? (
            <ListRow
              formatDate={formatDate}
              newTask={newTask}
              setNewTask={setNewTask}
              isBacklog={tabView === "backlog" ? true : false}
              isBacklogSprint={tabView === "backlog" ? true : false}
              setCurrentColumnId={setCurrentColumnId}
              column={column}
              setOpenTaskInput={setOpenTaskInput}
            />
          ) : (
            <GridRow
              formatDate={formatDate}
              newTask={newTask}
              setNewTask={setNewTask}
              setCurrentColumnId={setCurrentColumnId}
              column={column}
              setOpenTaskInput={setOpenTaskInput}
            />
          ))}

        {!openTaskInput && showCards && (
          <Button
            variant="plain"
            justifyContent="flex-start"
            gap="4px"
            minWidth="auto"
            height="auto"
            width={isListTab ? "fit-content" : "auto"}
            padding="4px 8px"
            marginTop={isListTab ? "8px" : "0px"}
            onClick={() => setOpenTaskInput(true)}
          >
            <GoPlus /> {__("Add Task", "zenboards")}
          </Button>
        )}
      </Flex>
    </Flex>
  );
};

export default SortableColumn;
