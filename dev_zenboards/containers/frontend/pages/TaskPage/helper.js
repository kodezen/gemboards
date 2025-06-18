export const getInitialValue = (id = null, data = null, boardId = null, columns = []) => {
    if (id && data) {
        data = data.find((item) => parseInt(item?.id) === parseInt(id));
        return {...data, sort_order: columns.length > 0 ? columns.map((col) => col?.id) : []}; //todo: Fix the sort order later
    }
    return {
        title: '',
        board_id: boardId,
        slug: '',
        sort_order: columns.length > 0 ? columns.map((col) => col?.id) : [],
        // cards: [],
    }
}