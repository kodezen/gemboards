import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@ZBComponents/BoxView/BoxView';
import { Flex, Table, Text } from '@chakra-ui/react';
import { API, namespace_pro } from '@ZBUtils/helper';
import { useParams } from 'react-router-dom';
import NoData from '@ZBComponents/NoData';
import TableLoading from '@ZBComponents/Skeletons/TableLoading';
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
                <div style={{
                    backgroundColor: 'white',
                    padding: '8px 12px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <p style={{ margin: '4px 0', fontSize: '12px' }}>
                        <span style={{ color: '#94a3b8' }}>Committed: </span>
                        <strong>{payload[0]?.value || 0}</strong>
                    </p>
                    <p style={{ margin: '4px 0', fontSize: '12px' }}>
                        <span style={{ color: '#3b82f6' }}>Completed: </span>
                        <strong>{payload[1]?.value || 0}</strong>
                    </p>
                </div>
            );
        }
        return null;
    };

    const CustomLegend = () => (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '24px', 
            marginTop: '16px',
            fontSize: '14px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '24px', height: '12px', backgroundColor: '#cbd5e1', borderRadius: '4px' }} />
                <span>Committed</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '24px', height: '12px', backgroundColor: '#3b82f6', borderRadius: '4px' }} />
                <span>Completed</span>
            </div>
        </div>
    );

    return (
        <Flex direction="column" gap="24px">
            <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                {__('Sprint reports', 'zencommunity')}
            </Text>

            <BoxView title={__('Velocity', 'zencommunity')} width="100%">
                {load ? (
                    <TableLoading />
                ) : (
                    <>
                        {data?.length > 0 ? (
                            <ResponsiveContainer width="100%" height={400}>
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
