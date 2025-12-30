import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Table } from '@chakra-ui/react';
import NoData from '@GemBoardsComponents/NoData';

const EmptyState2 = () => {
    return (
        <>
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
            </Table.Root>
            <Flex alignItems="center" justifyContent="center" height="60vh">
                <NoData
                    title={__('No data found!', 'gemboards')}
                    subTitle={__('Please add data in the sprint to see available list here.', 'gemboards')}
                    nothingFound={true}
                />
            </Flex>
        </>
    );
};

export default EmptyState2;
