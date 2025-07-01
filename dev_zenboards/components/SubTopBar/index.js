import React from 'react';
import './styles.scss';

const SubTopBar = ({ heading, children}) => {
   return (
		<React.Fragment>
			<div className="zenboards-sub-top-header">
				<div className="zenboards-sub-top-header__title">
					{ heading }
				</div>
				<div className="zenboards-sub-top-header__content">
					{ children }
				</div>
			</div>
		</React.Fragment>
	);
};

export default SubTopBar;