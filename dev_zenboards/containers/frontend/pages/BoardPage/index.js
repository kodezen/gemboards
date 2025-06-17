import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Input, InputGroup } from '@chakra-ui/react';

const BoardPage = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            marginTop="174px"
        >
            <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                gap="24px"
            >
                {/* Render recent boards here */}

                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <h1>{__('Recently Opens', 'zenboards')}</h1>
                    <Box
                        display="flex"
                        flexDirection="row"
                        alignItems="center"
                        gap="12px"
                    >
                        <InputGroup flex="1" startElement={<SearchIcon />} >
                            <Input placeholder="Search board..." />
                        </InputGroup>

                        <Button colorPalette="teal" variant="solid">
                            <Box
                                as="svg"
                                viewBox="0 0 24 24"
                                boxSize="32px"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg"
                                color="var(--zenboards-text-color)"
                            >
                                <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </Box>
                        </Button>
                    </Box>

                </Box>
            </Box>
            <Box>
                <h2>{__('My Tasks', 'zenboards')}</h2>
                {/* Render my tasks here */}
            </Box>
        </Box>
    );
};

export default BoardPage;

const SearchIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
    <path d="M15 9.5C15 6.27834 12.3883 3.66667 9.16667 3.66667C5.94501 3.66667 3.33334 6.27834 3.33334 9.5C3.33334 12.7217 5.94501 15.3333 9.16667 15.3333C12.3883 15.3333 15 12.7217 15 9.5ZM16.6667 9.5C16.6667 11.2708 16.0515 12.8971 15.0252 14.1802L18.0892 17.2441C18.4146 17.5696 18.4146 18.0971 18.0892 18.4225C17.7638 18.748 17.2362 18.748 16.9108 18.4225L13.8468 15.3586C12.5638 16.3849 10.9375 17 9.16667 17C5.02454 17 1.66667 13.6421 1.66667 9.5C1.66667 5.35786 5.02454 2 9.16667 2C13.3088 2 16.6667 5.35786 16.6667 9.5Z" fill="#141A24" />
</svg>)