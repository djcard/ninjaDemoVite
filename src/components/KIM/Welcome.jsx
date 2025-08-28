import React from 'react';
import { Outlet } from 'react-router';

const Welcome = ({width,height}) => {
  return (      <div className="container-fluid" style={{width:width,height:height}}>
      <Outlet />
  </div>)
};

export default Welcome;
