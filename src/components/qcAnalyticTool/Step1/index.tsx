import { IArchiveYearLayer } from "@/models/IArchiveYearLayer";
import ArchiveObjectSelect from "./ArchiveObjectSelect"
import YearLayerSelect from "./YearLayerSelect"
import { IDimYearLayer } from "@/models/IDimYearLayer";
import { useEffect, useState } from "react";

// change this to pull from site current for default or from saved step, later
const defaultYearLayer = {
    year: 2024,
    layer: 1
};

const Step1 = ({
    onSelectionsChanged
}: {
    onSelectionsChanged: (selections: { yearLayer: IDimYearLayer; archiveObject: IArchiveYearLayer }) => void;
}) => {
    const [selectedYearLayer, setSelectedYearLayer] = useState<IDimYearLayer>(defaultYearLayer);
    const [selectedArchiveObject, setSelectedArchiveObject] = useState<IArchiveYearLayer>();

    useEffect(() => {
        if (selectedArchiveObject) {
            console.log('onSelectionsChanged()', selectedYearLayer, selectedArchiveObject);
            onSelectionsChanged({
                yearLayer: selectedYearLayer,
                archiveObject: selectedArchiveObject
            });
        }
    }, [selectedYearLayer, selectedArchiveObject]);

    return <div style={{ display: 'flex' }}>
        <YearLayerSelect
            onSelectYearLayer={yl => setSelectedYearLayer(yl)}
            currentYear={defaultYearLayer.year}
            currentLayer={defaultYearLayer.layer}
        />
        <div style={{ width: '2em' }} />
        <ArchiveObjectSelect
            onSelectArchiveObject={ao => setSelectedArchiveObject(ao)}
            year={selectedYearLayer.year}
            layer={selectedYearLayer.layer}
        />
    </div>
};

export default Step1;
