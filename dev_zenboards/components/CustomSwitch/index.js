/* eslint jsx-a11y/label-has-associated-control: 0 */
import React from 'react';

import './switchfield.scss';

const CustomSwitch = ({
    value,
    disabled,
    ...props
}) => {
    const isChecked = typeof value === 'boolean' ? value : false;

    return (
        <>
            <div className="zen-com-ccb-switch">
                <label className="zen-com-ccb-switcher">
                    <input
                        type="checkbox"
                        className="form-control"
                        {...props}
                        checked={disabled ? false : isChecked}
                        defaultChecked={disabled ? false : value}
                        disabled={disabled}
                    />
                    <span className="zen-com-ccb-slider"></span>
                </label>
                <span className="zen-com-ccb-title"></span>
            </div>
        </>
    );
};

export default CustomSwitch;
