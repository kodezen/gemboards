import React from 'react';
import { Flex, Text } from '@chakra-ui/react';

const SubTopBar = ({ heading, children }) => {
	return (
		<Flex
			w="100%"
			mx="auto"
			px="5px"
			align="center"
			justify="space-between"
			boxSizing="border-box"
		>
			<Flex
				fontSize="20px"
				fontWeight="500"
				lineHeight="30px"
				m={0}
				p={0}
				align="center"
			>
				<Text as="span">{heading}</Text>
			</Flex>

			<Flex align="center" gap="16px">
				{children}
			</Flex>
		</Flex>
	);
};

export default SubTopBar;
