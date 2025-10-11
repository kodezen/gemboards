import React, { useEffect } from 'react';
import { Box, Button, Input, Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import ZenTopBar from '@ZComponents/ZenTopBar';
import Select from 'react-select';
import { dateFormat, timeformat, timezone } from './helper';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';
import SettingsUploadImage from '@ZComponents/SettingUploadImage';
import { getProfileSettings, updateProfileSettings } from '@ZRedux/slices/settingSlice/settingSlice';
import { primaryBtn, settingsContent } from '../../../../../../assets/scss/chakra';

const MySettings = () => {
	const dispatch = useDispatch();
	const profileSettings = useSelector((state) => state.settings.profileSettings);

	useEffect(() => {
		dispatch(getProfileSettings());
	}, [dispatch]);

	return (
		<Formik
			enableReinitialize
			initialValues={{
				first_name: profileSettings?.first_name || '',
				last_name: profileSettings?.last_name || '',
				email: profileSettings?.email || '',
				avatar: profileSettings?.avatar || { attachment_id: null, url: '' },
				// lessons_topbar_logo: profileSettings?.lessons_topbar_logo || 0, // commented for future
			}}
			onSubmit={(values) => {
				dispatch(updateProfileSettings({
					first_name: values.first_name,
					last_name: values.last_name,
					email: values.email,
					avatar_attachment_id: values.avatar?.attachment_id || null,
				}));
			}}
		>
			{({ values, dirty, handleSubmit, setFieldValue }) => (
				<Flex {...settingsContent}>
					<Form>
						<ZenTopBar
							isStickyScroll
							title={__('My Settings', 'zenboards')}
							subtitle={__('Manage your personal details', 'zenboards')}
							rightContent={
								<Button {...primaryBtn} disabled={!dirty} onClick={handleSubmit}>
									{__('Save changes', 'zenboards')}
								</Button>
							}
						/>

						<ZenTopBar
							title={__('Profile', 'zenboards')}
							titleSize="md"
							subtitle={__('Configure the basic settings for your profile.', 'zenboards')}
							subtitleSize="sm"
							subtitleWeight="normal"
							marginBottom="24px"
							padding="0"
							borderBottomWidth="0"
						/>

						<Box
							width="100%"
							display="flex"
							flexDirection="column"
							alignItems="center"
							bg="#FFF"
							borderRadius="4px"
						>
							{/* Avatar Upload */}
							<SettingsUploadImage
								name="avatar"
								value={values.avatar?.url || ''}
								saveValueHandler={(img) => setFieldValue('avatar', img)}
							/>

							{/* Example for future topbar logo */}
							{/* <SettingsUploadImage
								name="lessons_topbar_logo"
								value={values.lessons_topbar_logo || 0}
								saveValueHandler={(val) => setFieldValue('lessons_topbar_logo', val)}
							/> */}

							<Flex direction="column" width="100%" gap="20px">
								<Flex gap="16px">
									<Flex direction="column" gap='6px' flexGrow="1">
										<ZBLabel type="basic" label={__('First Name', 'zenboards')} />
										<Input
											name="first_name"
											placeholder="Ex. John"
											value={values.first_name}
											onChange={(e) => setFieldValue('first_name', e.target.value)}
										/>
									</Flex>
									<Flex direction="column" gap='6px' flexGrow={'1'}>
										<ZBLabel type="basic" label={__('Last Name', 'zenboards')} />
										<Input
											name="last_name"
											placeholder="Ex. Doe"
											value={values.last_name}
											onChange={(e) => setFieldValue('last_name', e.target.value)}
										/>
									</Flex>
								</Flex>

								<Flex direction="column" gap='6px' flexGrow={'1'}>
									<ZBLabel type="basic" label={__('Email', 'zenboards')} />
									<Input
										name="email"
										type="email"
										placeholder="johndoe@example.com"
										value={values.email}
										onChange={(e) => setFieldValue('email', e.target.value)}
									/>
								</Flex>
							</Flex>

							<ZenTopBar
								title={__('Time preferences', 'zenboards')}
								titleSize="md"
								subtitle={__(
									'Configure the basic settings for your community.',
									'zenboards'
								)}
								subtitleSize="sm"
								subtitleWeight="normal"
								marginBottom="24px"
								padding="0"
								borderBottomWidth="0"
							/>

							<Flex
								width={'100%'}
								gap={'20px'}
								justifyContent={'space-between'}
								direction={{ base: 'column', md: 'row', ld: 'row' }}
							>
								<Flex direction="column" gap={2} width="100%">
									<ZBLabel
										type="basic"
										label={__('Preferred timezone', 'zenboards')}
									/>

									<Select
										options={timezone}
										placeholder={__('Select...', 'zenboards')}
										className="zenboards-select"
										classNamePrefix="zenboards-select"
									/>
								</Flex>

								<Flex direction="column" gap={2} width="100%">
									<ZBLabel
										type="basic"
										label={__('Time format', 'zenboards')}
									/>

									<Select
										options={timeformat}
										placeholder={__('Select...', 'zenboards')}
										className="zenboards-select"
										classNamePrefix="zenboards-select"
									/>
								</Flex>

								<Flex direction="column" gap={2} width="100%">
									<ZBLabel
										type="basic"
										label={__('Date format', 'zenboards')}
									/>

									<Select
										options={dateFormat}
										placeholder={__('Select...', 'zenboards')}
										className="zenboards-select"
										classNamePrefix="zenboards-select"
									/>
								</Flex>
							</Flex>
						</Box>
					</Form>
				</Flex>

			)}
		</Formik>
	);
};

export default MySettings;
