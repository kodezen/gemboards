import {
    Box,
    Flex,
    Text
} from '@chakra-ui/react';

const EmptyState = ({ label, message }) => {
    return (
        <Flex
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            borderRadius="md"
            p="24px"
            textAlign="center"
            bg="white"
            minH="200px"
        >
            <Box boxSize={10} color="gray.400" mb={4}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    width="100%"
                    height="100%"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                    />
                </svg>
            </Box>
            <Text fontSize="lg" fontWeight="semibold" color="gray.700" mb={2}>
                {label}
            </Text>
            <Text fontSize="sm" color="gray.500">
                {message}
            </Text>
        </Flex>
    );
};

export default EmptyState;