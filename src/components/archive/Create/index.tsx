import SourceFileSummary from '../SourceFileSummary';

export default function Create() {
    return (
        <>
            <br></br>
            <b>
                {' '}
                Data Files (References to relevant Data Files will automatically be included in an
                archive.)
            </b>
            <br></br>
            <SourceFileSummary />
        </>
    );
}
