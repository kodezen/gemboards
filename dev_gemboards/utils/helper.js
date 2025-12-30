import { __ } from "@wordpress/i18n";
import { showNotification } from "@GemBoardsRedux/slices/notificationSlice/notificationSlice";
import axios, { AxiosError } from "axios";
import { Navigate, useLocation } from "react-router-dom";

export const {
	path,
	gemboards_nonce,
	ajax_url,
	admin_url,
	current_user_can,
	current_user_id,
	is_admin,
	is_rtl,
	namespace,
	nonce,
	plugin_root_path,
	plugin_root_url,
	rest_url,
	route_path,
	site_url,
	app_route,
	logo_url,
	title,
	notification_position,
	gemboards_pro_nonce,
	namespace_pro,
} = window.GemBoardsGlobal;

export const is_pro = Boolean(window.GemBoardsGlobal.is_pro)

export const API = axios.create({
	baseURL: rest_url,
	headers: {
		'content-type': 'application/json',
		'X-WP-Nonce': nonce,
	},
});

export const runUploader = (config = {}) => {
	return new Promise((resolve) => {
		let frame; // eslint-disable-line
		// If the media frame already exists, reopen it.
		if (frame) {
			frame.open();
			return;
		}

		// Create a new media frame
		frame = wp.media({
			title: __('Select or Upload Media', 'gemboards'),
			button: {
				text: __('Use this media', 'gemboards'),
			},
			multiple: false, // Set to true to allow multiple files to be selected
			...config,
		});

		// When an image is selected in the media frame...
		frame.on('select', function () {
			return resolve(frame.state().get('selection').first().toJSON());
		});
		// Finally, open the modal on click
		frame.open();
	});
};


/**
 * Make AxiosError object.
 *
 * @param  message
 * @param  response
 * @param  code
 * @return {AxiosError}
 */
const makeAxiosError = (message, response, code = 'UNKNOWN') => {
	return new AxiosError(
		message,
		'ERR_' + (code ? code : 'UNKNOWN'),
		response.config,
		response.request,
		response
	);
};

/**
 * Process ajax error data and throw error.
 *
 * @param  data
 * @param  response
 *
 * @throws {Error|AxiosError}
 */
const processAjaxError = (data, response) => {
	if ('string' === typeof data) {
		throw new Error(data);
	}

	if (data && 'object' === typeof data && (data?.message)) {
		const error = new Error(data.message);
		if (data?.code) error.code = data.code;

		notification(data?.message, 'error')
		throw error;
	}

	if (
		data &&
		Array.isArray(data) &&
		data.length &&
		data[0].code &&
		data[0].message
	) {
		if (1 === data.length) {
			const error = new Error(data[0].message);
			error.code = data[0].code;

			throw error;
		}

		throw makeAxiosError(
			__(
				'Something went wrong. Please try again after sometime.',
				'gemboards'
			),
			response
		);
	}

	throw new Error(
		__(
			'Something went wrong. Please try again after sometime.',
			'gemboards'
		)
	);
};

/**
 * Send post request to WP ajax endpoint action.
 *
 * Send post request and throw if success false, enhancing error handling.
 *
 * @param {string}  action  Ajax Action name.
 * @param {Object}  payload Payload data
 * @param {boolean} [isRaw] Optional. If true will not stringify nested object. Default false (stringify nested object).
 * @return {Promise<any>}
 * @throws {Error|AxiosError}
 */
export const makeRequest = async (action, payload = {}, isRaw = false) => {
	// if(current_user_id === "0" || !current_user_id) return;
	let form_data = new FormData(); // eslint-disable-line
	form_data.append('action', `gemboards/${action}`);
	if (!payload.security) {
		form_data.append('security', gemboards_nonce);
	}
	Object.entries(payload).forEach(([key, value]) => {
		if (!isRaw && typeof value === 'object' && value !== null) {
			form_data.append(key, JSON.stringify(value));
		} else {
			form_data.append(key, value);
		}
	});

	const response = await axios.post(ajax_url, form_data);

	const {
		data: { success, data },
	} = response;

	if (!success) {
		processAjaxError(data, response);
	}

	return data;
};
export const makeRequestPro = async (action, payload = {}, isRaw = false) => {
	// if(current_user_id === "0" || !current_user_id) return;
	let form_data = new FormData(); // eslint-disable-line
	form_data.append('action', `gemboards_pro/${action}`);
	if (!payload.security) {
		form_data.append('security', gemboards_pro_nonce);
	}
	Object.entries(payload).forEach(([key, value]) => {
		if (!isRaw && typeof value === 'object' && value !== null) {
			form_data.append(key, JSON.stringify(value));
		} else {
			form_data.append(key, value);
		}
	});

	const response = await axios.post(ajax_url, form_data);

	const {
		data: { success, data },
	} = response;

	if (!success) {
		processAjaxError(data, response);
	}

	return data;
};

export const useQuery = () => {
	return new URLSearchParams(useLocation().search);
};

export const generateSlug = (value) => {
	return value
		.toLowerCase()
		.replace(/\s+/g, '-')
		.replace(/[^a-z0-9-]/g, '');
};

export const sliceString = (text, length = 20, more = '...') => {
	if (!text || text.length < length) {
		return text;
	}

	return text.slice(0, length).replace(/(^[\s]+|[\s]+$)/g, '') + more;
};

export const formatCardDate = (start, end, time) => {
	const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
		"Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	try {
		const startDate = new Date(start);
		const endDate = new Date(end);

		const startDay = startDate.getDate();
		const endDay = endDate.getDate();
		const endMonth = months[endDate.getMonth()];

		let timeStr = "";
		if (time) {
			const [hourStr, minuteStr] = time.split(":");
			let hour = parseInt(hourStr, 10);
			const minute = minuteStr;
			const ampm = hour >= 12 ? "pm" : "am";
			hour = hour % 12 || 12;
			timeStr = ` @ ${hour}:${minute}${ampm}`;
		}

		return `${startDay} - ${endDay} ${endMonth}${timeStr}`;
	} catch {
		return "";
	}
};

export const formatDateTimeRange = (params) => {
	if (!params) return;
	const { startDate, endDate, time } = params;
	const formatDate = (dateStr) => {
		const [year, month, day] = dateStr.split("-").map(Number);
		const date = new Date(year, month - 1, day);
		const options = { month: "short", day: "numeric", year: "numeric" };
		return date.toLocaleDateString("en-US", options);
	};

	const formatTime = (timeStr) => {
		const [hour, minute] = timeStr.split(":").map(Number);
		const date = new Date();
		date.setHours(hour, minute);
		return date.toLocaleTimeString("en-US", {
			hour: "numeric",
			minute: "2-digit",
			hour12: true,
		});
	};

	const formattedStart = formatDate(startDate);
	const formattedEnd = formatDate(endDate);
	const formattedTime = formatTime(time);

	return `${formattedStart} - ${formattedEnd}, ${formattedTime}`;
}

export const getInitialCardData = (data) => {
	return {
		id: data.id,
		title: data.title,
		date_time: {
			startDate: "",
			endDate: "",
			time: "",
		},
		assignee: [],
		checklist: [],
		comments: [],
		activity: [],
		priority: [],
		labels: [],
		attachments: [],
		sort_order: data.sort_order,
	};
};

export const getColumnData = (data) => {
	return {
		id: data.id,
		title: data.column_title,
		slug: data.column_slug,
		color: data.column_color,
		sort_order: data.sort_order,
	};
}

export function formatDateForTaskDetails(date) {
	if (!date) return '';
	const d = date instanceof Date ? date : new Date(date);
	if (isNaN(d)) return '';
	const year = d.getFullYear();
	const month = String(d.getMonth() + 1).padStart(2, '0');
	const day = String(d.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
}

export const capitalizeFirstLetter = (string = '') => {
	if (string.includes('-') || string.includes('_')) {
		const newString = string.replace(/[-_]/g, ' ');
		return newString.charAt(0).toUpperCase() + newString.slice(1);
	}
	return string.charAt(0).toUpperCase() + string.slice(1);
};

export function formatTimeAMPM(date) {
	if (!date) return '';

	let hours = date.getHours();
	let minutes = date.getMinutes();

	const ampm = hours >= 12 ? 'PM' : 'AM';

	hours = hours % 12;
	hours = hours === 0 ? 12 : hours; // 0 should be 12
	minutes = String(minutes).padStart(2, '0');

	return `${hours}:${minutes} ${ampm}`;
};


/**
 * Handles errors in Redux Toolkit slices by dispatching an error notification
 * and rejecting the promise with the error message.
 * 
 * @param {Object} thunkAPI - The Redux Toolkit ThunkAPI object containing dispatch and rejectWithValue
 * @param {Error|string} error - The error object or error message to handle
 * @returns {Object} The rejected promise with the error message as value
 * 
 * @example
 * try {
 *   // some async operation
 * } catch (error) {
 *   return handleSliceError(thunkAPI, error);
 * }
 */

export const handleSliceError = (thunkAPI, error) => {
	if (error?.status === 401 || error?.status === 403) {
		thunkAPI.dispatch(
			showNotification({
				message: 'Please login to access to See content',
				isShow: true,
				type: "info",
			})
		);
	} else {
		thunkAPI.dispatch(
			showNotification({
				message: error?.response?.data?.message || error?.message,
				isShow: true,
				type: "error",
			})
		);
	}
	return thunkAPI.rejectWithValue(error?.message);
};

/**
 * Handles successful operations in Redux Toolkit slices by dispatching a success notification.
 * 
 * @param {Object} thunkAPI - The Redux Toolkit ThunkAPI object containing dispatch
 * @param {string} message - The success message to display
 * @returns {void}
 * 
 * @example
 * try {
 *   // some async operation
 *   handleSliceSuccess(thunkAPI, "Operation completed successfully");
 * } catch (error) {
 *   // handle error
 * }
 */
export const handleSliceSuccess = (thunkAPI, message) => {
	thunkAPI.dispatch(
		showNotification({
			message: __(message, 'gemboards'),
			isShow: true,
			type: "success",
		})
	);
};

export const copyToClipboard = (text) => {
	const textArea = document.createElement("textarea");
	textArea.value = text;
	document.body.appendChild(textArea);
	textArea.select();
	document.execCommand('copy');
	document.body.removeChild(textArea);
};

export const initialColumnData = () => {
	return [
		{
			id: `temp-${Date.now()}`,
			column_title: __('To Do', 'gemboards'),
			column_slug: 'to-do',
			column_color: '#141A24',
			sort_order: 1,
		},
		{
			id: `temp-${Date.now()}`,
			column_title: __('In Progress', 'gemboards'),
			column_slug: 'in-progress',
			column_color: '#EA580C',
			sort_order: 2,
		},
		{
			id: `temp-${Date.now()}`,
			column_title: __('Done', 'gemboards'),
			column_slug: 'done',
			column_color: '#22A06B',
			sort_order: 3,
		},
	]
}

export const PrivateRoutes = ({ children }) => {
	const location = useLocation();
	if (current_user_id && current_user_id !== "0") {
		return children;
	}
	return <Navigate to='/login' state={{ from: location }} replace></Navigate>;
};

/**
 * Shows Notification toast.
 *
 * @param {string|[{code:string,message:string}]|{code:string,message:string}} message Message to show.
 * @param {'error'|'info'|'warning'|'success'}                                 [type]  [Optional] Notification type. Default type is `info`
 *
 * @return void
 */
export const notification = (message, type = 'info') => {
	let timer = null;
	let closeIn = 5000;

	if (!message) {
		return;
	}

	type = ['success', 'warning', 'error', 'info'].includes(type)
		? type
		: 'info';

	const closeHandler = (e) => {
		e && e.preventDefault();
		notificationDiv.remove();
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
	};

	const checkInterval = () => {
		closeIn -= 1000;
		if (closeIn <= 0) {
			closeHandler();
		}
	};

	const notificationDiv = document.createElement('div');

	notificationDiv.className = `gemboards-notification gemboards-notification--dashboard gemboards-notification--${type}`;
	notificationDiv.style.boxShadow = '3px 3px 8px -2px rgba(29, 35, 39,0.63)';
	notificationDiv.setAttribute('aria-live', 'polite');
	notificationDiv.onmouseenter = () => clearInterval(timer);
	notificationDiv.onmouseleave = () =>
		(timer = setInterval(checkInterval, 1000));

	const messageParagraph = document.createElement('div');
	messageParagraph.className = 'gemboards-notification__message';
	messageParagraph.style.gap = '10px';

	if (Array.isArray(message) && message[0]?.code && message[0]?.message) {
		if (message.length === 1) {
			message = message[0].message;
		} else {
			const errors = [...message];
			message = '<ul class="gemboards-m-0" style="padding-left:1rem;">';
			for (const err of errors) {
				message += `<li><label class="error-msg" for="${err.code}">${err.message}</label></li>`;
			}

			message += '</ul>';
		}
	} else if (message?.error?.message) {
		message = message?.error.message;
	}

	// const icon = `<span class="gemboards-icon gemboards-icon--${getIconClass(
	// 	type
	// )}" style="margin-top:5px;font-size:20px"></span>`;

	// if (
	// 	message.includes('<') &&
	// 	(message.includes('</') || message.includes('/>'))
	// ) {
	// 	message = icon + message;
	// } else {
	// 	message = icon + '<p class="gemboards-m-0">' + message + '</p>';
	// }

	messageParagraph.innerHTML = message;

	notificationDiv.appendChild(messageParagraph);

	const closeButton = document.createElement('button');
	closeButton.className = 'gemboards-btn gemboards-btn--bg-transparent';
	closeButton.style.background = 'transparent';
	closeButton.style.position = 'absolute';
	closeButton.style.top = '8px';
	closeButton.style.right = '8px';
	closeButton.style.padding = 0;
	closeButton.setAttribute('data-suffix', 'close-notification');
	closeButton.setAttribute('aria-label', __('Close', 'gemboards'));
	closeButton.innerHTML = `<span class="gemboards-icon gemboards-icon--close" style="display:flex;" aria-hidden="true"></span>`;
	closeButton.onclick = closeHandler;

	notificationDiv.appendChild(closeButton);

	timer = setInterval(checkInterval, 1000);

	document.body.appendChild(notificationDiv);

	try {
		const links = document.querySelectorAll(
			'.gemboards-notification__message a'
		);
		for (const idx in links) {
			if (links[idx].href && '#' !== links[idx].href) {
				links[idx].target = '_blank';
			}
		}
	} catch (er) { }
};

export const baseURL = (path) => {
	const siteUrl = window?.GemBoardsGlobal?.site_url || '';
	const boardPath = window?.GemBoardsGlobal?.path || '';

	const cleanSiteUrl = siteUrl.replace(/\/$/, '');

	let cleanBoardPath = boardPath.trim();

	if (cleanBoardPath === '/') {
		cleanBoardPath = '';
	} else if (cleanBoardPath) {
		cleanBoardPath = '/' + cleanBoardPath.replace(/^\/+|\/+$/g, '');
	}

	return `${cleanSiteUrl}${cleanBoardPath}${path}`;
};

export const kodeZenCustomColors = [
	'#F43F5E', '#0EA5E9', '#10B981', '#8B5CF6', '#F59E0B', '#64748B',
	'#1E293B', '#A855F7', '#14B8A6', '#F87171', '#C084FC', '#60A5FA',
	'#4ADE80', '#FACC15', '#FB923C', '#94A3B8', '#18181B', '#F5F5F5',
];

export const areColumnsEqual = (a, b) => {
	return JSON.stringify(a) === JSON.stringify(b);
};

export function getCurrentDateTime(date) {
    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // convert 0 → 12, 13 → 1, etc.

    return `${year}-${month}-${day} ${hours}:${minutes} ${ampm}`;
}

export const notificationPositions = [
	{
		label: __("Top Left", "gemboards"),
		value: "top-left",
	},
	{
		label: __("Top Center", "gemboards"),
		value: "top-center",
	},
	{
		label: __("Top Right", "gemboards"),
		value: "top-right",
	},
	{
		label: __("Bottom Left", "gemboards"),
		value: "bottom-left",
	},
	{
		label: __("Bottom Center", "gemboards"),
		value: "bottom-center",
	},
	{
		label: __("Bottom Right", "gemboards"),
		value: "bottom-right",
	},
];
