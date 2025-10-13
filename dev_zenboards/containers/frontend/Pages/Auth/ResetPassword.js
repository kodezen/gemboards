import React from 'react';
import {
    Box,
    Button,
    Flex,
    Field,
    Icon,
    Input,
    Text,
} from '@chakra-ui/react';
import { CiUnlock } from "react-icons/ci";
import { __ } from '@wordpress/i18n';

const ResetPassword = () => {
    return (
        <Box
            maxW="384px"
            bg="white"
            p={8}
            borderRadius="md"
            boxShadow="md"
            mx="auto"
        >
            <Flex direction="column" align="center" mb={6}>
                <Icon as={CiUnlock } boxSize={14} borderWidth="1px" borderRadius="50%" padding="14px" mb={2} />

                <Text fontSize="2xl" fontWeight="bold" mb={1}>
                    {__('Rest Password', 'zenboards')}
                </Text>

                <Text fontSize="md" color="gray.500">
                    {__('Enter your email to reset your password', 'zenboards')}
                </Text>
            </Flex>

            <Field.Root required>
                <Field.Label>
                    Email <Field.RequiredIndicator />
                </Field.Label>
                <Input type='email' placeholder={__('Enter your email', 'zenboards')} variant="outline" />
            </Field.Root>

            <Button bg="blue" width="100%" mt={6}>
                {__('Send reset link', 'zenboards')}
            </Button>
        </Box>
    );
};

export default ResetPassword;
