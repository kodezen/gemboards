import React, { useEffect } from 'react';
import {
    Box,
    Button,
    Checkbox,
    Flex,
    Field,
    Icon,
    Input,
} from '@chakra-ui/react';
import { FiUser } from "react-icons/fi";
import { Formik } from "formik";
import { __, sprintf } from '@wordpress/i18n';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { clearBtn } from '../../../../../assets/scss/chakra';
import ZBLabel from '@GemBoardsComponents/Chakra/Labels';
import { site_url } from '@GemBoardsUtils/helper';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import ZenLoader from '@GemBoardsComponents/ZenLoader';
import { signIn, signUp } from '@GemBoardsRedux/slices/authSlice/authSlice';

const Login = ({ isNew = false}) => {
    const [showRegister, setShowRegister] = useState(isNew);
    const [checkAuth, setCheckAuth] = useState(false);
    const label = showRegister ? "Sign Up" : "Login";
    const dispatch = useDispatch();

    // useEffect(() => {
    //     if (!current_user_id) {
    //         setCheckAuth(false);
    //     } 
    // }, [])

    const onSubmit = async (values, action) => {
        try {
            action.setSubmitting(true);

            const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (showRegister) {
                const { first_name, last_name, email, password } = values;

                if (!first_name || !last_name || !email || !password) {
                    dispatch(showNotification({
                        message: __('Please fill in all required fields.', 'gemboards'),
                        isShow: true,
                        type: 'error',
                    }));
                    action.setSubmitting(false);
                    return;
                }

                if (!isValidEmail(email)) {
                    dispatch(showNotification({
                        message: __('Please enter a valid email address.', 'gemboards'),
                        isShow: true,
                        type: 'error',
                    }));
                    action.setSubmitting(false);
                    return;
                }

                if (password.length < 6) {
                    dispatch(showNotification({
                        message: __('Password must be at least 6 characters.', 'gemboards'),
                        isShow: true,
                        type: 'error',
                    }));
                    action.setSubmitting(false);
                    return;
                }
            } else {
                const { email, password } = values;

                if (!email || !password) {
                    dispatch(showNotification({
                        message: __('Please enter username/email and password.', 'gemboards'),
                        isShow: true,
                        type: 'error',
                    }));
                    action.setSubmitting(false);
                    return;
                }

                if (email.includes('@') && !isValidEmail(email)) {
                    dispatch(showNotification({
                        message: __('Invalid email format.', 'gemboards'),
                        isShow: true,
                        type: 'error',
                    }));
                    action.setSubmitting(false);
                    return;
                }
            }

            if(showRegister) {
                dispatch(signUp(values)).then(() => {
                    if(showRegister) {
                        setShowRegister(false);
                        action.setValues({
                            email: values.email,
                            password: values.password
                        })
                    }
                })
            } else {
                dispatch(signIn(values)).then(({payload}) => {
                    if(payload) {
                        return window.location.href = site_url + "/workspace";
                    }
                })
            }
        } catch (error) {
            console.error({ error });
            dispatch(showNotification({
                message: error?.response?.data?.message || error?.message,
                isShow: true,
                type: 'error',
            }));
        } finally {
            action.setSubmitting(false);
        }
    };



    if (checkAuth) return <Box width={{ base: "100%", md: "100%", lg: "600px" }}>
        <ZenLoader maxW={{ base: "100%", md: "100%", lg: "600px" }} margin="20px auto" />
        </Box>;

    const LoginRegisterSwitching = (
        <Button variant="transparent" border='none' width="100%" 
            onClick={() => {
                setShowRegister(showRegister ? false : true)
            }}
        >
            {showRegister ? (
                <Flex justify="space-between" align="center" gap={2}>
                    <ZBLabel
                        label={__('Already have an account?', 'gemboards')}
                        type='simple'
                    />
                    <Button 
                    {...clearBtn}
                    >
                        {__('Login', 'gemboards')}
                    </Button>
                </Flex>
            ) : (
                <Flex justify="space-between" align="center" gap={2} >
                    <ZBLabel
                        label={__(`Don't have an account?`, 'gemboards')}
                        type='simple'
                    />
                    <Button 
                    {...clearBtn}
                    >
                        {__('Signup', 'gemboards')}
                    </Button>
                </Flex>
            )}
        </Button>
    )
    return (
        <Formik
            enableReinitialize={true}
            initialValues={{
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            remember_me: true,
        }}
            onSubmit={onSubmit}
        >
            {({ values, setFieldValue, dirty, isSubmitting, handleSubmit }) => {
                return (
                    <Flex justifyContent="center" alignItems="center" height="90vh">
                        <Box
                            width="380px"
                            bg="white"
                            p={8}
                            borderRadius="8px"
                            boxShadow="var(--gemboards-shadow)"
                            mx="auto"
                            height='fit-content'
                        >
                            <Flex direction="column" align="center" mb={6}>
                                <Icon as={FiUser} boxSize={14} borderWidth="1px" borderRadius="50%" padding="14px" mb={2} />

                                <ZBLabel
                                    label={sprintf(__('%s to account', 'gemboards'), label)}
                                    type='heading'
                                    lineHeight="32px"
                                />

                                <ZBLabel
                                    label={sprintf(__('Enter details to %s', 'gemboards'), label)}
                                    type='simple'
                                    fontSize='16px'
                                    lineHeight="24px"
                                />
                            </Flex>

                            <Flex flexDirection="column" gap={3}>
                                {showRegister && (
                                    <>
                                        <Flex justify="space-between" align="center" gap={4}>
                                            <Field.Root required>
                                                <Field.Label >
                                                    {__('First Name', 'gemboards')} <Field.RequiredIndicator />
                                                </Field.Label>
                                                <Input fontSize="12px"  type='text' placeholder={__('Enter First Name', 'gemboards')} variant="outline" value={values?.first_name ?? ""} onChange={(e) => setFieldValue('first_name', e.target.value)} />
                                            </Field.Root>
                                            <Field.Root required>
                                                <Field.Label >
                                                    {__('Last Name', 'gemboards')} <Field.RequiredIndicator />
                                                </Field.Label>
                                                <Input fontSize="12px"  type='text' placeholder={__('Enter Last Name', 'gemboards')} variant="outline" value={values?.last_name ?? ""} onChange={(e) => setFieldValue('last_name', e.target.value)} />
                                            </Field.Root>
                                        </Flex>
                                    </>
                                )}

                                <Field.Root required>
                                    <Field.Label>
                                        {__('Email', 'gemboards')} <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input type='text' fontSize="12px"   placeholder={showRegister ? __('Enter Email', 'gemboards') : __('Enter Username or Email', 'gemboards')} variant="outline" value={values.email} onChange={(e) => setFieldValue('email' , e.target.value)} />
                                </Field.Root>

                                <Field.Root required>
                                    <Field.Label>
                                        {__('Password', 'gemboards')} <Field.RequiredIndicator />
                                    </Field.Label>
                                    <Input 
                                        type='password' 
                                        fontSize="12px"  
                                        placeholder={__('Enter password', 'gemboards')} 
                                        variant="outline" 
                                        value={values.password} 
                                        onChange={(e) => setFieldValue('password', e.target.value)} 
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSubmit();
                                            }
                                        }}
                                    />
                                </Field.Root>
                            </Flex>

                            {!showRegister && (
                                <Flex justify="space-between" align="center" m="1.5rem 0">
                                    <Checkbox.Root size="sm" checked={values.remember_me} onChange={(e) => setFieldValue('remember_me', e.target.checked)}>
                                        <Checkbox.HiddenInput />
                                        <Checkbox.Control />
                                        <Checkbox.Label>{__('Keep me logged in', 'gemboards')}</Checkbox.Label>
                                    </Checkbox.Root>

                                    {/* <Link color="blue.500" fontSize="sm">
                                        {__('Forgot Password?', 'gemboards')}
                                    </Link> */}
                                </Flex>
                            )}

                            <Box position="fixed" top="5px" right="6px" zIndex={'999'}>
                                {LoginRegisterSwitching}
                            </Box>

                            <Button bg="blue" width="100%" mt={`${showRegister ? "1.5rem" : "0"}`} onClick={handleSubmit} loading={isSubmitting} disabled={!dirty}>
                                {showRegister ? __('Sign Up', 'gemboards') : __('Login', 'gemboards')}
                            </Button>

                            
                            {LoginRegisterSwitching}

                            {/* <Text fontSize="sm" color="gray.500" textAlign="center" m="1.5rem 0">
                                {__('OR', 'gemboards')}
                            </Text>

                            <Flex direction="column" gap="1rem">
                                <Button variant="outline" width="100%">
                                    <FcGoogle />
                                    {sprintf(__('%s with Google', 'gemboards'), label)}
                                </Button>

                                <Button variant="outline" width="100%">
                                    <FaFacebook />
                                    {sprintf(__('%s with Facebook', 'gemboards'), label)}
                                </Button>
                            </Flex> */}
                        </Box>
                    </Flex>
                )
            }}
        </Formik>
    );
};

export default Login;
