import { __ } from '@wordpress/i18n';
import { FiGift } from 'react-icons/fi';
import { LuBug, LuCircleDot } from 'react-icons/lu';
import { RiRefund2Fill } from 'react-icons/ri';
import { FaFacebook, FaSquareThreads } from 'react-icons/fa6';
import { FaGithubSquare, FaInstagramSquare, FaLinkedin, FaRegFlag, FaRegQuestionCircle } from 'react-icons/fa';

export const timezone = [
    {
        label: __('UTC', 'gemboards'),
        value: "utc"
    },
       {
        label: __('UTC+00:00 — London', 'gemboards'),
        value: "Europe/London"
    },
       {
        label: __('UTC−05:00 — New York (EST)', 'gemboards'),
        value: "America/New_York"
    },
]

export const timeformat = [
    {
        label: __('12 hours', 'gemboards'),
        value: "12hours"
    },
    {
        label: __('24 hours', 'gemboards'),
        value: "24 hours"
    },
]

export const dateFormat = [
    {
        label: __('dd/mm/yyyy', 'gemboards'),
        value: "dd/mm/yyyy"
    },
    {
        label: __('mm/dd/yyyy', 'gemboards'),
        value: "mm/dd/yyyy"
    },
    {
        label: __('yyyy/mm/dd', 'gemboards'),
        value: "yyyy/mm/dd"
    },
]