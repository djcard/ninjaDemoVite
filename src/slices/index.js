import { combineSlices } from '@reduxjs/toolkit'
import {foundationSlice} from './foundationSlice';
import {financeSlice} from '@djcard/kim_finance/slices/financeSlice';
import {permissionsSlice} from '@djcard/kim_permissions/slices/permissionsSlice';

export const rootReducer = combineSlices(foundationSlice,financeSlice,permissionsSlice);