import React, { useEffect } from 'react';
import { Box, Button, Input, Flex, Spinner, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import ZenTopBar from '@GemBoardsComponents/ZenTopBar';
import SettingsUploadImage from '@GemBoardsComponents/SettingUploadImage';
import { getProfileSettings, updateProfileSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import { commonInput, primaryBtn, settingsContent } from '../../../../../../assets/scss/chakra';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';

const MySettings = () => {
	const dispatch = useDispatch();
	const profileSettings = useSelector((state) => state.settings.profileSettings);

	useEffect(() => {
		if (!profileSettings) {
			dispatch(getProfileSettings());
		}
	}, [dispatch]);

	return (
		<Formik
			enableReinitialize
			initialValues={{
				first_name: profileSettings?.first_name || '',
				last_name: profileSettings?.last_name || '',
				email: profileSettings?.email || '',
				avatar_attachment_id: profileSettings?.avatar?.attachment_id || null,
				// lessons_topbar_logo: profileSettings?.lessons_topbar_logo || 0, // commented for future
			}}
			onSubmit={(values) => {
				if (values.first_name === "") {
					dispatch(showNotification({
						message: __("Enter your first name first, 'gemboards'"),
						isShow: true,
						type: 'error'
					}));
				} else if (values.email === "") {
					dispatch(showNotification({
						message: __("Enter your email address"),
						isShow: true,
						type: 'error'
					}));
					return;
				} else {
					dispatch(updateProfileSettings(values)).then(
						dispatch(showNotification({
							message: __("My Settings saved."),
							isShow: true,
							type: 'success'
						}))
					);
				}
			}}
		>
			{({ values, dirty, handleSubmit, setFieldValue, isSubmitting }) => (
				<Flex {...settingsContent}>
					<Form>
						<ZenTopBar
							isStickyScroll
							title={__('My Settings', 'gemboards')}
							subtitle={__('Manage your personal details', 'gemboards')}
							rightContent={
								<Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
									{isSubmitting ? (
										<>
											<Spinner
												color="var(--gemboards-primary-color)"
												css={{ "--spinner-track-color": "var(--gemboards-secondary-color)" }}
											/>

											{__('Save changes', 'gemboards')}
										</>
									) : __('Save changes', 'gemboards')}
								</Button>
							}
						/>

						<ZenTopBar
							title={__('Profile', 'gemboards')}
							titleSize="md"
							subtitle={__('Configure the basic settings for your profile.', 'gemboards')}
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
								name="avatar_attachment_id"
								value={values?.avatar_attachment_id}
								saveValueHandler={(img) => setFieldValue('avatar_attachment_id', img)}
								title={__("Profile image", "gemboards")}
								subtitle={__("Upload image with recommended 180x180px size", "gemboards")}
							/>

							<Flex direction="column" width="100%" gap="20px">
								<Flex gap="16px">
									<Flex direction="column" gap="8px" width="100%">
										<Text fontSize="14px" fontWeight="400" color="var(--gemboards-font-black)">{__('First Name', 'gemboards')}</Text>
										<Input
											name="first_name"
											placeholder="Ex. John"
											value={values.first_name}
											onChange={(e) => setFieldValue('first_name', e.target.value)}
											{...commonInput}
										/>
									</Flex>
									<Flex direction="column" gap="8px" width="100%">
										<Text fontSize="14px" fontWeight="400" color="var(--gemboards-font-black)">{__('Last Name', 'gemboards')}</Text>
										<Input
											name="last_name"
											placeholder="Ex. Doe"
											value={values.last_name}
											onChange={(e) => setFieldValue('last_name', e.target.value)}
											{...commonInput}
										/>
									</Flex>
								</Flex>

								<Flex direction="column" gap="8px">
									<Text fontSize="14px" fontWeight="400" color="var(--gemboards-font-black)">{__('Email', 'gemboards')}</Text>
									<Input
										name="email"
										type="email"
										placeholder="johndoe@example.com"
										value={values.email}
										onChange={(e) => setFieldValue('email', e.target.value)}
										{...commonInput}
									/>
								</Flex>
							</Flex>

							{/* TODO: Time preferences - keep commented for future */}
							{/*
						<ZenTopBar
							title={__('Time preferences', 'gemboards')}
							titleSize="md"
							subtitle={__('Configure the basic settings for your projects.', 'gemboards')}
							subtitleSize="sm"
							subtitleWeight="normal"
							marginBottom="16px"
							padding="0"
							borderBottomWidth="0"
						/>

						<Flex
							width="100%"
							gap="10px"
							justifyContent="space-between"
							direction={{ base: 'column', md: 'row', ld: 'row' }}
						>
							<Box flex="1">
							<ZBLabel type="basic" label={__('Preferred timezone', 'gemboards')} />
							<Select
								options={timezone}
								placeholder={__('Select...', 'gemboards')}
							/>
							</Box>

							<Box flex="1">
							<ZBLabel type="basic" label={__('Time format', 'gemboards')} />
							<Select
								options={timeformat}
								placeholder={__('Select...', 'gemboards')}
							/>
							</Box>

							<Box flex="1">
							<ZBLabel type="basic" label={__('Date format', 'gemboards')} />
							<Select
								options={dateFormat}
								placeholder={__('Select...', 'gemboards')}
							/>
							</Box>
						</Flex>
              			*/}
						</Box>
					</Form>
				</Flex>
			)}
		</Formik>
	);
};

export default MySettings;
