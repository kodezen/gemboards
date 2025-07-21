import { __ } from '@wordpress/i18n';
import { FiFileText } from "react-icons/fi";
import { LuFileChartLine, LuSettings2 } from "react-icons/lu";

export const sidebarMenus = [
    {
        label: __( "Tasks", 'zenboards' ),
        value: "tasks",
        icon: FiFileText,
    },
    // {
    //     label: __( "Activities", 'zenboards' ),
    //     value: "activities",
    //     icon: LuFileChartLine,
    // },
    // {
    //     label: __( "Preferences", 'zenboards' ),
    //     value: "preferences",
    //     icon: LuSettings2,
    // },
]
