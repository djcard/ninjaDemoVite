import Modal from "react-bootstrap/Modal";
import {useDispatch, useSelector} from "react-redux";
import { updateAppSettings } from '../../slices/foundationSlice';
import store from '../../store';

const GenericModalDefault  = (props) => {

    let appSettings = useSelector((state)=>state.appSettings);
    let currentModName =appSettings.modalModuleName;
    
    let MainMod = Object.hasOwn(store.components,currentModName) 
        ? store.components[currentModName] 
        : Object.hasOwn(window,"siteModel") && Object.hasOwn(window.siteModel,currentModName)
            ? window.siteModel[currentModName]
            : null;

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
                    {MainMod ?  <MainMod /> : <div>No module loaded</div>}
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
