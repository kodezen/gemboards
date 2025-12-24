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
            <div className="zen-gemboards-ccb-switch">
                <label className="zen-gemboards-ccb-switcher">
                    <input
                        type="checkbox"
                        className="form-control"
                        {...props}
                        checked={disabled ? false : isChecked}
                        defaultChecked={disabled ? false : value}
                        disabled={disabled}
                    />
                    <span className="zen-gemboards-ccb-slider"></span>
                </label>
                <span className="zen-gemboards-ccb-title"></span>
            </div>
        </>
    );
};

export default CustomSwitch;
