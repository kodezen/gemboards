import React from 'react';
import { Button, Flex, HStack, Skeleton, SkeletonCircle, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import NoData from '@ZBComponents/NoData';
import { CiFolderOn } from 'react-icons/ci';
import { MdOutlineChecklist } from 'react-icons/md';
import BoxView from '@ZBComponents/BoxView/BoxView';
import ComingSoon from '@ZBComponents/ComingSoon';
import { getProject } from '@ZBRedux/slices/projectSlice/projectSlice';

const ProjectView = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const menu = useSelector(state => state.menu.data);

    const project = menu.find(item => Number(item.id) === Number(projectId))

    if (!project) return <HStack gap="5">
        <SkeletonCircle size="5" />
        <Skeleton height="5" />
    </HStack>;

    return (
        <>
            {project?.boards?.length === 0 && project?.boards?.length === 0 ? (
                <NoData
                    title={__('No item found!', 'zenboards')}
                    subTitle={__('No folders or boards found for this project.', 'zenboards')}
                />
            ) : (
                <Flex flexWrap="wrap" gap={4} p={4} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto">
                    <BoxView title={__("Recently open", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("Bookmark", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("List", "zenboards")}>
                        {project?.boards?.length > 0 ? (
                            <>
                                {project?.boards?.map((board, index, array) => (
                                    <Flex key={index} direction="column" alignItems="flex-start" mb={index === array.length - 1 ? 0 : 2}>
                                        <Button
                                            key={board.id}
                                            variant="plain"
                                            minWidth="auto"
                                            height="auto"
                                            p={0}
                                            onClick={() => navigate(`/boards/${board.id}`)}
                                        >
                                            <MdOutlineChecklist /> {board?.name}
                                        </Button>
                                    </Flex>
                                ))}
                            </>
                        ) : (
                            <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)" mb={4}>
                                {__("No direct boards found under this project", "zenboards")}
                            </Text>
                        )}

                        {project?.folders?.length > 0 && (
                            <>
                                <Flex direction="column" alignItems="flex-start" gap={2} mt={6}>
                                    {project?.folders?.map(folder => {

                                        return (
                                            <React.Fragment key={folder.id} >
                                                <Button
                                                    variant="plain"
                                                    minWidth="auto"
                                                    height="auto"
                                                    p={0}
                                                    onClick={() =>
                                                        navigate(`/projects/${projectId}/folders/${folder?.id}`)
                                                    }
                                                >
                                                    <CiFolderOn />
                                                    {folder?.name}
                                                </Button>

                                                {folder?.boards?.length > 0 ? (
                                                    <>
                                                        {folder?.boards?.map((board, idx) => (
                                                            <Flex
                                                                as="button"
                                                                key={idx}
                                                                onClick={() => navigate(`/boards/${board.id}`)}
                                                                cursor="pointer"
                                                                variant="plain"
                                                                gap={2}
                                                            >
                                                                <MdOutlineChecklist /> {board?.name}
                                                            </Flex>
                                                        ))}
                                                    </>
                                                ) : (
                                                    <Text fontSize="14px" fontWeight="400" color="var(--zenboards-font-color)" marginLeft="24px">
                                                        {__("No boards found for this folder.", "zenboards")}
                                                    </Text>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </Flex>
                            </>
                        )}
                    </BoxView>

                    <BoxView title={__("Status overview", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>
                </Flex>
            )}
        </>
    );
};

export default ProjectView;
