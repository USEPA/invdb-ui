export function sanitizeFileName(fileName: string): string {
    // Define a regex pattern for invalid characters in file names
    const invalidChars = /[\\/:*?"<>|]/g;

    // Replace invalid characters with an underscore (_)
    let sanitized = fileName.replace(invalidChars, '_');

    // Ensure the file name is not empty after sanitization
    if (sanitized.trim() === '') {
        sanitized = 'default_file_name';
    }

    // Optional: Enforce a max length for the file name (e.g., 255 characters)
    const maxLength = 255;
    if (sanitized.length > maxLength) {
        sanitized = sanitized.substring(0, maxLength);
    }

    return sanitized;
}
