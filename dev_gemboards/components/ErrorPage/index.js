import React from 'react';
import { useNavigate } from 'react-router-dom';
import { __ } from '@wordpress/i18n';
import { IoIosArrowBack } from 'react-icons/io';
import { Image } from '@chakra-ui/react';
import { plugin_root_url } from '@GemBoardsUtils/helper';
import ZBLabel from '@GemBoardsComponents/Chakra/Labels';

const ErrorPage = () => {
    const navigate = useNavigate();

    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#F6F7F8',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        color: '#2A3BEE',
        padding: '20px',
    };

    const buttonStyle = {
        padding: '12px 24px',
        backgroundColor: '#2A3BEE',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginTop: '24px',
        transition: 'all 0.3s ease',
    };

    const buttonHover = (e, hover) => {
        e.target.style.backgroundColor = hover ? '#1f2db0' : '#2A3BEE';
    };

    return (
        <div style={containerStyle}>
            <Image src={plugin_root_url + "/assets/images/404page.svg"} marginBottom="50px" />

            <ZBLabel label={__('Oops! Page not found', 'gemboards')} type='heading' lineHeight='32px' margin='0 0 8px 0' />
            <ZBLabel label={__('Oops! The page you’re looking', 'gemboards')} type='simpleLight' fontSize='16px' lineHeight='24px' />
            <ZBLabel label={__('for doesn’t exist.', 'gemboards')} type='simpleLight' fontSize='16px' lineHeight='24px' />

            <button
                style={buttonStyle}
                onMouseEnter={(e) => buttonHover(e, true)}
                onMouseLeave={(e) => buttonHover(e, false)}
                onClick={() => navigate("/")}
            >
                <IoIosArrowBack /> {__('Back to Home', 'gemboards')}
            </button>
        </div>
    );
};

export default ErrorPage;
