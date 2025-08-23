import { combineSlices } from '@reduxjs/toolkit'
import {foundationSlice} from './foundationSlice';

export const rootReducer = combineSlices(foundationSlice)