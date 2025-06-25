// import React from 'react';
// import './styles.scss';

// const SubTopBar = ({ heading, status = false, children}) => {
//     return (
// 		<React.Fragment>
// 			<div className="zenboards-sub-top-header">
// 				<div className="zenboards-sub-top-header__title">
// 					{ heading }{ ' ' }
// 					{ status && (
// 						<span
// 							className={ `zenboards-status zenboards-status--${ status }` }
// 						>
// 							{ statusData[ status ] }
// 						</span>
// 					) }
// 				</div>
// 				<div className="zenboards-sub-top-header__content">
// 					{ children }
// 				</div>
// 			</div>
// 		</React.Fragment>
// 	);
// };

// export default SubTopBar;


import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';

const SubTopBar = ({ heading, children }) => {
	return (
		<Flex
			// maxW="calc(1280px - 30px)"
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
