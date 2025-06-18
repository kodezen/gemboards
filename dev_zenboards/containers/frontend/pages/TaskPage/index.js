import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Text } from '@chakra-ui/react';
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { horizontalListSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import ColumnCard from '@ZComponents/Card/ColumnCard';
import SortableColumn from './SortableColumn';
import './styles.scss';
import { createColumn, getAllColumns } from '@ZRedux/slices/BoardSlice/columns/columns';
import { Formik } from 'formik';
import { getInitialValue } from './helper';
import { createCard } from '@ZRedux/slices/BoardSlice/cards/cards';

const BoardsColumns = [
  {
    id: 'column_1',
    title: __("To Do", "zenboards"),
    cards: [
      {
        id: 'card_1',
        title: __("Task 1", "zenboards"),
        date_time: {
          startDate: "2021-01-01",
          endDate: "2021-01-05",
          time: "23:40",
        },
        assignee: __("John Doe", "zenboards"),
      },
      {
        id: 'card_2',
        title: __("Task 2", "zenboards"),
        date_time: {
          startDate: "2021-01-03",
          endDate: "2021-01-07",
          time: "16:20",
        },
        assignee: __("John Doe", "zenboards"),
      },
      {
        id: 'card_3',
        title: __("Task 3", "zenboards"),
        date_time: {
          startDate: "2021-01-02",
          endDate: "2021-01-08",
          time: "22:40",
        },
        assignee: __("John Doe", "zenboards"),
      },
    ],
  },
  {
    id: 'column_2',
    title: __("In Progress", "zenboards"),
    cards: [
      {
        id: 'card_4',
        title: __("Task 1", "zenboards"),
        date_time: {
          startDate: "2021-01-04",
          endDate: "2021-01-10",
          time: "16:55",
        },
        assignee: __("John Doe", "zenboards"),
      },
    ],
  },
  {
    id: 'column_3',
    title: __("Done", "zenboards"),
    cards: [],
  },
];

const TaskPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [columns, setColumns] = useState(BoardsColumns);
  const [activeCard, setActiveCard] = useState(null);
  const [openColumnInput, setOpenColumnInput] = useState(false);
  const [currentColumnId, setCurrentColumnId] = useState(null);

  const { boardId } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    setIsLoading(true);
    dispatch(getBoard(boardId)).then(({ payload }) => {
      if (payload.id) {
        dispatch(getAllColumns(boardId)).then(({ payload: columns }) => {
          setColumns(columns);
          setIsLoading(false);
        })
      }
    });
  }, [boardId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  // Triggered when a drag action starts
  const handleDragStart = (event) => {
    const { active } = event;
    const { id } = active;

    // Find the card being dragged based on its unique ID
    const foundCard = columns
      .flatMap((col) => col.cards) // Flatten all cards from all columns
      .find((card) => card?.id === id); // Look for the matching card

    // If the card exists, set it as the currently active card (for styling or tracking)
    if (foundCard) setActiveCard(foundCard);
  };

  // Triggered when a drag action ends (either a card or a column is dropped)
  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveCard(null); // Clear the active card (drag state cleanup)

    // If nothing is hovered or dragged item is dropped in same position, do nothing
    if (!over || active.id === over.id) return;

    // Check if a column (not a card) is being dragged
    const activeColumn = columns.find(col => col.id === active.id);
    const overColumn = columns.find(col => col.id === over.id);

    // If both active and over items are columns, reorder columns
    if (activeColumn && overColumn) {
      const oldIndex = columns.findIndex(c => c.id === active.id);
      const newIndex = columns.findIndex(c => c.id === over.id);

      const newColumns = [...columns];
      const [movedColumn] = newColumns.splice(oldIndex, 1); // Remove the dragged column
      newColumns.splice(newIndex, 0, movedColumn); // Insert it at the new position

      setColumns(newColumns); // Update state with new column order
      return;
    }

    // Otherwise, we're dragging a card — prepare to move it
    let sourceColumnIndex, destinationColumnIndex;
    let sourceCardIndex, destinationCardIndex;

    columns.forEach((column, colIndex) => {
      // Look for the source column and card index
      const cardIndex = column.cards.findIndex((c) => c.id === active.id);
      if (cardIndex > -1) {
        sourceColumnIndex = colIndex;
        sourceCardIndex = cardIndex;
      }

      // Look for the destination column and card index
      const overCardIndex = column.cards.findIndex((c) => c.id === over.id);
      if (overCardIndex > -1) {
        destinationColumnIndex = colIndex;
        destinationCardIndex = overCardIndex;
      }

      // If the card is dropped over an empty column (no target card),
      // fallback to placing it at the start of that column
      if (column.id === over.id) {
        destinationColumnIndex = colIndex;
        destinationCardIndex = 0;
      }
    });

    // If either source or destination is not identified, exit early
    if (sourceColumnIndex === undefined || destinationColumnIndex === undefined) return;

    // Move the card from source to destination
    const cardToMove = columns[sourceColumnIndex].cards[sourceCardIndex];
    const newColumns = [...columns];

    // Remove the card from its original location
    newColumns[sourceColumnIndex].cards.splice(sourceCardIndex, 1);

    // Insert it at the new location
    newColumns[destinationColumnIndex].cards.splice(destinationCardIndex, 0, cardToMove);

    // Update the state to reflect the new card arrangement
    setColumns(newColumns);
  };

  /** @todo: apply sorting ajax.
   useEffect(()=>{
  
   },[columns])
    */

  console.log({ columns });

  const onSubmit = (values, { resetForm, setSubmitting }) => {
    setSubmitting(true);
    console.log({values});

    if (values.card_title) {
      const cardData = {
        column_id: values.id,
        board_id: values.board_id,
        card_title: values.card_title,

        // todo: change later when the ajax is fixed
        sprint_id : 1,
        sort_order: 11,
        due_date: '10th Dec 2025'
      }
      dispatch(createCard(cardData)).then(({ payload }) => {
        console.log({payload});
      }).finally(()=>{
        setSubmitting(false);
        resetForm();
      })
      return;
    }

    dispatch(createColumn(values)).then(({ payload }) => {
      setColumns([...columns, payload]);
    }).finally(() => {
      setOpenColumnInput(false);
      setSubmitting(false);
      resetForm();
    });
  }

  return (
    <>
      {isLoading ? <Loader /> : (

        <Formik
          enableReinitialize={true}
          initialValues={getInitialValue(currentColumnId, boards.columns, boardId, columns)}
          onSubmit={onSubmit}
        >
          {({ handleSubmit, setFieldValue }) => {
            return (
              <Box
                px="2"
                padding="12px"
                display="flex"
                gap="12px"
                alignItems="flex-start"
                bg="#ffffff"
                minH="calc(100vh - 8vh)"
                w="100%"
              >
                <DndContext
                  sensors={sensors}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext items={columns.map((col) => col.id)} strategy={horizontalListSortingStrategy}>
                    {columns.map((column) => (
                      <SortableColumn
                        key={column.id}
                        setCurrentColumnId={setCurrentColumnId}
                        column={column}
                        setColumns={setColumns}
                        columns={columns}
                      />
                    ))}
                  </SortableContext>
    <Box
      px="2"
      padding="12px"
      display="flex"
      gap="12px"
      alignItems="flex-start"
      bg="#ffffff"
      minH="100vh"
      w="100%"
    >
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={columns.map((col) => col.id)} strategy={horizontalListSortingStrategy}>
          {columns.map((column) => (
            <SortableColumn
              key={column.id}
              column={column}
              setColumns={setColumns}
              columns={columns}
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
                  width="200px"
                  onClick={() => setOpenColumnInput(true)}
                >
                  <Box
                    cursor="pointer"
                    display="flex"
                    gap="8px"
                    alignItems="center"
                    justifyContent="center"
                    bg="#F6F7F8"
                    borderRadius="4px"
                    border="1px solid"
                    borderColor="gray.200"
                    p="2px"
                    width="100%"
                  >
                    <Box
                      as="svg"
                      viewBox="0 0 24 24"
                      boxSize="32px"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                      color="var(--zenboards-text-color)"
                    >
                      <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </Box>
                    <Text
                      fontSize="14px"
                      fontWeight="600"
                      color="var(--zenboards-text-color)"
                    >
                      {__('Add Another State', 'zenboards')}
                    </Text>
                  </Box>
                  {openColumnInput && (
                    <Field.Root
                      bg="white"
                    >
                      <Field.Label>Name</Field.Label>
                      <Input
                        placeholder="To Do"
                        name="title"
                        bg="#FFF"
                        isRequired
                        onChange={(e) => {
                          setFieldValue('title', e.target.value);
                          setFieldValue('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'));
                          // handleSubmit();
                        }}
                        onBlur={handleSubmit}
                      />
                    </Field.Root>
                  )}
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
        </DragOverlay>
      </DndContext>

      <Box
        cursor="pointer"
        display="flex"
        gap="8px"
        alignItems="center"
        justifyContent="center"
        bg="#F6F7F8"
        borderRadius="4px"
        border="1px solid"
        borderColor="gray.200"
        p="2px"
        width="200px"
      >
        <Box
          as="svg"
          viewBox="0 0 24 24"
          boxSize="32px"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          color="var(--zenboards-text-color)"
        >
          <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </Box>
        <Text
          fontSize="14px"
          fontWeight="600"
          color="var(--zenboards-text-color)"
        >
          {__('Add Another State', 'zenboards')}
        </Text>

                </Box>
              </Box>
            )}}
        </Formik>
      )}
    </>
      </Box>
    </Box>
  );
};

export default TaskPage;