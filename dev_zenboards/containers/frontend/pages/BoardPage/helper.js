import { current_user_id } from "@ZUtils/helper";
import { __ } from '@wordpress/i18n';
import { Box,
        Flex,
        Text
    } from '@chakra-ui/react';

export const getBoardsInitialValue = (id = null, data = null) => {
    if (id && data) {
        const item = data.find(item => parseInt(item.board_id) === parseInt(id));
        return item;
    }
    return {
        board_title: '',
        board_slug: '',
        board_type: '',
        description: '',
        owner_id: current_user_id,
        board_assignee: [],
        member_count: 0,
    };
}

export const initialColumnData = () => {

    return [
        {   
            id: `temp-${Date.now()}`,
            column_title: __('To Do', 'zenboards'),
            column_slug: 'to-do',
            sort_order: [],
        },
        {
            id: `temp-${Date.now()}`,
            column_title: __('In Progress', 'zenboards'),
            column_slug: 'in-progress',
            sort_order: [],
        },
        {   
            id: `temp-${Date.now()}`,
            column_title: __('Done', 'zenboards'),
            column_slug: 'done',
            sort_order: [],
        },
    ]
}

export const activeOptions = [
    { label: __("Active", "zenboards"), value: "Active" },
    { label: __("Inactive", "zenboards"), value: "inactive" },
];
export const ascendingOptions = [
    { label: __("Ascending", "zenboards"), value: "Ascending" },
    { label: __("Deascending", "zenboards"), value: "deascending" },
];

export const BoardsEmptyState = () => {
    return (
            <Flex
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    borderRadius="md"
                    p="24px"
                    textAlign="center"
                    bg="white"
                    minH="200px"
                >
                    <Box boxSize={10} color="gray.400" mb={4}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                            width="100%"
                            height="100%"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                            />
                        </svg>
                    </Box>
                    <Text fontSize="lg" fontWeight="semibold" color="gray.700" mb={2}>
                        {__('No boards found', 'zenboards')}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                        {__('Try adjusting your search or create a new board', 'zenboards')}
                    </Text>
                </Flex>
    );
};