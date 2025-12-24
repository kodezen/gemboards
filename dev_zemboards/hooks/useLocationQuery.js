/**
 * React Hooks.
 */
import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ZenBoardURLSearchParams from '@Utils/ZenBoardURLSearchParams';

/**
 * Location Search Params hook.
 * @return {ZenBoardURLSearchParams}
 */
export function useLocationQuery() {
	const { search } = useLocation();

	return useMemo(
		() => new ZenBoardURLSearchParams( search ),
		[ search ]
	);
}

