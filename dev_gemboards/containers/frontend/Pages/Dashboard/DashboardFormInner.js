import React from 'react';
import { Box, Button, Flex, Grid, GridItem, Input, InputGroup, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { openBoardDrawer } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import { CiSearch } from 'react-icons/ci';
import { GoPlus } from 'react-icons/go';
import BoardDrawer from './DashboardDrawer/BoardDrawer';
import Dropdown from '@GemBoardsComponents/Dropdown';
import { LuGrid2X2 } from 'react-icons/lu';
import { BsListTask } from 'react-icons/bs';
import BoardsSkeleton from '@GemBoardsComponents/Skeletons/BoardSkeleton';
import BoardCard from '@GemBoardsComponents/Card/BoardCard';
import { useDispatch } from 'react-redux';
import { activeOptions, ascendingOptions } from './helper';
import { useNavigate } from 'react-router-dom';

const DashboardFormInner = ({ boards, layout, setLayout, templateColumns, dataFetching, defaultBorderStyles, setId, isOpenCardId, setIsOpenCardId }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <Box display="flex" flexDirection="column" gap="24px" w="100%">
            {/* Header */}
            <Flex justify="space-between" align="center" w="100%">
                <Text fontSize="24px" fontWeight="600">{__('Recently Opens', 'gemboards')}</Text>
                <Flex gap="12px" align="center">
                    <InputGroup flex="1" startElement={<CiSearch />}>
                        <Input placeholder="Search board..." />
                    </InputGroup>
                    <Button
                        onClick={() => dispatch(openBoardDrawer(true))}
                        bg="var(--gemboards-primary-color)"
                        variant="solid"
                    >
                        <GoPlus />
                        {__('Add new board', 'gemboards')}
                    </Button>
                    <BoardDrawer />
                </Flex>
            </Flex>

            {/* Filters + Layout Switcher */}
            <Flex justify="space-between" align="center" w="100%">
                <Flex align="center" gap="8px">
                    <Text fontSize="16px" color="gray.800">{__('Filter by', 'gemboards')}</Text>
                    <Dropdown name="filter.sort_by_act_inact" placeholder="Select" options={activeOptions} isMulti={false} />
                    <Dropdown name="filter.sort_by_asc_desc" placeholder="Select" options={ascendingOptions} isMulti={false} />
                </Flex>
                <Flex gap="8px">
                    <Button onClick={() => setLayout('grid')} bg={layout === 'grid' ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
                        <LuGrid2X2 />
                    </Button>
                    <Button onClick={() => setLayout('flex')} bg={layout === 'flex' ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
                        <BsListTask />
                    </Button>
                </Flex>
            </Flex>

            {/* Board Grid */}
            <Grid
                templateColumns={templateColumns}
                gap="16px"
                p="16px"
                bg="#FFF"
                borderRadius="6px"
                boxShadow="var(--gemboards-box-shadow)"
                w="100%"
            >
                {!dataFetching && boards?.data?.length === 0 && (
                    <Box
                        h="150px"
                        css={defaultBorderStyles}
                        cursor="pointer"
                        onClick={() => dispatch(openBoardDrawer(true))}
                    >
                        <Flex h="100%" align="center" justify="center" color="var(--gemboards-primary-color)">
                            <GoPlus />
                            <Text fontWeight="600">{__('Add new board', 'gemboards')}</Text>
                        </Flex>
                    </Box>
                )}

                {dataFetching ? (
                    <BoardsSkeleton />
                ) : (
                    boards?.data.slice(0, 3).map(item => (
                        <GridItem key={item.board_id} colSpan={1}>
                            <BoardCard
                                id={item.board_id}
                                title={item.board_title}
                                status={item.board_status}
                                tag={item.board_type}
                                onClick={() => navigate(`/boards/${item.board_id}`)}
                                members={item.board_assignee}
                                memberCount={item.member_count}
                                width={layout === 'grid' ? '325px' : '100%'}
                                setId={setId}
                                isOpen={isOpenCardId}
                                setIsOpen={setIsOpenCardId}
                                projectID={item.projectID}
                            />
                        </GridItem>
                    ))
                )}
            </Grid>
        </Box>
    );
};

export default DashboardFormInner;
