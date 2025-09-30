import { __ } from '@wordpress/i18n';
import { FiGift } from 'react-icons/fi';
import { LuBug, LuCircleDot } from 'react-icons/lu';
import { RiRefund2Fill } from 'react-icons/ri';
import { FaFacebook, FaSquareThreads } from 'react-icons/fa6';
import { FaGithubSquare, FaInstagramSquare, FaLinkedin, FaRegFlag, FaRegQuestionCircle } from 'react-icons/fa';

export const timezone = [
    {
        label: __('UTC', 'zenboards'),
        value: "utc"
    },
       {
        label: __('UTC+00:00 — London', 'zenboards'),
        value: "Europe/London"
    },
       {
        label: __('UTC−05:00 — New York (EST)', 'zenboards'),
        value: "America/New_York"
    },
]

export const timeformat = [
    {
        label: __('12 hours', 'zenboards'),
        value: "12hours"
    },
    {
        label: __('24 hours', 'zenboards'),
        value: "24 hours"
    },
]

export const dateFormat = [
    {
        label: __('dd/mm/yyyy', 'zenboards'),
        value: "dd/mm/yyyy"
    },
    {
        label: __('mm/dd/yyyy', 'zenboards'),
        value: "mm/dd/yyyy"
    },
    {
        label: __('yyyy/mm/dd', 'zenboards'),
        value: "yyyy/mm/dd"
    },
]

// export const items = [
//     { label: __("Optional", 'zenboards'), value: "optional" },
//     { label: __("Required", 'zenboards'), value: "required" },
//     { label: __("Disabled", 'zenboards'), value: "disabled" },
// ];
