/**
 * Validates email format
 */
export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validates password strength
 * Minimum 6 characters
 */
export const validatePassword = (password: string): { valid: boolean; message?: string } => {
    if (password.length < 6) {
        return {
            valid: false,
            message: 'Password must be at least 6 characters long',
        };
    }
    return { valid: true };
};

/**
 * Validates name (not empty, reasonable length)
 */
export const validateName = (name: string): { valid: boolean; message?: string } => {
    const trimmedName = name.trim();

    if (trimmedName.length === 0) {
        return {
            valid: false,
            message: 'Name is required',
        };
    }

    if (trimmedName.length < 2) {
        return {
            valid: false,
            message: 'Name must be at least 2 characters',
        };
    }

    if (trimmedName.length > 50) {
        return {
            valid: false,
            message: 'Name is too long',
        };
    }

    return { valid: true };
};

/**
 * Validates phone number
 */
export const validatePhone = (phone: string): boolean => {
    // Basic validation: allows +, digits, and reasonable length
    const phoneRegex = /^\+?[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

/**
 * Validates registration form
 */
export const validateRegistration = (
    name: string,
    email: string,
    password: string,
    phone?: string
): { valid: boolean; errors: { name?: string; email?: string; password?: string; phone?: string } } => {
    const errors: { name?: string; email?: string; password?: string; phone?: string } = {};

    const nameValidation = validateName(name);
    if (!nameValidation.valid) {
        errors.name = nameValidation.message;
    }

    if (phone) {
        if (!validatePhone(phone)) {
            errors.phone = 'Please enter a valid phone number (e.g., +1234567890)';
        }
    } else {
        // Fallback to email validation if phone not provided (legacy support)
        if (email && !validateEmail(email)) {
            errors.email = 'Please enter a valid email address';
        }
        if (password) {
            const passwordValidation = validatePassword(password);
            if (!passwordValidation.valid) {
                errors.password = passwordValidation.message;
            }
        }
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
    };
};
