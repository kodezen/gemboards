import { __ } from '@wordpress/i18n';
import { FiFileText } from "react-icons/fi";
import { LuFileChartLine, LuSettings2 } from "react-icons/lu";

export const sidebarMenus = [
    {
        label: __( "Tasks", 'gemboards' ),
        value: "tasks",
        icon: FiFileText,
    },
    // {
    //     label: __( "Activities", 'gemboards' ),
    //     value: "activities",
    //     icon: LuFileChartLine,
    // },
    // {
    //     label: __( "Preferences", 'gemboards' ),
    //     value: "preferences",
    //     icon: LuSettings2,
    // },
]
