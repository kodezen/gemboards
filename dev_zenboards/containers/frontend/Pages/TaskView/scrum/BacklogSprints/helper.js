import { __ } from '@wordpress/i18n';
import moment from "moment";

export const weekOptions = [
    {
        label: __("1 Week", "zenboards"),
        value: '1'
    },
    {
        label: __("2 Weeks", "zenboards"),
        value: '2'
    },
    {
        label: __("3 Weeks", "zenboards"),
        value: '3'
    },
    {
        label: __("4 Weeks", "zenboards"),
        value: '4'
    },
    {
        label: __("Custom", "zenboards"),
        value: 'custom'
    },
]

export const getDateAfterWeeks = (weeks = '1', date = new Date()) => {
    return moment(date).add(parseInt(weeks), "weeks").toDate();
};

export const getLocalTime = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
};

export const mergeDateAndTime = (date = "", time = "") => {
    const d = new Date(date);
    const [hours, minutes] = time?.split(":");
    d.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    const iso = d?.toISOString();
    return iso.slice(0, 10) + " " + iso.slice(11, 16);
};

export const formatDateTime = (dateObj, timeStr) => {
    if (!dateObj) return '';
    const d = new Date(dateObj);
    if (timeStr) {
        const [hours = '00', minutes = '00'] = timeStr.split(':');
        d.setHours(parseInt(hours, 10) || 0, parseInt(minutes, 10) || 0, 0, 0);
    } else {
        d.setHours(0, 0, 0, 0);
    }
    
    return d.toISOString();
};
