import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex } from '@chakra-ui/react';

const LabelsFormInner = ({
    isOpen,
    setIsOpen,
    colors = [],
}) => {
    return (
        <Flex gap="8px">
            {colors.map(color => (
                <Box padding="12px" borderRadius="full" bg={color.bg_color} color={color.text_color} key={color.id} />
            ))}
        </Flex>
    );
};

export default LabelsFormInner;


// {
//     task_id: 12,
//     labels: [
//         { id: 1, title: 'Urgent', bg_color: '#ff0000', text_color: '#ffffff',  },
//         { id: 2, title: 'In Progress', bg_color: '#00ff00', text_color: '#000000' },
//         { id: 3, title: 'Completed', bg_color: '#0000ff', text_color: '#ffffff' }
//     ]
// }