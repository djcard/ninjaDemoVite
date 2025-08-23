import React, {useEffect} from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import {connect, useDispatch, useSelector} from "react-redux";
import { loadNewMod } from '../../utilities/utilityFunctions';
import { store } from "../../store";
import { updateAppSettings } from '../../slices/foundationSlice';

const GenericModalDefault  = (props) => {
    let appSettings = useSelector((state)=>state.appSettings);
    let currentModName =appSettings.modalModuleName;
    const dispatch = useDispatch();
    useEffect(()=>{
        if(currentModName){
            loadNewMod(currentModName,(module)=>store.components.modalModule = module.default);
        }
    },[currentModName])

    let modalTitle= appSettings?.modalTitle ? appSettings.modalTitle : null;
    let modMod=store.components.modalModule ? <store.components.modalModule /> : null;
    let footerText = appSettings.modalFooterText ? appSettings.modalFooterText : null;
       let dismisser={};
        dismisser[props.triggerName]=false;
        return(
            <Modal fullscreen={true} show={appSettings[props.triggerName]} onHide={() => dispatch(updateAppSettings(dismisser))} size='xl'>
                <Modal.Header closeButton>
                    <Modal.Title>{modalTitle}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {modMod}
                </Modal.Body>
                <Modal.Footer>
                    <div>{footerText}</div>
                    <Button variant="secondary" onClick={() =>{dispatch(updateAppSettings(dismisser))}}>
                        Close
                    </Button>

                </Modal.Footer>
            </Modal>
        )
};

export default GenericModalDefault;
