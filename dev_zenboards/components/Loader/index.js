import React from 'react';
import { __ } from '@wordpress/i18n';
import { Spinner, Text, VStack } from '@chakra-ui/react';

const Loader = () => {
    return (
        <VStack>
            <Spinner color="var(--zenboards-primary-color)" size="lg" />
            <Text color="var(--zenboards-primary-color)">
                {__('Loading...', 'zenboards')}
            </Text>
        </VStack>
    );
};

export default Loader;