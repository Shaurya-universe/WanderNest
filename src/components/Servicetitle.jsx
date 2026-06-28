import React from 'react'

const Servicetitle = ({ title,desc}) => {
  return (
    <div>
        <h1 className="text-3xl sm:text-5xl font-medium ">{title}</h1>
        <p className="max-w-lg text-gray-500 text-center dark:text-white/75 mb-6">{desc}</p>
    </div>
  );
};

export default Servicetitle