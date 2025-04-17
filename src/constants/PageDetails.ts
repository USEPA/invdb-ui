import { IPageDetails } from '@/models/IPageDetails';

export const PAGE_DETAILS: IPageDetails[] = [
    {
        path: '/',
        details: {
            title: 'Home',
            description: `<p>
        Welcome to inventory database and analysis application. Select from the Main Menu
        below. <br />
        <br />
        Note, the Year & Use Case box to the left will always show which year and
        use case you are currently viewing and/or working in. You can change year
        and/or use case by clicking the "Change" link.
    </p>`
        }
    },
    {
        path: '/dataFile',
        details: {
            title: 'Data Files',
            description: ` <p>
            Data files are checked for errors when uploaded below. If any errors are
            detected a View Errors link will appear in the table for that data file.
            <br />
            <br />
            More instructions...
        </p>`
        }
    },
    {
        path: '/report',
        details: {
            title: 'Excel Reports',
            description: ` <p>
            Please correct all report load errors shown below then re-upload the report.
            The corrected report will not be processed until you are ready to rerun the
            ETL by clicking the Process Files button.
            <br />
            <br />
            Note that any data errors that have not been corrected may result in erroneous
            values in reports or templates.
        </p>`
        }
    },
    {
        path: '/qcDiffReport',
        details: {
            title: 'QC Diff Reports',
            description: ` <p>
            Please select the report you wish to view.
            <br />
        </p>`
        }
    },
    {
        path: '/onlineReport',
        details: {
            title: 'Online Reports',
            description: ` <p>
            Please select the report you wish to view.
            <br />
        </p>`
        }
    },
    {
        path: '/publication/unredacted',
        details: {
            title: 'Publication',
            description: ` <p>
            On this screen underacted data tables are created by importing archive data from
            Source Files and Reports that have been loaded and undergone quality control review.
        </p>`
        }
    },
    {
        path: '/publication/refined',
        details: {
            title: 'Publication',
            description: ` <p>
            On this screen previously created underacted data tables are redacted and refined in 
            order to create and review refined data tables. JSONs will be created from these 
            refined data tables.
        </p>`
        }
    },
    {
        path: '/qcAnalytics/tool',
        details: {
            title: 'Qc Analytics Tool',
            description: ` `,
            hideUsecaseLayerGrid: true
        }
    },
    {
        path: '/qcAnalytics/viewer',
        details: {
            title: 'Qc Analytics Viewer',
            description: ` `,
            hideUsecaseLayerGrid: true
        }
    },
    {
        path: '/admin',
        details: {
            title: 'Administration',
            description: `Welcome to inventory database and analysis application administrative module page. `
        }
    },
    {
        path: '/archive',
        details: {
            title: 'Archive',
            description: `Welcome to inventory database and analysis application archive module page. `
        }
    }
];
