import React, { useEffect, useState, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box, Button, Flex, Grid, GridItem, Input, InputGroup, Text, useRecipe
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom';

import BoardCard from '@ZComponents/Card/BoardCard';
import BoardDrawer from '../BoardPage/BoardDrawer/BoardDrawer';
import Dropdown from '@ZComponents/Dropdown';
import EmptyState from '@ZComponents/EmptyState';
import BoardsSkeleton from '@ZComponents/Skeletons/BoardSkeleton';

import { createBoard, getAllBoards, updateBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

import {
    activeOptions, ascendingOptions, getBoardsInitialValue
} from './helper';
import { current_user_id, initialColumnData } from '@ZUtils/helper';

// icons
import { CiSearch } from "react-icons/ci";
import { LuGrid2X2 } from "react-icons/lu";
import { BsListTask } from "react-icons/bs";
import { GoPlus } from "react-icons/go";

const BoardPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const boards = useSelector((state) => state.boards);

    const [openDrawer, setOpenDrawer] = useState(false);
    const [dataFetching, setDataFetching] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [layout, setLayout] = useState('grid');
    const [editBoardId, setEditBoardId] = useState(null);
    const [isOpenCardId, setIsOpenCardId] = useState(null);

    const recipe = useRecipe({ key: "defaultBorderStyle" });
    const defaultBorderStyles = recipe();

    useEffect(() => {
        if (!boards.data || (boards.data && boards.data.length <= 1)) {
            setDataFetching(true);
            dispatch(getAllBoards()).finally(() => setDataFetching(false));
        }
    }, []);

    const filteredBoardList = useMemo(() => {
        if (!boards.data) return [];

        return boards.data.filter(board =>
            board?.board_title?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, boards?.data]);

    const templateColumns = layout === 'flex'
    ? "repeat(1, 1fr)"
    : { base: "repeat(1, 1fr)", sm: "repeat(2, 1fr)", md: "repeat(2, 1fr)", lg: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        setSubmitting(true);
        delete values.description;

        try {
            if (!values.board_id) {
                const { payload } = await dispatch(createBoard(values));

                if (payload?.id) {
                    const columns = initialColumnData();
                    await Promise.all(columns.map(col =>
                        dispatch(createColumn({ ...col, board_id: payload.board_id }))
                    ));

                    dispatch(addMemberToBoard({ board_id: payload.board_id, user_id: + current_user_id }));
                }
            } else {
                await dispatch(updateBoard(values));
            }
        } finally {
            resetForm();
            setOpenDrawer(false);
            setSubmitting(false);
        }
    };

    return (
        <Box maxW="1072px" p="16px" mx="auto" display="flex" flexDirection="column" gap="40px">
            <Formik
                enableReinitialize
                initialValues={getBoardsInitialValue(editBoardId, boards.data)}
                onSubmit={handleSubmit}
            >
                {({ values }) => {
                    const sortedBoards = useMemo(() => {
                        const list = Array.isArray(filteredBoardList) ? [...filteredBoardList] : [];

                        const direction = values.filter?.sort_by_asc_desc;
                        if (!direction) return list;

                        return list.sort((a, b) => {
                            const nameA = (a.board_name || '').toLowerCase();
                            const nameB = (b.board_name || '').toLowerCase();
                            return direction === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
                        });
                    }, [filteredBoardList, values.filter?.sort_by_asc_desc]);

                    return (
                        <Box display="flex" flexDirection="column" gap="24px" w="100%">
                            {/* Header Section */}
                            <Flex justify="space-between" align="center" w="100%">
                                <Text fontSize="24px" fontWeight="600">{__('All boards', 'zenboards')}</Text>
                                <Flex gap="12px">
                                    <InputGroup flex="1" startElement={<CiSearch />}>
                                        <Input
                                            placeholder="Search board..."
                                            value={searchTerm}
                                            onChange={e => setSearchTerm(e.target.value)}
                                        />
                                    </InputGroup>
                                    <Button onClick={() => setOpenDrawer(true)} bg="var(--zenboards-primary-color)">
                                        <GoPlus /> {__('Add new board', 'zenboards')}
                                    </Button>
                                    <BoardDrawer openDrawer={openDrawer || boards?.isDrawerOpen} setOpenDrawer={setOpenDrawer} />
                                </Flex>
                            </Flex>

                            {/* Filter Section */}
                            <Flex justify="space-between" align="center" w="100%">
                                <Flex gap="8px" align="center">
                                    <Text fontSize="16px" color="gray.800">{__('Filter by', 'zenboards')}</Text>
                                    <Dropdown name='filter.sort_by_act_inact' placeholder='Select' options={activeOptions} isMulti={false} />
                                    <Dropdown name='filter.sort_by_asc_desc' placeholder='Select' options={ascendingOptions} isMulti={false} />
                                </Flex>
                                <Flex gap="8px">
                                    <Button onClick={() => setLayout('grid')} bg={layout === "grid" ? '#E0E4E8' : '#FFF'} variant="outline"><LuGrid2X2 /></Button>
                                    <Button onClick={() => setLayout('flex')} bg={layout === "flex" ? '#E0E4E8' : '#FFF'} variant="outline"><BsListTask /></Button>
                                </Flex>
                            </Flex>

                            {/* Board Grid */}
                            <Grid templateColumns={templateColumns} gap="16px" p="16px" bg="#FFF" borderRadius="6px" boxShadow="var(--zenboards-box-shadow)">
                                {dataFetching ? (
                                    <BoardsSkeleton />
                                ) : (
                                    sortedBoards.length > 0 ? sortedBoards.map(item => (
                                        <GridItem key={item.board_id} colSpan={1}>
                                            <BoardCard
                                                setId={setEditBoardId}
                                                setOpenDrawer={setOpenDrawer}
                                                id={item.board_id}
                                                title={item.board_title}
                                                status={item.board_status}
                                                tag={item.board_type}
                                                onClick={() => navigate(`/boards/${item.board_id}`)}
                                                width={layout === 'grid' ? '325px' : '100%'}
                                                memberCount={item.member_count}
                                                members={item.board_assignee ?? []}
                                                isOpen={isOpenCardId}
                                                setIsOpen={setIsOpenCardId}
                                            />
                                        </GridItem>
                                        )) : (
                                            <Box
                                                h="150px"
                                                css={defaultBorderStyles}
                                                cursor="pointer"
                                                onClick={() => setOpenDrawer(true)}
                                            >
                                                <Flex align="center" justify="center" h="100%" color="var(--zenboards-primary-color)">
                                                    <GoPlus />
                                                    <Text fontWeight="600">Add new board</Text>
                                                </Flex>
                                            </Box>
                                        )
                                    )}
                            </Grid>
                        </Box>
                    );
                }}
            </Formik>
        </Box>
    );
};

export default BoardPage;
