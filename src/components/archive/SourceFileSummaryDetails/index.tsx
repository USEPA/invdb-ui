import { Accordion, AccordionDetails, AccordionSummary } from '@/components/base/Accordion';
import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { ISourceFileSummaryDetails } from '@/models/ISourceFileSummaryDetails';
import { sourceFileService } from '@/services/sourceFileService';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { useQuery } from '@tanstack/react-query';
import { SyntheticEvent, useEffect, useState } from 'react';
import { getTitleHeaders } from './getTitleHeader';

export default function SourceFileSummaryDetails({
    open,
    onClose
}: {
    open: boolean;
    onClose: () => void;
}) {
    const { usecase, year } = useYearUsecase();
    const [sourceFileDetails, setSourceFileDetails] = useState<ISourceFileSummaryDetails[]>([]);
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_FILE_SUMMARY_DETAILS(usecase.id, year),
        queryFn: () => sourceFileService().getSourceFileSummaryDetails(usecase.id, year)
    });
    const [expanded, setExpanded] = useState<string | boolean>(true);
    const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panel : false);
    };
    useEffect(() => {
        if (data) {
            const summaryDets: ISourceFileSummaryDetails[] = [];
            data.forEach((d) => {
                let sf = summaryDets.find((sfd) => sfd.filetype === d.filetype);
                if (!sf) {
                    const { title, headers } = getTitleHeaders(d.filetype);
                    sf = {
                        filetype: d.filetype,
                        details: [],
                        title: title,
                        headers: headers
                    };
                    summaryDets.push(sf);
                }
                sf.details.push({
                    sourceName: d.sourceName,
                    sectorName: d.sectorName,
                    lastUploadDate: d.lastUploadedDate,
                    lastUploadBy: d.lastUploadedBy,
                    filename: d.filename
                });
            });
            setSourceFileDetails([...summaryDets]);
        }
    }, [data]);
    if (isLoading) return <>Loading...</>;
    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Data File Summary</DialogTitle>
                <DialogContent>
                    {sourceFileDetails.map((sf, index) => (
                        <Accordion
                            key={index}
                            expanded={expanded === true || expanded === sf.filetype}
                            onChange={handleChange(sf.filetype)}
                        >
                            <AccordionSummary
                                aria-controls={`${sf.filetype}-content`}
                                id={`${sf.filetype}-header`}
                            >
                                {sf.title}
                            </AccordionSummary>
                            <AccordionDetails>
                                <DataTable
                                    columns={sf.headers}
                                    rows={sf.details}
                                    rowIdColumn="sourceName"
                                />
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={onClose}>Close</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
