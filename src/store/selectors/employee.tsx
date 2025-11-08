import { RootState } from '../reducers';
export const selectEmployeeDetailsLoading = (state: RootState) => state.employeeDetails?.loading || false;
export const selectEmployeeDetailsData = (state: RootState) => state.employeeDetails?.employeeDetailsData || undefined;
export const selectEmployeeDetailsError = (state: RootState) => state.employeeDetails?.error || undefined;


export const selectPunchInData = (state: RootState) => state.punchIn?.punchInData || undefined;
export const selectPunchInError = (state: RootState) => state.punchIn?.error || undefined;
export const selectPunchInLoading = (state: RootState) => state.punchIn?.loading || false;

export const selectPunchOutData = (state: RootState) => state.punchOut?.punchOutData || undefined;
export const selectPunchOutError = (state: RootState) => state.punchOut?.error || undefined;
export const selectPunchOutLoading = (state: RootState) => state.punchOut?.loading || false;

export const selectPunchDetailsByDateData = (state: RootState) => state.punchDetailsByDate?.punchDetailsByDateData || undefined;
export const selectPunchDetailsByDateError = (state: RootState) => state.punchDetailsByDate?.error || undefined;
export const selectPunchDetailsByDateLoading = (state: RootState) => state.punchDetailsByDate?.loading || false;

export const selectEmployeeMonthlyCalendarData = (state: RootState) => state.employeeMonthlyCalendar?.monthlyCalendarData || undefined;
export const selectEmployeeMonthlyCalendarError = (state: RootState) => state.employeeMonthlyCalendar?.error || undefined;
export const selectEmployeeMonthlyCalendarLoading = (state: RootState) => state.employeeMonthlyCalendar?.loading || false;
