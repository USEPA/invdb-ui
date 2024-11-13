import { IQcAnyalyticData } from '@/models/IQcAnalyticData';

export const QC_DATA: IQcAnyalyticData[] = [
    {
        key: 'ch4',
        data: {
            name: 'CH4'
        },
        children: [
            {
                key: '0', // report_row_id
                data: {
                    name: 'Energy', // row_title
                    recalc_1990: 5381.00139808226,
                    recalc_2005: 6349.47988101143,
                    recalc_2018: 5569.9749076138,
                    recalc_2019: 5422.41855839884,
                    recalc_2020: 4862.80807423322,
                    recalc_2021: 5173.46191012602,
                    recalc_2022: 5200.90821723215
                },
                children: [
                    {
                        key: '0-0',
                        data: {
                            name: 'Fossil Fuel Combustion', // row_title
                            recalc_1990: 4829.83702751776,
                            recalc_2005: 5824.73216027812,
                            recalc_2018: 5043.40226700912,
                            recalc_2019: 4906.53875571141,
                            recalc_2020: 4388.96383809659,
                            recalc_2021: 4703.70830966956,
                            recalc_2022: 4752.97350303873
                        },
                        children: [
                            {
                                key: '0-0-0',
                                data: {
                                    name: 'Commercial', // row_title
                                    recalc_1990: 229.840753732073,
                                    recalc_2005: 228.645182439895,
                                    recalc_2018: 247.966495741555,
                                    recalc_2019: 253.453048256857,
                                    recalc_2020: 230.880258180686,
                                    recalc_2021: 239.17139037556,
                                    recalc_2022: 259.431190493668
                                },
                                children: [
                                    {
                                        key: '0-0-0-0',
                                        data: {
                                            name: 'Coal', // row_title
                                            hasRawData: true,
                                            recalc_1990: 12.0352941398199,
                                            recalc_2005: 9.32597038904815,
                                            recalc_2018: 1.80390678624255,
                                            recalc_2019: 1.61145036657809,
                                            recalc_2020: 1.40444619749289,
                                            recalc_2021: 1.44054511761794,
                                            recalc_2022: 1.39794957525514
                                        }
                                    },
                                    {
                                        key: '0-0-0-1',
                                        data: {
                                            name: 'Natural Gas', // row_title
                                            recalc_1990: 142.44838005203,
                                            recalc_2005: 163.410960897146,
                                            recalc_2018: 193.103599118997,
                                            recalc_2019: 193.492845101281,
                                            recalc_2020: 173.968415857375,
                                            recalc_2021: 180.901815863589,
                                            recalc_2022: 192.836842733817
                                        }
                                    },
                                    {
                                        key: '0-0-0-2',
                                        data: {
                                            name: 'Petroleum', // row_title
                                            hasRawData: true,
                                            recalc_1990: 74.7665718146239,
                                            recalc_2005: 55.2795038803843,
                                            recalc_2018: 52.3037834714385,
                                            recalc_2019: 57.5915163236316,
                                            recalc_2020: 54.7622773841701,
                                            recalc_2021: 56.0861204081056,
                                            recalc_2022: 64.4504260821223
                                        }
                                    }
                                ]
                            },
                            {
                                key: '0-0-1',
                                data: {
                                    name: 'Electricity Generation', // row_title
                                    recalc_1990: 1838.66209071348,
                                    recalc_2005: 2427.76184325777,
                                    recalc_2018: 1776.49857136172,
                                    recalc_2019: 1626.89036310495,
                                    recalc_2020: 1458.51081764994,
                                    recalc_2021: 1561.32985994894,
                                    recalc_2022: 1554.53229870901
                                },
                                children: [
                                    {
                                        key: '0-0-1-0',
                                        data: {
                                            name: 'Coal', // row_title
                                            recalc_1990: 1564.74286920629,
                                            recalc_2005: 2008.13183636529,
                                            recalc_2018: 1171.17973720351,
                                            recalc_2019: 988.599560068639,
                                            recalc_2020: 801.850372681569,
                                            recalc_2021: 925.351177687626,
                                            recalc_2022: 869.853473444315
                                        }
                                    },
                                    {
                                        key: '0-0-1-1',
                                        data: {
                                            name: 'Geothermal', // row_title
                                            hasRawData: true,
                                            recalc_1990: 0.538193918985313,
                                            recalc_2005: 0.461017706731257,
                                            recalc_2018: 0.404752220887632,
                                            recalc_2019: 0.371014460858448,
                                            recalc_2020: 0.390825968985096,
                                            recalc_2021: 0.377017892881056,
                                            recalc_2022: 0.38055713481468
                                        }
                                    },
                                    {
                                        key: '0-0-1-2',
                                        data: {
                                            name: 'Natural Gas', // row_title
                                            hasRawData: true,
                                            recalc_1990: 175.753946139733,
                                            recalc_2005: 321.088443738826,
                                            recalc_2018: 582.666643371447,
                                            recalc_2019: 621.732000481186,
                                            recalc_2020: 640.083392697539,
                                            recalc_2021: 617.864775414536,
                                            recalc_2022: 663.749619266858
                                        }
                                    },
                                    {
                                        key: '0-0-1-3',
                                        data: {
                                            name: 'Petroleum', // row_title
                                            recalc_1990: 97.6248841730384,
                                            recalc_2005: 98.0770045531502,
                                            recalc_2018: 52.3037834714385,
                                            recalc_2019: 57.5915163236316,
                                            recalc_2020: 54.7622773841701,
                                            recalc_2021: 56.0861204081056,
                                            recalc_2022: 64.4504260821223
                                        }
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        key: 'co2',
        data: {
            name: 'CO2'
        },
        children: [
            {
                key: '1', // report_row_id
                data: {
                    name: 'Energy', // row_title
                    recalc_1990: 53.00139808226,
                    recalc_2005: 63.47988101143,
                    recalc_2018: 55.9749076138,
                    recalc_2019: 54.41855839884,
                    recalc_2020: 48.80807423322,
                    recalc_2021: 51.46191012602,
                    recalc_2022: 52.90821723215
                },
                children: [
                    {
                        key: '1-0',
                        data: {
                            name: 'Fossil Fuel Combustion', // row_title
                            recalc_1990: 48.83702751776,
                            recalc_2005: 58.73216027812,
                            recalc_2018: 50.40226700912,
                            recalc_2019: 49.53875571141,
                            recalc_2020: 43.96383809659,
                            recalc_2021: 47.70830966956,
                            recalc_2022: 4752.97350303873
                        },
                        children: [
                            {
                                key: '1-0-0',
                                data: {
                                    name: 'Commercial', // row_title
                                    recalc_1990: 229.840753732073,
                                    recalc_2005: 228.645182439895,
                                    recalc_2018: 247.966495741555,
                                    recalc_2019: 253.453048256857,
                                    recalc_2020: 230.880258180686,
                                    recalc_2021: 239.17139037556,
                                    recalc_2022: 259.431190493668
                                },
                                children: [
                                    {
                                        key: '1-0-0-0',
                                        data: {
                                            name: 'Coal', // row_title
                                            hasRawData: true,
                                            recalc_1990: 12.0352941398199,
                                            recalc_2005: 9.32597038904815,
                                            recalc_2018: 1.80390678624255,
                                            recalc_2019: 1.61145036657809,
                                            recalc_2020: 1.40444619749289,
                                            recalc_2021: 1.44054511761794,
                                            recalc_2022: 1.39794957525514
                                        }
                                    },
                                    {
                                        key: '1-0-0-1',
                                        data: {
                                            name: 'Natural Gas', // row_title
                                            recalc_1990: 142.44838005203,
                                            recalc_2005: 163.410960897146,
                                            recalc_2018: 193.103599118997,
                                            recalc_2019: 193.492845101281,
                                            recalc_2020: 173.968415857375,
                                            recalc_2021: 180.901815863589,
                                            recalc_2022: 192.836842733817
                                        }
                                    },
                                    {
                                        key: '1-0-0-2',
                                        data: {
                                            name: 'Petroleum', // row_title
                                            hasRawData: true,
                                            recalc_1990: 74.7665718146239,
                                            recalc_2005: 55.2795038803843,
                                            recalc_2018: 52.3037834714385,
                                            recalc_2019: 57.5915163236316,
                                            recalc_2020: 54.7622773841701,
                                            recalc_2021: 56.0861204081056,
                                            recalc_2022: 64.4504260821223
                                        }
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    }
];
