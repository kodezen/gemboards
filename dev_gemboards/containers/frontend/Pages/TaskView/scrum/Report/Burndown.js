import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import { Flex, Table, Text } from '@chakra-ui/react';
import { API, namespace_pro } from '@GemBoardsUtils/helper';
import { useParams } from 'react-router-dom';
import TableLoading from '@GemBoardsComponents/Skeletons/TableLoading';
import NoData from '@GemBoardsComponents/NoData';
import moment from 'moment';
import Select from 'react-select';

const Burndown = () => {
    const { boardId } = useParams();
    const [data, setData] = useState();
    const [load, setLoad] = useState(false);
    const [sprints, setSprints] = useState([]);
    const [selectedSprint, setSelectedSprint] = useState(null);

    useEffect(() => {
        const fetchSprints = async () => {
            try {
                const response = await API.get(`${namespace_pro}boards/${boardId}/all-sprints`);
                const sprintData = response?.data || [];
                
                const sprintOptions = sprintData.map(sprint => ({
                    value: sprint.id,
                    label: sprint.title
                }));
                
                setSprints(sprintOptions);
                
                if (sprintOptions.length > 0) {
                    setSelectedSprint(sprintOptions[0]);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchSprints();
    }, [boardId]);

    useEffect(() => {
        const fetchBurndownReport = async () => {
            if (!selectedSprint) return;

            try {
                setLoad(true);
                const response = await API.get(
                    `${namespace_pro}boards/${selectedSprint.value}/sprint-burndown-reports`
                );
                setData(response?.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoad(false);
            }
        };

        fetchBurndownReport();
    }, [selectedSprint]);

    const handleSprintChange = (option) => {
        setSelectedSprint(option);
    };

    const completed = data?.completed_cards;
    const incomplete = data?.incomplete_cards;
    const scope = data?.scope_changelogs;

    return (
        <Flex direction="column" gap="24px" width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto" padding="16px 16px 40px 16px">
            <Flex alignItems="center" justifyContent="space-between">
                <Text fontSize="24px" fontWeight="500" lineHeight="32px" color="var(--gemboards-font-black)">
                    {__('Sprint reports', 'zencommunity')}
                </Text>

                <Select
                    name="sprint"
                    classNamePrefix="gemboards-select"
                    className="gemboards-select gemboards-select--200"
                    value={selectedSprint}
                    onChange={handleSprintChange}
                    options={sprints}
                    isSearchable={true}
                    placeholder={__('Select Sprint', 'zencommunity')}
                />
            </Flex>

            {/* <BoxView title={__('Burndown Chart', 'zencommunity')} width="100%">
            </BoxView> */}

            <BoxView title={__('Report', 'zencommunity')} subtitle={__('Scope changes log', 'zencommunity')} width="100%" p="8px 8px 16px 8px">
                {load ? (
                    <TableLoading />
                ) : (
                    <>
                        {scope?.length > 0 ? (
                            <Table.Root size="sm" variant="unstyled">
                                <Table.Header>
                                    <Table.Row borderBottom="1px solid var(--gemboards-border-color)">
                                        <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Date', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader htmlWidth="15%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader htmlWidth="35%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Details of scope change', 'zencommunity')}</Table.ColumnHeader>
                                        <Table.ColumnHeader htmlWidth="25%" fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Change in estimation', 'zencommunity')}</Table.ColumnHeader>
                                    </Table.Row>
                                </Table.Header>
                                <Table.Body>
                                    {scope?.map((item, idx, array) => (
                                        <Table.Row key={item.id} borderBottom={idx === array.length - 1 ? "1px solid transparent" : "1px solid var(--gemboards-border-color)"}>
                                            <Table.Cell htmlWidth="15%">{moment(item.date).format('MMM DD, YYYY')}</Table.Cell>
                                            <Table.Cell htmlWidth="15%">{item.card_id}</Table.Cell>
                                            <Table.Cell htmlWidth="15%">
                                                {item.card_title}
                                            </Table.Cell>
                                            <Table.Cell htmlWidth="35%" dangerouslySetInnerHTML={{ __html: item.comment }} />
                                            <Table.Cell htmlWidth="25%">
                                                {item.activity_type === 'add' ? '+' : '-'}{item.story_point || 0} points
                                            </Table.Cell>
                                        </Table.Row>
                                    ))}
                                </Table.Body>
                            </Table.Root>
                        ) : (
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
                        )}
                    </>
                )}
            </BoxView>

            <Flex gap="24px" flexWrap="wrap">
                <BoxView title={__('Incomplete work items', 'zencommunity')} width="calc(50% - 12px)" p="8px 8px 16px 8px">
                    {load ? (
                        <TableLoading />
                    ) : (
                        <>
                            {incomplete?.length > 0 ? (
                                <Table.Root size="sm" variant="unstyled">
                                    <Table.Header>
                                        <Table.Row borderBottom="1px solid var(--gemboards-border-color)">
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('status', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Assignee', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Story Point', 'zencommunity')}</Table.ColumnHeader>
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {incomplete.map((card, idx, array) => (
                                            <Table.Row key={card?.id} borderBottom={idx === array.length - 1 ? "1px solid transparent" : "1px solid var(--gemboards-border-color)"}>
                                                <Table.Cell>{card?.id}</Table.Cell>
                                                <Table.Cell>{card?.card_title}</Table.Cell>
                                                <Table.Cell>
                                                    <Text fontSize="12px" lineHeight="16px" bg={card?.column_color} color="#fff" textAlign="center" borderRadius="4px" width="fit-content" p="1px 4px">
                                                        {card?.column_title}
                                                    </Text>
                                                </Table.Cell>
                                                <Table.Cell>{card?.assignee || '-'}</Table.Cell>
                                                <Table.Cell>{card?.story_point || 0}</Table.Cell>
                                            </Table.Row>
                                        ))}
                                    </Table.Body>
                                </Table.Root>
                            ) : (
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
                                            subTitle={__('All tasks are completed or no task has added yet.', 'gemboards')}
                                            nothingFound={true}
                                        />
                                    </Flex>
                                </>
                            )}
                        </>
                    )}
                </BoxView>

                <BoxView title={__('Completed work items', 'zencommunity')} width="calc(50% - 12px)" p="8px 8px 16px 8px">
                    {load ? (
                        <TableLoading />
                    ) : (
                        <>
                            {completed?.length > 0 ? (
                                <Table.Root size="sm" variant="unstyled">
                                    <Table.Header>
                                        <Table.Row borderBottom="1px solid var(--gemboards-border-color)">
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Key', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Summary', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('status', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Assignee', 'zencommunity')}</Table.ColumnHeader>
                                            <Table.ColumnHeader fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">{__('Story Point', 'zencommunity')}</Table.ColumnHeader>
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {completed.map((card, idx, array) => (
                                            <Table.Row key={card?.id} borderBottom={idx === array.length - 1 ? "1px solid transparent" : "1px solid var(--gemboards-border-color)"}>
                                                <Table.Cell>{card?.id}</Table.Cell>
                                                <Table.Cell>{card?.card_title}</Table.Cell>
                                                <Table.Cell>
                                                    <Text fontSize="12px" lineHeight="16px" bg={card?.column_color} color="#fff" textAlign="center" borderRadius="4px">
                                                        {card?.column_title}
                                                    </Text>
                                                </Table.Cell>
                                                <Table.Cell>{card?.assignee || '-'}</Table.Cell>
                                                <Table.Cell>{card?.story_point || 0}</Table.Cell>
                                            </Table.Row>
                                        ))}
                                    </Table.Body>
                                </Table.Root>
                            ) : (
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
                                            subTitle={__('Complete task to see the available list here.', 'gemboards')}
                                            nothingFound={true}
                                        />
                                    </Flex>
                                </>
                            )}
                        </>
                    )}
                </BoxView>
            </Flex>
        </Flex>
    );
};

export default Burndown;
