import { Avatar, AvatarGroup, Box, Button, Table, Text ,FLex} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';


const MyTasksTabContiner = () => {
    return (
        <Box display="flex" flexDirection="column" alignItems="start" gap="16px" w="100%">
            <Box
                display="flex"
                flexDirection="column"
                bg="#FFF"
                boxShadow="var(--zenboards-box-shadow)"
                borderRadius="6px"
                w="100%"
            >
                {/* <MyTasksTab /> */}

            </Box>
        </Box>
    );
};

export default MyTasksTabContiner;