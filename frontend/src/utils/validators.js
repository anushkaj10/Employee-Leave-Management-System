import * as yup from 'yup';

// Login form validation
export const loginSchema = yup.object({

    email: yup
        .string()
        .trim()
        .required('Email is required')
        .email('Enter a valid email'),

    password: yup
        .string()
        .required('Password is required')
        .matches(/\S/, 'Password is required')
});

// Registration form validation
export const signupSchema = yup.object({

    name: yup
        .string()
        .trim()
        .required('Name is required'),

    email: yup
        .string()
        .trim()
        .required('Email is required')
        .email('Enter a valid email'),

    password: yup
        .string()
        .required('Password is required')
        .matches(/\S/, 'Password is required')
        .min(8, 'Password must contain at least 8 characters'),

    confirmPassword: yup
        .string()
        .required('Confirm password is required')
        .oneOf(
            [yup.ref('password')],
            'Passwords do not match'
        )
});

// Return today's local date in YYYY-MM-DD format for date input comparison
export const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

// Apply / Edit leave validation matching LeaveApplyRequest.java and LeaveService.java
export const leaveSchema = yup.object({

    leaveType: yup
        .string()
        .required('Leave type is required')
        .oneOf(['SICK', 'CASUAL', 'ANNUAL'], 'Please select a valid leave type'),

    startDate: yup
        .string()
        .required('Start date is required')
        .test(
            'not-in-past',
            'Start date cannot be in the past',
            (value) => !value || value >= getTodayDateString()
        ),

    endDate: yup
        .string()
        .required('End date is required')
        .test(
            'not-in-past',
            'End date cannot be in the past',
            (value) => !value || value >= getTodayDateString()
        )
        .test(
            'end-after-start',
            'End date cannot be before start date',
            function (value) {
                const { startDate } = this.parent;
                return !value || !startDate || value >= startDate;
            }
        ),

    reason: yup
        .string()
        .trim()
        .required('Reason is required')
        .max(500, 'Reason cannot exceed 500 characters')
});