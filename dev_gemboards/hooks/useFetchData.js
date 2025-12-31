import { current_user_id } from '@GemBoardsUtils/helper';
import { useEffect, useState, useRef } from 'react';

export function useFetchData({ handler, timer = 60000, immediate = true, }) {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(immediate);
    const [error, setError] = useState(null);
    const intervalRef = useRef(null);

    useEffect(() => {
        if(current_user_id === "0" || !current_user_id) return;
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await handler();
                setResponse(result);
                setError(null);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        if (immediate) {
            fetchData();
        }
        
        intervalRef.current = setInterval(fetchData, timer);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [timer, immediate,]);

    return { response, loading, error };
}