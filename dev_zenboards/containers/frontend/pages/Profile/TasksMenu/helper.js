import UpcomingTab from './UpcomingTab';
import OverDueTab from './OverDueTab';
import CompletedTab from './CompletedTab';
import OthersTab from './OthersTab';

export const tabs = [
  {
    label: 'Upcoming',
    value: 'upcoming',
    content: <UpcomingTab/>
  },
  {
    label: 'Over Due',
    value: 'over_due',
    content: <OverDueTab/>
  },
  {
    label: 'Completed',
    value: 'completed',
    content: <CompletedTab/>
  },
  {
    label: 'Others',
    value: 'others',
    content: <OthersTab/>
  }
]