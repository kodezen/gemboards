import { __ } from '@wordpress/i18n';
import UpcomingTab from './UpcomingTab';
import OverDueTab from './OverDueTab';
import CompletedTab from './CompletedTab';
import OthersTab from './OthersTab';

export const tabs = [
  {
    label: __('Upcoming', 'zenboards'),
    value: 'upcoming',
    content: <UpcomingTab/>
  },
  {
    label: __("Over Due", 'zenboards'),
    value: 'over_due',
    content: <OverDueTab/>
  },
  {
    label:__('Completed', 'zenboards'),
    value: 'completed',
    content: <CompletedTab/>
  },
  {
    label: __("Others", 'zenboards'),
    value: 'others',
    content: <OthersTab/>
  }
]