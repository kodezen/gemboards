import { useState } from 'react';
import {
	Box,
	Button,
	HStack,
	Popover,
	Circle,
	Text,
	Input,
	Portal,
	Flex,
	Grid,
} from '@chakra-ui/react';
import { Field } from 'formik';

const colors = [
	'#22A06B',
	'#6B38EC',
	'#388BFF',
	'#E2483D',
	'#CD519D',
	'#000',
	'#EA580C',
	'#E2B203',
	'#0891B2',
	'#E0E4E8',
];

const letters = [
	'A',
	'B',
	'C',
	'D',
	'E',
	,
	'F',
	'G',
	'H',
	'I',
	'J',
	'K',
	'L',
	'M',
	'N',
	'O',
	'P',
	'Q',
	'R',
	'S',
	'T',
	'U',
	'V',
	'W',
	'X',
	'Y',
	'Z',
];

const ForBackground = () => {
	const [ bgColor, setBgColor ] = useState( 'purple.400' );
	const [ icon, setIcon ] = useState( 'M' );

	//  <Popover.Root>
	//       <Popover.Trigger asChild>
	//         <Button size="sm" variant="outline">
	//           Click me
	//         </Button>
	//       </Popover.Trigger>
	//       <Portal>
	//         <Popover.Positioner>
	//           <Popover.Content>
	//             <Popover.Arrow />
	//             <Popover.Body>
	//               <Popover.Title fontWeight="medium">Naruto Form</Popover.Title>
	//               <Text my="4">
	//                 Naruto is a Japanese manga series written and illustrated by
	//                 Masashi Kishimoto.
	//               </Text>
	//               <Input placeholder="Your fav. character" size="sm" />
	//             </Popover.Body>
	//           </Popover.Content>
	//         </Popover.Positioner>
	//       </Portal>
	//     </Popover.Root>

	return (
		<Popover.Root
			positioning={ {
				placement: 'bottom-start',
			} }
		>
			<Popover.Trigger asChild>
				<Button
					size="sm"
					variant="plain"
					background={ bgColor }
					borderRadius=" 4px"
					fontWeight=" 500"
					fontSize="16px"
					color="#F6F7F8"
					padding="2px 8px"
				>
					{ icon }
				</Button>
			</Popover.Trigger>
			<Portal>
				<Popover.Positioner>
					<Popover.Content style={ { zIndex: 9999 } } spaceY="20px">
						<Popover.Arrow />
						<Popover.Body>
							<Popover.Title fontWeight="medium">
								Color
							</Popover.Title>

							<HStack spacing={ 2 } mb={ 4 } wrap="wrap">
								{ colors.map( ( color, index ) => (
									<Flex
										bg={ color }
										padding={ '2px' }
										borderRadius={ '100%' }
										display={ 'relative' }
									>
										<Circle
											key={ index }
											size="20px"
											bg={ color || '#6B38EC' }
											cursor="pointer"
											display={ 'absolute' }
											border={ '3px solid #FFFF' }
											left={ '0' }
											right={ '0' }
											top={ '0' }
											bottom={ '0' }
											onClick={ () =>
												setBgColor( color )
											}
										/>
									</Flex>
								) ) }
							</HStack>

							<Flex justifyContent={ 'space-between' } gap={'10px'}>
								<Input
									placeholder="Your fav. character"
									size="xs"
								/>
								<Button size={'xs'} >Upload</Button>
							</Flex>

							<Grid templateColumns="repeat(6, 1fr)" gap={ 2 }>
								{ letters.map( ( letter, index ) => (
									<Box
										key={ index }
										as="button"
										border="1px solid"
										borderColor="gray.300"
										borderRadius="md"
										textAlign="center"
										fontSize="14px"
										padding={'6px'}
										onClick={ () => setIcon( letter ) }
										_hover={ { bg: 'gray.100' } }
									>
										{ letter }
									</Box>
								) ) }
							</Grid>
						</Popover.Body>
					</Popover.Content>
				</Popover.Positioner>
			</Portal>
		</Popover.Root>
		// <Popover placement="bottom-start">
		//   <PopoverTrigger>
		//     <Button
		//       w="50px"
		//       h="50px"
		//       borderRadius="full"
		//       bg={bgColor}
		//       color="white"
		//       fontSize="20px"
		//       p={0}
		//     >
		//       {icon}
		//     </Button>
		//   </PopoverTrigger>

		//   <PopoverContent w="320px">
		//     <PopoverArrow />
		//     <PopoverBody>
		//       <Text fontWeight="bold" mb={2}>
		//         Color
		//       </Text>

		//       <HStack spacing={2} mb={4} wrap="wrap">
		//         {colors.map((color) => (
		//           <Circle
		//             key={color}
		//             size="30px"
		//             bg={color}
		//             cursor="pointer"
		//             border={
		//               bgColor === color ? "2px solid black" : "2px solid transparent"
		//             }
		//             onClick={() => setBgColor(color)}
		//           />
		//         ))}
		//       </HStack>

		//       <HStack mb={4}>
		//         <Input placeholder="Search" size="sm" />
		//         <Button size="sm" colorScheme="blue">
		//           Upload
		//         </Button>
		//       </HStack>

		//       <Text fontWeight="bold" mb={2}>
		//         Icon
		//       </Text>
		//       <Grid templateColumns="repeat(6, 1fr)" gap={2}>
		//         {emojis.map((e, i) => (
		//           <Box
		//             key={`${e}-${i}`}
		//             as="button"
		//             border="1px solid"
		//             borderColor="gray.300"
		//             borderRadius="md"
		//             p={2}
		//             textAlign="center"
		//             fontSize="20px"
		//             onClick={() => setIcon(e)}
		//             _hover={{ bg: "gray.100" }}
		//           >
		//             {e}
		//           </Box>
		//         ))}
		//       </Grid>
		//     </PopoverBody>
		//   </PopoverContent>
		// </Popover>
	);
};

export default ForBackground;
