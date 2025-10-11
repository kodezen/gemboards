import React from 'react';
import { Box, Button, Input, Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZenTopBar from '@ZComponents/ZenTopBar';
import Select from 'react-select';
import { dateFormat, timeformat, timezone } from './helper';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';
import SettingsUploadImage from '@ZComponents/SettingUploadImage';
import { useFormikContext } from 'formik';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfileSettings } from '@ZRedux/slices/settingSlice/settingSlice';

const MySettings = () => {
	const profileSettings = useSelector((state) => state.settings.profileSettings);
	const {values, handleSubmit, dirty, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(getProfileSettings());
	}, [])

	return (
		<Flex { ...settingsContent }>
			<ZenTopBar
				isStickyScroll={ true }
				title={ __( 'My Settings', 'zenboards' ) }
				subtitle={ __( 'Manage your personal details', 'zenboards' ) }
				rightContent={
					<Button
						{ ...primaryBtn }
						disabled={ ! dirty }
						onClick={ handleSubmit }
					>
						{ __( 'Save changes', 'zenboards' ) }
					</Button>
				}
			/>

			<ZenTopBar
				title={ __( 'Profile', 'zenboards' ) }
				titleSize="md"
				subtitle={ __(
					'Configure the basic settings for your profile.',
					'zenboards'
				) }
				subtitleSize="sm"
				subtitleWeight="normal"
				marginBottom="16px"
				padding="0"
				borderBottomWidth="0"
			/>

			<Box
				width="100%"
				paddingY="24px"
				gap="24px"
				display="flex"
				flexDirection="column"
				alignItems="center"
				bg="#FFF"
				borderRadius="4px"
			>
				<SettingsUploadImage
					name="lessons_topbar_logo"
					// title={ __( 'Topbar Logo', 'academy' ) }
					// imageSize={ 'Recommended Size: 80x80 pixel' }
					// value={
					// 	values.lessons_topbar_logo
					// 		? values.lessons_topbar_logo
					// 		: 0
					// }
					// saveValueHandler={ setFieldValue }
				/>

				<Flex direction={ 'column' } width={ '100%' } spaceY={ '20px' }>
					<Flex gap={ '16px' }>
						<Box flexGrow={ '1' }>
							<ZBLabel
								type="basic"
								label={ __( 'First Name', 'zenboards' ) }
							/>
							<Input placeholder="Ex. John" type="text" />
						</Box>
						<Box flexGrow={ '1' }>
							<ZBLabel
								type="basic"
								label={ __( 'Last Name', 'zenboards' ) }
							/>
							<Input placeholder="Ex. John" type="text" />
						</Box>
					</Flex>
					<Box>
						<ZBLabel
							type="basic"
							label={ __( 'Email', 'zenboards' ) }
						/>
						<Input placeholder="johndoe@example.com" type="email" />
					</Box>
				</Flex>

				{/* TODO : It will be implemented later */}
				{/* <ZenTopBar
					title={ __( 'Time preferences', 'zenboards' ) }
					titleSize="md"
					subtitle={ __(
						'Configure the basic settings for your community.',
						'zenboards'
					) }
					subtitleSize="sm"
					subtitleWeight="normal"
					marginBottom="16px"
					padding="0"
					borderBottomWidth="0"
				/>

				<Flex
					width={ '100%' }
					gap={ '10px' }
					justifyContent={ 'space-between' }
					direction={ { base: 'column', md: 'row', ld: 'row' } }
				>
					<Box flex={ '1' }>
						<ZBLabel
							type="basic"
							label={ __( 'Preferred timezone', 'zenboards' ) }
						/>

						<Select
							options={ timezone }
							placeholder={ __( 'Select...', 'zenboards' ) }
							// className="zen-com-select zen-com-select--164"
							// classNamePrefix="zen-com-select"
						/>
					</Box>

					<Box flex={ '1' }>
						<ZBLabel
							type="basic"
							label={ __( 'Time format', 'zenboards' ) }
						/>

						<Select
							options={ timeformat }
							placeholder={ __( 'Select...', 'zenboards' ) }
							// className="zen-com-select zen-com-select--164"
							// classNamePrefix="zen-com-select"
						/>
					</Box>

					<Box flex={ '1' }>
						<ZBLabel
							type="basic"
							label={ __( 'Date format', 'zenboards' ) }
						/>

						<Select
							options={ dateFormat }
							placeholder={ __( 'Select...', 'zenboards' ) }
							// className="zen-com-select zen-com-select--164"
							// classNamePrefix="zen-com-select"
						/>
					</Box>
				</Flex> */}
			</Box>
		</Flex>
	);
};

export default MySettings;
