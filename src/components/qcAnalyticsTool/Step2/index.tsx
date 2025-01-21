import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';
import { IDimYearLayer } from '@/models/IDimYearLayer';
import Recalculations from './Recalculations';
import TimeSeriesOutliers from './TimeSeriesOutliers';
import InternalComparison from './InternalComparison';

/*
to handle later:

    recalculations default - year prior national final, otherwise if doesnt exist: current year/layer and current 
        if 2024 national, it would be 2023 national archive final, otherwise 2024 national current
        
    time series default - all five years checked, weighing set to off (marty said prob drop weighing anyway)
*/

const Step2 = ({
    onSelectionsChanged
}: {
    onSelectionsChanged: (selections: {
        yearLayer: IDimYearLayer;
        archiveObject: IArchiveYearLayer;
    }) => void;
}) => {
    return (
        <div>
            <Recalculations onSelectionsChanged={() => {}} />
            <TimeSeriesOutliers onSelectionsChanged={() => {}} />
            <InternalComparison onSelectionsChanged={() => {}} />
        </div>
    );
};

export default Step2;
