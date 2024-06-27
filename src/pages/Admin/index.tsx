import AdminExcelReport from '@/components/adminItems/ExcelReport';
import { Accordion, AccordionDetails, AccordionSummary } from '@/components/base/Accordion';
import { ADMIN_ITEMS } from '@/constants/AdminItems';
import { useAuth } from '@/context/AuthContext';
import { SyntheticEvent, useState } from 'react';
import UnauthorizedAccessPage from '../UnauthorizedAccessPage';
import AdminEmissionsQc from '@/components/adminItems/EmissionsQc';

export default function Admin() {
    const { user } = useAuth();
    const isAdmin = user?.specialRoles?.includes('admin');
    const [expanded, setExpanded] = useState<string>('');
    const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : '');
    };
    const handleComponentSelection = (componentName: string, props?: any) => {
        switch (componentName) {
            case 'ExcelReport':
                return <AdminExcelReport queryEnabled={expanded === componentName} {...props} />;
            case 'EmissionsQc':
                return <AdminEmissionsQc />;
            default:
                return null;
        }
    };
    if (!isAdmin) return <UnauthorizedAccessPage />;
    return (
        <>
            <h4>Welcome to Admin page</h4>
            {ADMIN_ITEMS.map((item, index) => (
                <Accordion
                    key={index}
                    expanded={expanded === item.component}
                    onChange={handleChange(item.component)}
                >
                    <AccordionSummary
                        aria-controls={`${item.component}-content`}
                        id={`${item.component}-header`}
                    >
                        <i>{index + 1}.&nbsp;</i>
                        {item.title}
                    </AccordionSummary>
                    <AccordionDetails>{handleComponentSelection(item.component)}</AccordionDetails>
                </Accordion>
            ))}
        </>
    );
}
