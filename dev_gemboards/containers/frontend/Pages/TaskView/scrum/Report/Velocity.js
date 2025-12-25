import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex, Table, Text } from '@chakra-ui/react';
import { API, namespace_pro } from '@ZBUtils/helper';
import { useParams } from 'react-router-dom';

const Velocity = () => {
    const { boardId } = useParams();
    useEffect(() => {
        const response = API.get(`${namespace_pro}boards/${boardId}/sprint-velocity-reports`);;
        console.log({ response });
    }, []);

    return (
        <Flex direction="column" gap="24px">
            <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                {__('Sprint reports', 'zencommunity')}
            </Text>

            <BoxView title={__('Velocity', 'zencommunity')} width="100%">
            </BoxView>

            <BoxView title={__('Sprint', 'zencommunity')} width="100%">
                <Table.Root size="sm">
                    <Table.Header>
                        <Table.Row>
                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Sprint', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Commitment', 'zencommunity')}</Table.ColumnHeader>
                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Completed', 'zencommunity')}</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        <Table.Row>
                            <Table.Cell></Table.Cell>
                            <Table.Cell></Table.Cell>
                            <Table.Cell></Table.Cell>
                        </Table.Row>
                    </Table.Body>
                </Table.Root>
            </BoxView>
        </Flex>
    );
};

export default Velocity;
