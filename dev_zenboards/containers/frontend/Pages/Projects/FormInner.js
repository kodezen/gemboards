import {
	Box,
	Text,
	Flex,
	Input,
	Textarea,
	Switch,
	VStack,
	AvatarGroup,
	Avatar,
} from '@chakra-ui/react';
import { Field } from 'formik';
import React from 'react';
import { __ } from '@wordpress/i18n';

const FormInner = () => {
	return (
		<VStack
			display="flex"
			padding="24px"
			flexDirection="column"
			justifyContent="center"
			alignItems="flex-start"
			gap="24px"
			alignSelf="stretch"
			maxWidth="552px"
			fontFamily="Inter"
		>
			<Box spaceY="6px">
				<Text
					fontSize="14px"
					fontWeight=" 500"
					lineHeight="20px"
				>
					{ __( 'Icon & name', 'zenboards' ) }
				</Text>

				<Flex
					marginBottom="6px"
					gap="12px"
				>
					<Box
						display="flex"
						height="36px"
						minWidth="36px"
						padding="2px 8px"
						justifyContent="center"
						alignItems="center"
						background="#388BFF"
						borderRadius=" 4px"
						fontWeight=" 500"
						fontSize="16px"
						color="#F6F7F8"
					>
						M
					</Box>

					<Input
						placeholder={ __( 'Ex. Hello project', 'zenboards' ) }
						type="text"
						size="sm"
						width="480px"
						maxWidth='100%'
						padding="10px 10px"
						height="36px"
						fontWeight=" 400"
						fontSize="14px"
						color=" #A2ADB9"
						border="1px solid #E0E4E8"
						borderRadius="4px"
					/>
				</Flex>
			</Box>
			<Box spaceY="6px" marginTop="10px">
				<Flex alignItems="center" gap="6px">
					<Text
						fontSize="14px"
						fontWeight=" 600"
						lineHeight="20px"
					>
						{ __( 'Description', 'zenboards' ) }
					</Text>
					<Flex
						color="#586774"
						fontSize="10px"
						fontWeight="00"
						lineHeight="14px"
						width="50px"
						height="16px"
						minHeight="16px"
						padding="10px 4px"
						gap="4px"
						background="#F4F4F5"
						borderRadius=" 4px"
						alignItems="center"
						justifyContent="center"
					>
						{ __( 'optional', 'zenboards' ) }
					</Flex>
				</Flex>

				<Textarea
					placeholder={ __( 'Add description...', 'zenboards' ) }
					height="126px"
					minWidth="530px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
				/>
			</Box>
			<Flex
				justifyContent="space-between"
				alignItems="center"
				minWidth="530px"
			>
				<Box spaceY="4px">
					<Text
						color="#141A24"
						fontSize="16px"
						fontWeight="500"
						lineHeight="24px"
					>
						{ __( 'Make Private', 'zenboards' ) }
					</Text>

					<Text
						color="#738496"
						fontFamily="Inter"
						fontSize="v14px"
						fontWeight=" 400"
						lineHeight="20px"
					>
						{ __(
							'Only you and invited members have access',
							'zenboards'
						) }
					</Text>
				</Box>
				<Switch.Root
         colorPalette={ 'blue' }
         size={'md'}
         >
					<Switch.HiddenInput />
					<Switch.Control />
					<Switch.Label></Switch.Label>
				</Switch.Root>
			</Flex>
			<Flex
				justifyContent="space-between"
				minWidth="530px"
				marginTop="10px"
				alignItems="center"
			>
				<Box>
					<Text
						color=" #738496"
						fontSize="14px"
						fontWeight=" 400"
						lineHeight="20px"
					>
						{ __( 'Share only with:', 'zenboards' ) }
					</Text>
				</Box>

				<AvatarGroup gap="0" spaceX="-3" size="lg">
					<Avatar.Root>
						<Avatar.Fallback name="Uchiha Sasuke" />
						<Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd" />
					</Avatar.Root>

					<Avatar.Root>
						<Avatar.Fallback name="Baki Ani" />
						<Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c" />
					</Avatar.Root>

					<Avatar.Root variant="solid">
						<Avatar.Fallback>+3</Avatar.Fallback>
					</Avatar.Root>
				</AvatarGroup>
			</Flex>
		</VStack>
	);
};

export default FormInner;
