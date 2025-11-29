import React from 'react';

const Header = ({title,subTitle}) => {
    return (
        <div className='text-center'>
            <h1 className="text-2xl md:text-4xl font-bold mb-5 uppercase">{title}</h1>
            <h6>{subTitle}</h6>
        </div>
    );
};

export default Header;