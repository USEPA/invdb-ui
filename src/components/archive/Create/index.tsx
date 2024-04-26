import PublicationSummary from '../PublicationSummary';
import ReportSummary from '../ReportSummary';
import SourceFileSummary from '../SourceFileSummary';

export default function Create() {
    return (
        <>
            <br></br>
            <b>
                Data Files (References to relevant Data Files will automatically be included in an
                archive.)
            </b>
            <SourceFileSummary />
            <br></br>
            <b>Reports</b>
            <ReportSummary />
            <br></br>
            <b>Publication - Refined Data Tables</b>
            <PublicationSummary />
        </>
    );
}
