import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Input, InputGroup, Text } from '@chakra-ui/react';
import { DownArrowIcon, GridIcon, MenuIcon, SearchIcon } from '../../../../../assets/StaticIcons';
import BoardCard from '@ZComponents/Card/BoardCard';

const BoardPage = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            margin="174px auto auto auto"
            maxW="1072px"
        >
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap="24px"
                width="100%"
            >
                {/* Render recent boards here */}

                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    w="100%"
                >
                    <Text fontSize="24px" fontWeight="600">{__('Recently Opens', 'zenboards')}</Text>
                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="12px"
                    >
                        <InputGroup flex="1" startElement={<SearchIcon />} >
                            <Input placeholder="Search board..." />
                        </InputGroup>

                        <Button bg="var(--zenboards-primary-color)" variant="solid">
                            <Box
                                as="svg"
                                viewBox="0 0 24 24"
                                boxSize="32px"
                                fill="#ffffff"
                                xmlns="http://www.w3.org/2000/svg"
                                color="#ffffff"
                            >
                                <path d="M6 12H18" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12 18V6" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </Box>
                            {__('Add new board', 'zenboards')}
                        </Button>
                    </Box>

                </Box>
                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    w="100%"
                >
                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="8px"

                    >
                        <Text
                            fontSize="16px"
                            fontWeight="400"
                            color="gray.800"
                        >{__('Filter by', 'zenboards')}</Text>

                        <Button bg="#FFF" variant="outline">
                            <Text
                                fontSize="14px"
                                fontWeight="400"
                                color="#738496"
                            >{__('Active', 'zenboards')}</Text>
                            <DownArrowIcon />
                        </Button>
                        <Button bg="#FFF" variant="outline">
                            <Text
                                fontSize="14px"
                                fontWeight="400"
                                color="#738496"
                            >{__('Ascending', 'zenboards')}</Text>
                            <DownArrowIcon />
                        </Button>
                    </Box>

                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="8px"
                    >
                        <Button bg="#E0E4E8" variant="outline" borderRadius="4px">
                            <GridIcon />
                        </Button>
                        <Button bg="#FFF" variant="outline" borderRadius="4px">
                            <MenuIcon />
                        </Button>
                    </Box>
                </Box>
                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    gap="16px"
                    padding="16px"
                    borderRadius="6px"
                    bg="#FFF"
                    boxShadow="var(--zenboards-box-shadow)"
                    w="100%"
                >
                    {[1,2,3].map(item => (
                        <BoardCard
                        
                        />
                    ))}

                </Box>
            </Box>
            <Box>
                <Text>{__('My Tasks', 'zenboards')}</Text>
                {/* Render my tasks here */}
            </Box>
        </Box>
    );
};

export default BoardPage;