import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getAllSprints } from '@ZBRedux/slices/BoardSlice/sprints/sprints';

export default function BacklogSprints ({currentBoard}) {
    const { scrumBoards } = useSelector((state) => state.boards);

    const dispatch = useDispatch();

    useEffect(() =>{
        dispatch(getAllSprints({board_id: currentBoard?.id, project_id: currentBoard?.project_id}));
    },[])

    return (
        <Flex width="100%" alignItems="flex-start" gap="4px" >
            
        </Flex>
    );
};
