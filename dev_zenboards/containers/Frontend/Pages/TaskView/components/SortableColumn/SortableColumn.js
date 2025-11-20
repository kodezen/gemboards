import React, { useState } from "react";
import { Box, Button, Editable, Flex, Icon, IconButton, Table, Text } from "@chakra-ui/react";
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
import { adjustOpacity } from "../../helper";
import { LuArchive, LuCheck, LuX } from "react-icons/lu";
import { RiArrowDownSLine, RiArrowLeftSLine, RiArrowUpSLine } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import ZBTable from "@ZBComponents/Chakra/ZBTable";
import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
import { updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
import { useParams } from "react-router-dom";
import ListRow from "../SingleTaskItems/ListRow";
import GridRow from "../SingleTaskItems/GridRow";
import { RxDragHandleDots2 } from "react-icons/rx";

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
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards?.data?.find(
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
  const tabView = localStorage.getItem("zenboard-board-type-view") || "Grid";
  const isListTab = tabView === "List";
  const [toggleOn, setToggleOn] = useState(() => {
    const toggleState = localStorage.getItem(getListColumnToggleKey(column.id));
    return toggleState === null ? true : toggleState === "true";
  });

  const getGridColumnToggleKey = (id) => `zenboard-grid-column-toggle-${id}`;
  const isGridTab = localStorage.getItem("zenboard-board-type-view") === "Grid";
  const [collapse, setCollapse] = useState(() => {
    const collapseState = localStorage.getItem(getGridColumnToggleKey(column.id));
    return collapseState === null ? true : collapseState === "true";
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

  return (
    <>
      {isListTab ? (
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
          <Icon
            {...listeners}
            aria-label="drag"
            as={RxDragHandleDots2}
            size="sm"
            variant="ghost"
            color="gray.500"
            cursor="grab"
            zIndex="10"
            marginTop="6px"
            _hover={{ bg: 'transparent', color: 'gray.700' }}
            _active={{ cursor: 'grabbing' }}
          />

          <Button
            onClick={() =>
              setToggleOn((prev) => {
                const newValue = !prev;
                localStorage.setItem(getListColumnToggleKey(column.id), newValue);
                return newValue;
              })
            }
            variant="plain"
            minWidth="auto"
            height="auto"
            padding={1}
            _hover={{ bg: "var(--zenboards-secondary-color)" }}
          >
            {toggleOn ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
          </Button>

          <Flex
            borderRadius="6px"
            p="0px"
            direction="column"
            gap="0px" 
            width="100%"
            mb="0px"
            bg="transparent"
            {...listeners}
          >
            <Box
              {...attributes}
              display="flex"
              justifyContent={!isListTab && "space-between"}
              alignItems="center"
              cursor="grab"
              padding="4px" 
              borderRadius="4px"
              height="32px"
              bg={adjustOpacity(baseBg, 0.06)}
            >
              <Flex align="center" gap="8px">
                <Editable.Root defaultValue={column?.title || "Click to edit"}>
                  <Editable.Preview
                    bg={baseBg}
                    color="#fff"
                    fontWeight="500"
                    fontSize="12px"
                    lineHeight="16px"
                    padding="4px"
                    borderRadius="4px"
                    minHeight="24px"
                  />
                  <Editable.Input
                    padding="4px"
                    minHeight="24px"
                    fontWeight="500"
                    fontSize="12px"
                    lineHeight="16px"
                  />
                  <Editable.Control>
                    <Editable.SubmitTrigger asChild>
                      <IconButton variant="outline" size="xs" height='auto' padding={1}>
                        <LuCheck />
                      </IconButton>
                    </Editable.SubmitTrigger>
                  </Editable.Control>
                </Editable.Root>

                <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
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
            </Box>

            {toggleOn && (
              <>
                {column?.cards?.length > 0 && (
                  <Table.Root size="xs" margin={0} mt="6px" >
                    <Table.Caption />
                    <Table.Header>
                      <Table.Row bg="var(--zenboards-secondary-color)" borderBottom="1px solid var(--zenboards-border-color)">
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="55%">{__("Task Name", "zenboards")}</Table.ColumnHeader>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Assignees", "zenboards")}</Table.ColumnHeader>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Date", "zenboards")}</Table.ColumnHeader>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)" p="8px 12px" htmlWidth="15%">{__("Priority", "zenboards")}</Table.ColumnHeader>
                      </Table.Row>
                    </Table.Header>
                  </Table.Root>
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

                        formatDate={formatDate}
                        newTask={newTask}
                        setNewTask={setNewTask}
                        setCurrentColumnId={setCurrentColumnId}
                        column={column}
                        setOpenTaskInput={setOpenTaskInput}
                        openTaskInput={openTaskInput}
                      />
                    ))
                  ) : column?.cards?.length === 0 ? (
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
                  ) : (
                    // This acts as a droppable area for empty columns
                    <Box
                      id={`dropzone-${column.id}`}
                      data-type="card-container"
                      data-column-id={column.id}
                      height="60px"
                      minH="60px"
                      border="2px dashed var(--zenboards-border-color)"
                      borderRadius="8px"
                      bg="rgba(255,255,255,0.1)"
                    />
                  )}
                </SortableContext>
              </>
            )}

            {openTaskInput && (
              <ListRow
                  formatDate={formatDate}
                  newTask={newTask}
                  setNewTask={setNewTask}
                  setCurrentColumnId={setCurrentColumnId}
                  column={column}
                  setOpenTaskInput={setOpenTaskInput}
                />
            )}

            {!openTaskInput && toggleOn && column?.cards?.length !== 0 && (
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
      ) : (
        <Flex
          width="100%"
          alignItems="flex-start"
          gap="0px"
          key={`column_${column.id}`}
          ref={setNodeRef}
          style={{
            transform: CSS.Transform.toString(transform),
            transition,
            opacity: isDragging ? 0.5 : 1,
            width: collapse ? '24px' : '100%',
          }}
        >
          {collapse ? (
            <Flex
              onClick={() =>
                setCollapse((prev) => {
                  const newValue = !prev;
                  localStorage.setItem(getGridColumnToggleKey(column.id), newValue);
                  return newValue;
                })
              }
              {...listeners}
              cursor="grab"
              borderRadius="6px"
              style={{
                whiteSpace: "nowrap",
                rotate: "90deg",
                width: '24px',
                marginTop: '-8px',
              }}
            >
              <Flex
                cursor="pointer"
                gap={2}
                color="#fff"
                padding="6px"
                alignItems="center"
                borderRadius="6px"
                whiteSpace="nowrap"
                bg={adjustOpacity(baseBg, 0.06)}
              >
                <Text
                  bg={baseBg}
                  fontWeight="500"
                  fontSize="12px"
                  lineHeight="16px"
                  borderRadius="4px"
                  whiteSpace="nowrap"
                  padding="4px"
                >
                  {column?.title}
                </Text>

                <Text fontSize="12px" fontWeight="500" color={baseBg} lineHeight="16px">{column?.cards?.length === 0 ? 0 : column?.cards?.length}</Text>
              </Flex>
            </Flex>
          ) : (
            <>
              <Flex
                borderRadius="6px"
                p="6px"
                direction="column"
                gap="8px"
                width="264px"
                mb="40px"
                bg={adjustOpacity(baseBg, 0.06)}
                {...listeners}
              >
                <Box
                  {...attributes}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  cursor="grab"
                  padding="0px"
                  borderRadius="4px"
                  height="32px"
                  bg={adjustOpacity(baseBg, 0.06)}
                >
                  <Flex align="center" gap="8px">
                    <Editable.Root defaultValue={column?.title || "Click to edit"}>
                      <Editable.Preview
                        bg={baseBg}
                        color="#fff"
                        fontWeight="500"
                        fontSize="12px"
                        lineHeight="16px"
                        padding="4px"
                        borderRadius="4px"
                        minHeight="24px"
                      />
                      <Editable.Input
                        padding="4px"
                        minHeight="24px"
                        fontWeight="500"
                        fontSize="12px"
                        lineHeight="16px"
                      />
                      <Editable.Control>
                        <Editable.SubmitTrigger asChild>
                          <IconButton variant="outline" size="xs" height='auto' padding={1}>
                            <LuCheck />
                          </IconButton>
                        </Editable.SubmitTrigger>
                      </Editable.Control>
                    </Editable.Root>

                    <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
                  </Flex>

                  <Box display="flex" gap="4px" alignItems="center">
                    <Button
                      onClick={() =>
                        setCollapse((prev) => {
                          const newValue = !prev;
                          localStorage.setItem(getGridColumnToggleKey(column.id), newValue);
                          return newValue;
                        })
                      }
                      variant="plain"
                      minWidth="auto"
                      height="auto"
                      padding={1}
                      _hover={{ bg: "var(--zenboards-secondary-color)" }}
                    >
                      <RiArrowLeftSLine />
                    </Button>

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
                        <GoPlus />
                      </Button>
                    )}
                  </Box>
                </Box>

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
                        formatDate={formatDate}
                        newTask={newTask}
                        setNewTask={setNewTask}
                        setCurrentColumnId={setCurrentColumnId}
                        column={column}
                        setOpenTaskInput={setOpenTaskInput}
                        openTaskInput={openTaskInput}
                      />
                    ))
                  ) : column?.cards?.length === 0 ? (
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
                  ) : (
                    // This acts as a droppable area for empty columns
                    <Box
                      id={`dropzone-${column.id}`}
                      data-type="card-container"
                      data-column-id={column.id}
                      height="60px"
                      minH="60px"
                      border="2px dashed var(--zenboards-border-color)"
                      borderRadius="8px"
                      bg="rgba(255,255,255,0.1)"
                    />
                  )}
                </SortableContext>

                {openTaskInput && (
                  <GridRow
                    formatDate={formatDate}
                    newTask={newTask}
                    setNewTask={setNewTask}
                    setCurrentColumnId={setCurrentColumnId}
                    column={column}
                    setOpenTaskInput={setOpenTaskInput}
                  />
                )}

                {!openTaskInput && column?.cards?.length !== 0 && (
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
            </>
          )}
        </Flex>
      )}
    </>
  );
};

export default SortableColumn;




// import React, { useState } from "react";
// import { Box, Button, Editable, Flex, Icon, IconButton, Table, Text } from "@chakra-ui/react";
// import { __ } from "@wordpress/i18n";
// import {
//   SortableContext,
//   useSortable,
//   verticalListSortingStrategy,
// } from "@dnd-kit/sortable";
// import { CSS } from "@dnd-kit/utilities";
// import SortableCard from "@ZBComponents/Card/SortableCard";
// import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
// import { useDispatch, useSelector } from "react-redux";
// import { deleteColumn } from "@ZBRedux/slices/BoardSlice/columns/columns";
// import { adjustOpacity } from "../../helper";
// import { LuArchive, LuCheck, LuX } from "react-icons/lu";
// import { RiArrowDownSLine, RiArrowLeftSLine, RiArrowUpSLine } from "react-icons/ri";
// import { GoPlus } from "react-icons/go";
// import ZBTable from "@ZBComponents/Chakra/ZBTable";
// import { setTaskPriority } from "@ZBRedux/slices/BoardSlice/TaskDetailsActions/TaskDetailsActions";
// import { updateCard } from "@ZBRedux/slices/BoardSlice/cards/cards";
// import { useParams } from "react-router-dom";
// import ListRow from "../SingleTaskItems/ListRow";
// import GridRow from "../SingleTaskItems/GridRow";
// import { RxDragHandleDots2 } from "react-icons/rx";

// const SortableColumn = ({
//   index: columnIndex,
//   column = {},
//   columns = [],
//   setColumns,
//   setCurrentColumnId,
//   openCardId,
//   setOpenCardId,
// }) => {
//   const { boardId } = useParams();
//   const boards = useSelector((state) => state.boards);
//   const currentBoard = boards?.data?.find(
//     (item) => Number(item?.id) === Number(boardId)
//   );

//   const dispatch = useDispatch();

//   /** DnD setup for the column itself */
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({
//     id: `column-${column.id}`,
//     data: {
//       type: "column",
//       columnId: column.id,
//     },
//   });

//   const baseBg = column?.color;
//   const tabView = localStorage.getItem("zenboard-board-type-view") || "Grid";
//   const isListTab = tabView === "List";

//   const [openTaskInput, setOpenTaskInput] = useState(false);

//   const [newTask, setNewTask] = useState({
//     title: "",
//     assignees: [],
//     priority: "",
//     dueDate: null,
//   });

//   const handleDeleteColumn = (column_id) => {
//     dispatch(deleteColumn({ column_id, board_id: currentBoard?.id }));
//   };

//   const handleCardReorder = (newCards) => {
//     const updatedColumns = columns?.map((col) =>
//       col.id === column.id ? { ...col, cards: newCards } : col
//     );
//     setColumns(updatedColumns);
//   };

//   const handleUpdateCardPriority = (card, priority) => {
//     setColumns((prev) =>
//       prev.map((col) =>
//         col.id === column.id
//           ? {
//             ...col,
//             cards: (col.cards || []).map((c) =>
//               c.task_id === card.task_id ? { ...c, priority } : c
//             ),
//           }
//           : col
//       )
//     );

//     dispatch(
//       setTaskPriority({
//         task_id: card.task_id,
//         priority,
//         board_id: currentBoard.board_id,
//         column_id: column.id,
//       })
//     );
//   };

//   const handleUpdateCardDate = (card, date) => {
//     setColumns((prev) =>
//       prev.map((col) =>
//         col.id === column.id
//           ? {
//             ...col,
//             cards: (col.cards || []).map((c) =>
//               c.task_id === card.task_id ? { ...c, due_date: date } : c
//             ),
//           }
//           : col
//       )
//     );

//     const updatedTask = {
//       id: card.task_id,
//       title: card.title,
//       content: card.description,
//       excerpt: "",
//       card_data: {
//         board_id: card.board_id ?? currentBoard.board_id,
//         column_id: card.column_id ?? column.id,
//         due_date: date,
//         sort_order: card.sort_order || 0,
//         sprint_id: card.sprint_id || 0,
//         archived: card.archived || false,
//       },
//     };

//     dispatch(updateCard(updatedTask));
//   };

//   const formatDate = (d) => {
//     if (!d) return "";
//     try {
//       const date = typeof d === "string" ? new Date(d) : d;
//       return date.toLocaleDateString(undefined, {
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//       });
//     } catch {
//       return String(d);
//     }
//   };

//   const getColumnToggleKey = (id) => `zenboard-grid-column-toggle-${id}`;
//   const isGridTab = localStorage.getItem("zenboard-board-type-view") === "Grid";
//   const [collapse, setCollapse] = useState(() => {
//     const collapseState = localStorage.getItem(getColumnToggleKey(column.id));
//     return collapseState === null ? true : collapseState === "true";
//   });

//   return (
//     <Flex
//       width="100%"
//       alignItems="flex-start"
//       gap="0px"
//       key={`column_${column.id}`}
//       ref={setNodeRef}
//       style={{
//         transform: CSS.Transform.toString(transform),
//         transition,
//         opacity: isDragging ? 0.5 : 1,
//         width: collapse ? '24px' : '100%',
//       }}
//     >
//       {collapse ? (
//         <Flex
//           onClick={() =>
//             setCollapse((prev) => {
//               const newValue = !prev;
//               localStorage.setItem(getColumnToggleKey(column.id), newValue);
//               return newValue;
//             })
//           }
//           {...listeners}
//           cursor="grab"
//           borderRadius="6px"
//           style={{
//             whiteSpace: "nowrap",
//             rotate: "90deg",
//             width: '24px',
//             marginTop: '-8px',
//           }}
//         >
//           <Flex
//             cursor="pointer"
//             gap={2}
//             color="#fff"
//             padding="6px"
//             alignItems="center"
//             borderRadius="6px"
//             whiteSpace="nowrap"
//             bg={adjustOpacity(baseBg, 0.06)}
//           >
//             <Text
//               bg={baseBg}
//               fontWeight="500"
//               fontSize="12px"
//               lineHeight="16px"
//               borderRadius="4px"
//               whiteSpace="nowrap"
//               padding="4px"
//             >
//               {column?.title}
//             </Text>

//             <Text fontSize="12px" fontWeight="500" color={baseBg} lineHeight="16px">{column?.cards?.length === 0 ? 0 : column?.cards?.length}</Text>
//           </Flex>
//         </Flex>
//       ) : (
//         <>
//           <Flex
//             borderRadius="6px"
//             p="6px"
//             direction="column"
//             gap="8px"
//             width="264px"
//             mb="40px"
//             bg={adjustOpacity(baseBg, 0.06)}
//             {...listeners}
//           >
//             <Box
//               {...attributes}
//               display="flex"
//               justifyContent="space-between"
//               alignItems="center"
//               cursor="grab"
//               padding="0px"
//               borderRadius="4px"
//               height="32px"
//               bg={adjustOpacity(baseBg, 0.06)}
//             >
//               <Flex align="center" gap="8px">
//                 <Editable.Root defaultValue={column?.title || "Click to edit"}>
//                   <Editable.Preview
//                     bg={baseBg}
//                     color="#fff"
//                     fontWeight="500"
//                     fontSize="12px"
//                     lineHeight="16px"
//                     padding="4px"
//                     borderRadius="4px"
//                     minHeight="24px"
//                   />
//                   <Editable.Input
//                     padding="4px"
//                     minHeight="24px"
//                     fontWeight="500"
//                     fontSize="12px"
//                     lineHeight="16px"
//                   />
//                   <Editable.Control>
//                     <Editable.SubmitTrigger asChild>
//                       <IconButton variant="outline" size="xs" height='auto' padding={1}>
//                         <LuCheck />
//                       </IconButton>
//                     </Editable.SubmitTrigger>
//                   </Editable.Control>
//                 </Editable.Root>

//                 <Text fontSize="12px" fontWeight="500" lineHeight="16px">{column?.cards?.length > 0 && column?.cards?.length}</Text>
//               </Flex>

//               <Box display="flex" gap="4px" alignItems="center">
//                 <Button
//                   onClick={() =>
//                     setCollapse((prev) => {
//                       const newValue = !prev;
//                       localStorage.setItem(getColumnToggleKey(column.id), newValue);
//                       return newValue;
//                     })
//                   }
//                   variant="plain"
//                   minWidth="auto"
//                   height="auto"
//                   padding={1}
//                   _hover={{ bg: "var(--zenboards-secondary-color)" }}
//                 >
//                   <RiArrowLeftSLine />
//                 </Button>

//                 <ZBMenu
//                   btnStyles={{ bg: "transparent" }}
//                   items={[
//                     {
//                       label: __("Delete", "zenboards"),
//                       value: "delete",
//                       icon: <LuArchive />,
//                       styles: {
//                         color: "fg.error",
//                         fontWeight: "600",
//                         _hover: { bg: "bg.error", color: "fg.error" },
//                       },
//                       onClick: () => handleDeleteColumn(column?.id),
//                     },
//                   ]}
//                 />

//                 {!openTaskInput && (
//                   <Button
//                     variant="plain"
//                     justifyContent="flex-start"
//                     gap="4px"
//                     minWidth="auto"
//                     height="auto"
//                     padding={tabView !== "List" && 0}
//                     onClick={() => setOpenTaskInput(true)}
//                   >
//                     <GoPlus />
//                   </Button>
//                 )}
//               </Box>
//             </Box>

//             <SortableContext
//               id={`Sortable-${column.id}`}
//               items={(column?.cards ?? []).map((c) => `card-${c.id}`)}
//               strategy={verticalListSortingStrategy}
//             >
//               {(column?.cards?.length ?? 0) > 0 ? (
//                 column.cards.map((card, cardIndex) => (
//                   <SortableCard
//                     key={card.id}
//                     card={card}
//                     columnId={column.id}
//                     columnIndex={columnIndex}
//                     cardIndex={cardIndex}
//                     cards={column.cards}
//                     onReorder={handleCardReorder}
//                     openCardId={openCardId}
//                     setOpenCardId={setOpenCardId}
//                     onCardPriorityChange={(priority) =>
//                       handleUpdateCardPriority(card, priority)
//                     }
//                     onCardDateChange={(date) => handleUpdateCardDate(card, date)}
//                     formatDate={formatDate}
//                     newTask={newTask}
//                     setNewTask={setNewTask}
//                     setCurrentColumnId={setCurrentColumnId}
//                     column={column}
//                     setOpenTaskInput={setOpenTaskInput}
//                     openTaskInput={openTaskInput}
//                   />
//                 ))
//               ) : column?.cards?.length === 0 ? (
//                 <Button
//                   variant="plain"
//                   justifyContent="flex-start"
//                   gap="4px"
//                   minWidth="auto"
//                   height="auto"
//                   width={isListTab ? "fit-content" : "auto"}
//                   padding="4px 8px"
//                   marginTop={isListTab ? "8px" : "0px"}
//                   onClick={() => setOpenTaskInput(true)}
//                 >
//                   <GoPlus /> {__("Add Task", "zenboards")}
//                 </Button>
//               ) : (
//                 // This acts as a droppable area for empty columns
//                 <Box
//                   id={`dropzone-${column.id}`}
//                   data-type="card-container"
//                   data-column-id={column.id}
//                   height="60px"
//                   minH="60px"
//                   border="2px dashed var(--zenboards-border-color)"
//                   borderRadius="8px"
//                   bg="rgba(255,255,255,0.1)"
//                 />
//               )}
//             </SortableContext>

//             {openTaskInput && (
//               <GridRow
//                 formatDate={formatDate}
//                 newTask={newTask}
//                 setNewTask={setNewTask}
//                 setCurrentColumnId={setCurrentColumnId}
//                 column={column}
//                 setOpenTaskInput={setOpenTaskInput}
//               />
//             )}

//             {!openTaskInput && column?.cards?.length !== 0 && (
//               <Button
//                 variant="plain"
//                 justifyContent="flex-start"
//                 gap="4px"
//                 minWidth="auto"
//                 height="auto"
//                 width={isListTab ? "fit-content" : "auto"}
//                 padding="4px 8px"
//                 marginTop={isListTab ? "8px" : "0px"}
//                 onClick={() => setOpenTaskInput(true)}
//               >
//                 <GoPlus /> {__("Add Task", "zenboards")}
//               </Button>
//             )}
//           </Flex>
//         </>
//       )}
//     </Flex>
//   );
// };

// export default SortableColumn;
