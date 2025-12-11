export const getNestedValue = (obj: any, path: any): any => {
    const parts = path.replace(/\[(\d+)]/g, '.$1').split('.');
    return parts.reduce((acc, key) => {
        // console.log('Accessing key:', key, 'Current acc:', acc);
        return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj)
}