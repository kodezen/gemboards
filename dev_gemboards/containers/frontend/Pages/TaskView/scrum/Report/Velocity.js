import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex, Table, Text } from '@chakra-ui/react';
import { API, namespace_pro } from '@ZBUtils/helper';
import { useParams } from 'react-router-dom';
import NoData from '@ZBComponents/NoData';
import TableLoading from '@ZBComponents/Skeletons/TableLoading';

const Velocity = () => {
    const { boardId } = useParams();
    const [data, setData] = useState();
    const [load, setLoad] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            try {
                setLoad(true);
                const response = await API.get(`${namespace_pro}boards/${boardId}/sprint-velocity-reports`);;
                setData(response?.data);
            } catch (error) {
                console.error(error)
            } finally {
                setLoad(false)
            }
        }

        fetch();
    }, []);

    return (
        <Flex direction="column" gap="24px">
            <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                {__('Sprint reports', 'zencommunity')}
            </Text>

            <BoxView title={__('Velocity', 'zencommunity')} width="100%">
            </BoxView>

            <BoxView title={__('Sprint', 'zencommunity')} width="100%">
                {load ? (
                    <TableLoading />
                ) : (
                    <>
                        {data?.length > 0 ? (
                            <Table.Root size="sm">
                                <Table.Header>
                                    <Table.Row>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Sprint', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Commitment', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Completed', 'zencommunity')}</Table.ColumnHeader>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {data.map((card) => (
                                        <Table.Row key={card?.id}>
                                            <Table.Cell>{card?.sprint_title}</Table.Cell>
                                            <Table.Cell>{card?.commitment_point}</Table.Cell>
                                            <Table.Cell>{card?.completed_point}</Table.Cell>
                                        </Table.Row>
                                    ))}
                                </Table.Body>
                            </Table.Root>
                        ) : (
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
                        )}
                    </>
                )}
            </BoxView>
        </Flex>
    );
};

export default Velocity;
