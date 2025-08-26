// Helper function for validation
function validateTaskInput(body, isUpdate = false) {
    const priorities = ['low', 'medium', 'high'];
    let errors = [];

    // For POST (creation), all fields except description are required
    if (!isUpdate) {
        if (!body.title || typeof body.title !== 'string' || body.title.trim() === '') {
            errors.push('Title is required and must be a non-empty string.');
        }
        if (!body.priority || !priorities.includes(body.priority)) {
            errors.push('Priority is required and must be one of: low, medium, high.');
        }
    } else {
        // For PUT (update), only validate fields if they are provided
        if (body.title !== undefined && (typeof body.title !== 'string' || body.title.trim() === '')) {
            errors.push('Title must be a non-empty string.');
        }
        if (body.priority !== undefined && !priorities.includes(body.priority)) {
            errors.push('Priority must be one of: low, medium, high.');
        }
        if (body.completed !== undefined && typeof body.completed !== 'boolean') {
            errors.push('Completed must be a boolean.');
        }
    }

    return errors;
}

export default validateTaskInput;
