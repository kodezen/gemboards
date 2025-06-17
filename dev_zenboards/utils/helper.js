import axios, { AxiosError } from "axios";

export const {
academy_nonce, // @Replace with your actual nonce variable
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
} = ZenBoardsGlobal;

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

	if (data && 'object' === typeof data && data?.message) {
		const error = new Error(data.message);
		if (data?.code) error.code = data.code;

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
				'zenboards'
			),
			response
		);
	}

	throw new Error(
		__(
			'Something went wrong. Please try again after sometime.',
			'zenboards'
		)
	);
};

/**
 * Send post request to WP ajax endpoint action.
 *
 * @param  action
 * @param  payload
 * @param  isRaw
 * @return {Promise<axios.AxiosResponse<any>|void>}
 *
 * @deprecated use makeRequest2
 * @see makeRequest2
 */
export const makeRequest = async (
	action,
	payload = {},
	isRaw = false,
	suffix = ''
) => {
	let form_data = new FormData(); // eslint-disable-line
	form_data.append('action', `zenboards${suffix}/${action}`);
	if (!payload.security) {
		form_data.append('security', academy_nonce); // @Replace with your actual nonce variable
	}
	Object.entries(payload).forEach(([key, value]) => {
		if (!isRaw && typeof value === 'object' && value !== null) {
			form_data.append(key, JSON.stringify(value));
		} else {
			form_data.append(key, value);
		}
	});
	return await axios.post(ajax_url, form_data).then(
		(response) => {
			return response;
		},
		(error) => {
      console.error('Error in makeRequest:', error);
			// fireNotify( error?.message, 'error' );
		}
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
export const makeRequest2 = async (action, payload = {}, isRaw = false) => {
	let form_data = new FormData(); // eslint-disable-line
	form_data.append('action', `zenboards/${action}`);
	if (!payload.security) {
		form_data.append('security', academy_nonce); // @Replace with your actual nonce variable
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
  