import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import { Box, Flex, Table, Text } from '@chakra-ui/react';
import { API, namespace_pro } from '@GemBoardsUtils/helper';
import { useParams } from 'react-router-dom';
import NoData from '@GemBoardsComponents/NoData';
import TableLoading from '@GemBoardsComponents/Skeletons/TableLoading';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Velocity = () => {
    const { boardId } = useParams();
    const [data, setData] = useState();
    const [load, setLoad] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            try {
                setLoad(true);
                const response = await API.get(`${namespace_pro}boards/${boardId}/sprint-velocity-reports`);
                setData(response?.data);
            } catch (error) {
                console.error(error)
            } finally {
                setLoad(false)
            }
        }

        fetch();
    }, []);

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <Flex direction="column" gap="4px" bg="#fff" p="8px" boxShadow="var(--gemboards-box-shadow)">
                    <Flex alignItems="center" gap="8px">
                        <Box width='4px' height='16px' bg='#cbd5e1' borderRadius='30px' />
                        <Text margin='4px 0' fontSize='12px'>
                            <span style={{ color: '#94a3b8' }}>{__('Committed: ', 'zencommunity')}</span>
                            <strong>{payload[0]?.value || 0}</strong>
                        </Text>
                    </Flex>
                    <Flex alignItems="center" gap="8px">
                        <Box width='4px' height='16px' bg='#22A06B' borderRadius='30px' />
                        <Text margin='4px 0' fontSize='12px'>
                            <span style={{ color: '#22A06B' }}>{__('Completed: ', 'zencommunity')}</span>
                            <strong>{payload[1]?.value || 0}</strong>
                        </Text>
                    </Flex>
                </Flex>
            );
        }
        return null;
    };

    const CustomLegend = () => (
        <Flex justifyContent='center' gap='24px' mt='16px' fontSize='14px'>
            <Flex alignItems="center" gap="8px">
                <Box width='36px' height='8px' bg='#cbd5e1' borderRadius='30px' />
                <span>{__('Committed', 'zencommunity')}</span>
            </Flex>
            <Flex alignItems="center" gap="8px">
                <Box width='36px' height='8px' bg='#22A06B' borderRadius='30px' />
                <span>{__('Completed', 'zencommunity')}</span>
            </Flex>
        </Flex>
    );

    return (
        <Flex direction="column" gap="24px" width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto" padding="16px 16px 40px 16px">
            <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                {__('Sprint reports', 'zencommunity')}
            </Text>

            <BoxView title={__('Velocity', 'zencommunity')} width="100%">
                {load ? (
                    <TableLoading />
                ) : (
                    <>
                        {data?.length > 0 ? (
                            <ResponsiveContainer width="100%" height={400} style={{ marginLeft: '-50px', }}>
                                <BarChart
                                    data={data}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                                    barGap={-28}
                                    barCategoryGap="20%"
                                >
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                    <XAxis
                                        dataKey="sprint_title"
                                        axisLine={false}
                                        tickLine={false}
                                        style={{ fontSize: '12px', fill: '#64748b' }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        style={{ fontSize: '12px', fill: '#64748b' }}
                                    />
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                                    <Legend content={<CustomLegend />} />
                                    <Bar
                                        dataKey="commitment_point"
                                        fill="#cbd5e1"
                                        radius={[4, 4, 0, 0]}
                                        barSize={60}
                                        name="Committed"
                                    />
                                    <Bar
                                        dataKey="completed_point"
                                        fill="#3b82f6"
                                        radius={[4, 4, 0, 0]}
                                        barSize={40}
                                        name="Completed"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <Flex alignItems="center" justifyContent="center" height="400px">
                                <NoData
                                    title={__('No data found!', 'gemboards')}
                                    subTitle={__('Complete sprints to see velocity data.', 'gemboards')}
                                    nothingFound={true}
                                />
                            </Flex>
                        )}
                    </>
                )}
            </BoxView>

            <BoxView title={__('Sprint', 'zencommunity')} width="100%" p="8px 8px 16px 8px">
                {load ? (
                    <TableLoading />
                ) : (
                    <>
                        {data?.length > 0 ? (
                            <Table.Root size="sm" variant="unstyled">
                                <Table.Header>
                                    <Table.Row borderBottom="1px solid var(--gemboards-border-color)">
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Sprint', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Commitment', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Completed', 'zencommunity')}</Table.ColumnHeader>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {data.map((card, idx, array) => (
                                        <Table.Row key={card?.id} borderBottom={idx === array.length - 1 ? "1px solid transparent" : "1px solid var(--gemboards-border-color)"}>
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
