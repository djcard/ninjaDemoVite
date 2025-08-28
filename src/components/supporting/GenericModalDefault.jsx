import React, {useEffect, useState} from 'react';
import Modal from "react-bootstrap/Modal";
import {useDispatch, useSelector} from "react-redux";
import { loadNewMod } from '../../utilities/utilityFunctions';
import { updateAppSettings } from '../../slices/foundationSlice';
import store from '../../store';

const GenericModalDefault  = (props) => {

    let appSettings = useSelector((state)=>state.appSettings);
    let currentModName =appSettings.modalModuleName;
    let mainMod = Object.hasOwn(store.components,"plannedExpenseForm") ? <store.components.plannedExpenseForm /> : null;
    console.dir(currentModName);
    let SHOWME = null;
    const dispatch = useDispatch();

    let modalTitle= appSettings?.modalTitle ? appSettings.modalTitle : null;

    let footerText = appSettings.modalFooterText ? appSettings.modalFooterText : null;
       let dismisser={};
        dismisser[props.triggerName]=false;
        return(
            <Modal fullscreen={true} show={appSettings[props.triggerName]} onHide={() => dispatch(updateAppSettings(dismisser))} size='xl'>
                <Modal.Header closeButton>
                    <Modal.Title>{modalTitle}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {mainMod}
                </Modal.Body>
                <Modal.Footer>
                    <div>{footerText}</div>
                    <button className="btn btn-secondary" onClick={() =>{dispatch(updateAppSettings(dismisser))}}>
                        Close
                    </button>

                </Modal.Footer>
            </Modal>
        )
};

export default GenericModalDefault;
