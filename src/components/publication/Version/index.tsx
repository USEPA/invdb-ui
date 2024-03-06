import { PubVersion } from '@/constants/PubVersion';
import { IPublicationVersion } from '@/models/IPublicationVersion';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

export default function PublicationVersion({
    versions,
    selectedOption,
    handleChange
}: {
    versions: IPublicationVersion[];
    selectedOption: string;
    handleChange: (versionName: string, versionId: number | undefined) => void;
}) {
    // const [selectedVal, setSelectedVal] = useState('');
    // const existingVersions = PUB_VERSION.filter((version) =>
    //     versions.some((r) => r.versionName === version.name)
    // );
    // const createVersions = PUB_VERSION.filter(
    //     (version) => !versions.some((r) => r.versionName === version.name)
    // );
    // const handleMenuItemClick = (val: string) => {
    //     setSelectedVal(val);
    // }
    return (
        <Card>
            <CardContent>
                <h4>Publication Version</h4>
                <Select value={selectedOption} label="Version" fullWidth>
                    {versions.map((pv, index) => (
                        <MenuItem
                            value={pv.versionName}
                            key={index}
                            aria-label={pv.versionName + ''}
                            onClick={() => handleChange(pv.versionName, pv.pubVersionId)}
                        >
                            {PubVersion[pv.versionName]}
                        </MenuItem>
                    ))}
                </Select>
            </CardContent>
        </Card>
    );
}
