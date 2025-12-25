import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex, Table } from '@chakra-ui/react';
import { API, namespace } from '@ZBUtils/helper';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Burndown = () => {
    const { boardId } = useParams();
    const { data: kanbanBoard, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanbanBoard, ...scrumBoards];
    // console.log(boards);
    // useEffect(() => {
    //     // /wp-json/zenboards-pro/v1/boards/{sprint_id}/sprint-burndown-reports
    //     const response = API.get(`${namespace}boards/${boardId}/sprint-burndown-reports`);;
    //     console.log({ response });
    // }, []);

    return (
        <Flex direction="column" gap="24px">
            <BoxView title={__('Burndown Chart', 'zencommunity')} width="100%">
            </BoxView>

            <BoxView title={__('Report: ', 'zencommunity')} subtitle={__('Scope changes log', 'zencommunity')} width="100%">
                <Table.Root size="sm">
                    <Table.Header>
                        <Table.Row>
                            <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Date', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader htmlWidth="35%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Details of scope change', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader htmlWidth="25%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Change in estimation', 'zencommunity')}</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        <Table.Row>
                            <Table.Cell htmlWidth="15%"></Table.Cell>
                            <Table.Cell htmlWidth="15%"></Table.Cell>
                            <Table.Cell htmlWidth="15%"></Table.Cell>
                            <Table.Cell htmlWidth="35%"></Table.Cell>
                            <Table.Cell htmlWidth="25%"></Table.Cell>
                        </Table.Row>
                    </Table.Body>
                </Table.Root>
            </BoxView>

            <Flex gap="24px" flexWrap="wrap">
                <BoxView title={__('Incomplete work items', 'zencommunity')} width="calc(50% - 12px)">
                    <Table.Root size="sm">
                        <Table.Header>
                            <Table.Row>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('status', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Assignee', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Story Point', 'zencommunity')}</Table.ColumnHeader>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </BoxView>

                <BoxView title={__('Completed work items', 'zencommunity')} width="calc(50% - 12px)">
                    <Table.Root size="sm">
                        <Table.Header>
                            <Table.Row>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('status', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Assignee', 'zencommunity')}</Table.ColumnHeader>
                                <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Story Point', 'zencommunity')}</Table.ColumnHeader>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                                <Table.Cell></Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </BoxView>
            </Flex>
        </Flex>
    );
};

export default Burndown;
