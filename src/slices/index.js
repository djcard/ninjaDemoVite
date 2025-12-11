import { combineSlices } from '@reduxjs/toolkit'
import {foundationSlice} from './foundationSlice';
import {ninjaSlice} from './ninjaSlice';
//import {permissionsSlice} from '@djcard/kim_permissions/slices/permissionsSlice'; //Demo Purposes

// import and add other slices from your appp here and add them to the list
export const rootReducer = combineSlices(foundationSlice, ninjaSlice/*, permissionsSlice*/); //Demo Purposes