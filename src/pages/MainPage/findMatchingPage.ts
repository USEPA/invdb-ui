import { PAGE_DETAILS } from '@/constants/PageDetails';

const findMatchingPage = (location) => {
    //return
    let matchingPage = PAGE_DETAILS.find((p) => p.path === location.pathname);
    if (matchingPage) return matchingPage;

    // If no exact match, look for partial matches
    // Split the path by '/'
    const pathSegments = location.pathname.split('/').filter((segment) => segment);

    // Check progressively shorter segments of the path backwards
    for (let i = pathSegments.length; i > 0; i--) {
        const partialPath = '/' + pathSegments.slice(0, i).join('/');
        matchingPage = PAGE_DETAILS.find((p) => p.path === partialPath);
        if (matchingPage) return matchingPage;
    }

    // Check for the root path '/' at the end
    return PAGE_DETAILS.find((p) => p.path === '/');
};

export default findMatchingPage;
