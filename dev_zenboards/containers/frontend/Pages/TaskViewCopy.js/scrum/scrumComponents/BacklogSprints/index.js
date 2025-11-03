import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useState } from 'react';
import { GoPlus } from 'react-icons/go';
import ListRow from '../../../components/SingleTaskItems/ListRow';
import { useDispatch, useSelector } from 'react-redux';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { closestCenter, DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useCallback } from 'react';
import SortableCard from '@ZBComponents/Card/SortableCard';

export default function BacklogSprints () {
    const { scrumBoards } = useSelector((state) => state.boards);

    return (
        <Flex width="100%" alignItems="flex-start" gap="4px" >
            
        </Flex>
    );
};
