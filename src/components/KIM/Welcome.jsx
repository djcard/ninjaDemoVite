import React from 'react';
import { hideSpinner, openModal, showSpinner } from '../../utilities/utilityFunctions';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router';

const Welcome = ({width,height}) => {
  const dispatch = useDispatch();

  return (      <div className="container-fluid" style={{width:width,height:height}}>
    <h1 id="kimWelcome">Welcome! You've installed Kim Foundation</h1>
    <button id="openModal1" onClick={()=>openModal(dispatch,"components/supporting/ModalTest","First Title","FirstFooter")}>open Modal</button>
    <button id="showSpinner" onClick={()=>showSpinner(dispatch)}>Show Spinner</button>
    <button id="hideSpinner" onClick={()=>hideSpinner(dispatch)}>Hide Spinner</button>
    <NavLink to="/booyeah" className="btn btn-primary">Go to Booyeah</NavLink>
    <NavLink to="/login" className="btn btn-primary">Login</NavLink>
  </div>)
};

export default Welcome;
