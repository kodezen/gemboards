import { Box, Button, Flex, Grid, GridItem, Input, InputGroup, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { openBoardDrawer } from '@ZRedux/slices/BoardSlice/BoardSlice';
import React from 'react';
import { CiSearch } from 'react-icons/ci';
import { GoPlus } from 'react-icons/go';
import BoardDrawer from './DashboardDrawer/BoardDrawer';
import Dropdown from '@ZComponents/Dropdown';
import { LuGrid2X2 } from 'react-icons/lu';
import { BsListTask } from 'react-icons/bs';
import BoardsSkeleton from '@ZComponents/Skeletons/BoardSkeleton';
import BoardCard from '@ZComponents/Card/BoardCard';
import { useDispatch } from 'react-redux';
import { activeOptions, ascendingOptions } from './helper';
import { useNavigate } from 'react-router-dom';
import ZBTabs from '@ZComponents/Chakra/Tabs';
import Overview from './Overview';
import Project from './Projects';
import { FaChartBar } from 'react-icons/fa';
import { MdViewKanban } from 'react-icons/md';
import ZenTopBar from '@ZComponents/ZenTopBar';

const DashboardFormInner = ({boards, layout, setLayout, templateColumns, dataFetching, defaultBorderStyles, setId, isOpenCardId, setIsOpenCardId }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
     const tabs = [
              {
                value: "OverView",
                label: "OverView",
                icon: <FaChartBar />,
                content: <>
                 <Overview/>
                </>
              },
              {
                value: "Project",
                label: "Project",
                icon: <MdViewKanban />,
                content: <>
                 <Project/>
                </>
              },
            ]
    return (
        // <Box display="flex" flexDirection="column" gap="24px" w="100%">
        //     {/* Header */}
        //     <Flex justify="space-between" align="center" w="100%">
        //         <Text fontSize="24px" fontWeight="600">{__('Recently Opens', 'zenboards')}</Text>
        //         <Flex gap="12px" align="center">
        //             <InputGroup flex="1" startElement={<CiSearch />}>
        //                 <Input placeholder="Search board..." />
        //             </InputGroup>
        //             <Button
        //                 onClick={() => dispatch(openBoardDrawer(true))}
        //                 bg="var(--zenboards-primary-color)"
        //                 variant="solid"
        //             >
        //                 <GoPlus />
        //                 {__('Add new board', 'zenboards')}
        //             </Button>
        //         <BoardDrawer />
        //         </Flex>
        //     </Flex>

        //     {/* Filters + Layout Switcher */}
        //     <Flex justify="space-between" align="center" w="100%">
        //         <Flex align="center" gap="8px">
        //             <Text fontSize="16px" color="gray.800">{__('Filter by', 'zenboards')}</Text>
        //             <Dropdown name="filter.sort_by_act_inact" placeholder="Select" options={activeOptions} isMulti={false} />
        //             <Dropdown name="filter.sort_by_asc_desc" placeholder="Select" options={ascendingOptions} isMulti={false} />
        //         </Flex>
        //         <Flex gap="8px">
        //             <Button onClick={() => setLayout('grid')} bg={layout === 'grid' ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
        //                 <LuGrid2X2 />
        //             </Button>
        //             <Button onClick={() => setLayout('flex')} bg={layout === 'flex' ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
        //                 <BsListTask />
        //             </Button>
        //         </Flex>
        //     </Flex>

        //     {/* Board Grid */}
        //     <Grid
        //         templateColumns={templateColumns}
        //         gap="16px"
        //         p="16px"
        //         bg="#FFF"
        //         borderRadius="6px"
        //         boxShadow="var(--zenboards-box-shadow)"
        //         w="100%"
        //     >
        //         {!dataFetching && boards.data?.length === 0 && (
        //             <Box
        //                 h="150px"
        //                 css={defaultBorderStyles}
        //                 cursor="pointer"
        //                 onClick={() => dispatch(openBoardDrawer(true))}
        //             >
        //                 <Flex h="100%" align="center" justify="center" color="var(--zenboards-primary-color)">
        //                     <GoPlus />
        //                     <Text fontWeight="600">{__('Add new board', 'zenboards')}</Text>
        //                 </Flex>
        //             </Box>
        //         )}

        //         {dataFetching ? (
        //             <BoardsSkeleton />
        //         ) : (
        //             boards.data.slice(0, 3).map(item => (
        //                 <GridItem key={item.board_id} colSpan={1}>
        //                     <BoardCard
        //                         id={item.board_id}
        //                         title={item.board_title}
        //                         status={item.board_status}
        //                         tag={item.board_type}
        //                         onClick={() => navigate(`/boards/${item.board_id}`)}
        //                         members={item.board_assignee}
        //                         memberCount={item.member_count}
        //                         width={layout === 'grid' ? '325px' : '100%'}
        //                         setId={setId}
        //                         isOpen={isOpenCardId}
        //                         setIsOpen={setIsOpenCardId}
        //                     />
        //                 </GridItem>
        //             ))
        //         )}
        //     </Grid>
        // </Box>
        <>
        <Box>
         <Box fontSize='0.875rem' padding={2} fontWeight='500' color='var(--zenboards-gray-color)' borderBottom='1px solid var(--zenboards-border-color)'>{__('Dashboard' , 'zenboards')}</Box>
            
        <ZBTabs
         tabs={tabs}
         defaultValue="List"
         localStorageKey="zenboard-board-type-view"
        />
        </Box>
        </>
    );
};

export default DashboardFormInner;