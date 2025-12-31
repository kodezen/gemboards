import {
	Box,
	Text,
	Input,
	VStack,
	Span,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import React from 'react';
import { __ } from '@wordpress/i18n';
import { generateSlug } from '@GemBoardsUtils/helper';
import { commonInput } from '../../../../assets/scss/chakra';

const CreateFolderFromInner = () => {
	const { setFieldValue } = useFormikContext();

	return (
		<VStack
			display="flex"
			flexDirection="column"
			gap="24px"
			alignSelf="stretch"
			fontFamily="Inter"
		>
			<Box spaceY="6px" width="100%">
				<Text fontSize="14px" fontWeight=" 500" as={'label'}>
					{__('Name ', 'gemboards')}
					<Span color="red">*</Span>
				</Text>
				<Field
					name="folder_title"
					as={Input}
					placeholder={__('Ex. Hello project', 'gemboards')}
					size="sm"
					fontSize="14px"
					color="var(--gemboards-text-color)"
					border="1px solid var(--gemboards-border-color)"
					borderRadius="4px"
					onBlur={(e) => setFieldValue('folder_slug', generateSlug(e.target.value))}
					{...commonInput}
				/>
			</Box>
		</VStack>
	);
};

export default CreateFolderFromInner;


/****
 * 
 * Make private
 * 
 * <Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<Flex direction="column" gap={2}>
					<Text fontSize="0.875rem" fontWeight=" 500" as={'label'} m={0}>
						{__('Make Private', 'gemboards')}
					</Text>
					<Text fontSize="0.75rem" m={0}>
						{__('Only you and invited members have access', 'gemboards')}
					</Text>
				</Flex>

				<Field
					as={CustomSwitch}
					name="is_private"
					onChange={(e) => setFieldValue('is_private', e.target.checked)}
				/>

				{/* <ZenTopBar
					title={__( 'Make Private', 'gemboards' )}
					titleSize="md"
					subtitle={__('Only you and invited members have access','gemboards')}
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
				// /> */
			// </Flex>
//  * 
//  * 
//  * *****/ 