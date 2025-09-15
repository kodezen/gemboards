import {
	Box,
	Text,
	Flex,
	Input,
	VStack,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import React from 'react';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';

const CreateFolderForminner = () => {
	const { setFieldValue} = useFormikContext();
	return (
		<VStack
			display="flex"
			flexDirection="column"
			gap="24px"
			alignSelf="stretch"
			fontFamily="Inter"
		>
			<Box spaceY="6px" width="100%">
				<Text fontSize="14px" fontWeight=" 500" as={ 'label' }>
					{__( 'Name', 'zenboards' )}
				</Text>
					<Field
						name="folderName"
						as={ Input }
						placeholder={__( 'Ex. Hello project', 'zenboards' )}
						size="sm"
						fontSize="14px"
						color="var(--zenboards-text-color)"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						 _placeholder={{ color: "#738496"}}
					/>
			</Box>
			<Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<ZenTopBar
					title={__( 'Make Private', 'zenboards' )}
					titleSize="md"
					subtitle={__('Only you and invited members have access','zenboards')}
					subtitleSize="sm"
					subtitleWeight="normal"
					padding="0"
					borderBottomWidth="0"
					rightContent={
						<Field name="isPrivate">
							{ ( { field } ) => (
								<CustomSwitch
									{ ...field }
									value={ field.value }
									onChange={ ( e ) =>
										setFieldValue(
											'isPrivate',
											e.target.checked
										)
									}
									name="isPrivate"
								/>
							) }
						</Field>
					}
				/>
			</Flex>
		</VStack>
	);
};

export default CreateFolderForminner;
