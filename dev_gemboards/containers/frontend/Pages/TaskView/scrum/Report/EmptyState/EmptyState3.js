import React from 'react';
import { __ } from '@wordpress/i18n';
import { Flex, Table } from '@chakra-ui/react';
import NoData from '@GemBoardsComponents/NoData';

const EmptyState3 = () => {
    return (
        <>
            <Table.Root size="sm">
                <Table.Header>
                    <Table.Row>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Sprint', 'zencommunity')}</Table.ColumnHeader>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Commitment', 'zencommunity')}</Table.ColumnHeader>
                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Completed', 'zencommunity')}</Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
            </Table.Root>
            <Flex alignItems="center" justifyContent="center" height="60vh">
                <NoData
                    title={__('No data found!', 'gemboards')}
                    subTitle={__('All tasks are completed or no task has added yet.', 'gemboards')}
                    nothingFound={true}
                />
            </Flex>
        </>
    );
};

export default EmptyState3;
