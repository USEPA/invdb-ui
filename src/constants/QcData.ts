import { IQcAnyalyticData } from '@/models/IQcAnalyticData';

export const QC_DATA: IQcAnyalyticData[] = [
    {
        key: 'co2',
        data: {
            name: 'CO2'
        },
        children: [
            {
                key: '0', // report_row_id
                data: {
                    name: 'Energy', // row_title
                    recalc_1990: 0.0018906,
                    recalc_2005: 0.003274383,
                    recalc_2018: 0.003305528,
                    recalc_2019: 0.003170516,
                    recalc_2020: 0.00271942,
                    recalc_2021: 0.00303,
                    outlier_2022: 1.0023
                },
                children: [
                    {
                        key: '0-0',
                        data: {
                            name: 'Fossil Fuel Combustion', // row_title
                            recalc_1990: 0.0018906,
                            recalc_2005: 0.003274383,
                            recalc_2018: 0.003305528,
                            recalc_2019: 0.003170516,
                            recalc_2020: 0.00271942,
                            recalc_2021: 0.00303,
                            outlier_2022: 0.79
                        },
                        children: [
                            {
                                key: '0-0-0',
                                data: {
                                    name: 'Industrial', // row_title
                                    recalc_1990: 0.0018906,
                                    recalc_2005: 0.003274383,
                                    recalc_2018: 0.003305528,
                                    recalc_2019: 0.003170516,
                                    recalc_2020: 0.00271942,
                                    recalc_2021: 0.00303,
                                    outlier_2022: 0.02
                                },
                                children: [
                                    {
                                        key: '0-0-0-0',
                                        data: {
                                            name: 'Coal', // row_title
                                            hasRawData: true,
                                            recalc_1990: 0.0018906,
                                            recalc_2005: 0.003274383,
                                            recalc_2018: 0.003305528,
                                            recalc_2019: 0.003170516,
                                            recalc_2020: 0.00271942,
                                            recalc_2021: 0.00303,
                                            outlier_2022: 0.09
                                        }
                                    },
                                    {
                                        key: '0-0-0-1',
                                        data: {
                                            name: 'Natural Gas', // row_title
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.82
                                        }
                                    },
                                    {
                                        key: '0-0-0-2',
                                        data: {
                                            name: 'Petroleum', // row_title
                                            hasRawData: true,
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.05
                                        }
                                    }
                                ]
                            },
                            {
                                key: '0-0-1',
                                data: {
                                    name: 'Electricity Generation', // row_title
                                    recalc_1990: 0,
                                    recalc_2005: 0,
                                    recalc_2018: 0,
                                    recalc_2019: 0,
                                    recalc_2020: 0,
                                    recalc_2021: 0,
                                    outlier_2022: 0.002
                                },
                                children: [
                                    {
                                        key: '0-0-1-0',
                                        data: {
                                            name: 'Coal', // row_title
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.002
                                        }
                                    },
                                    {
                                        key: '0-0-1-1',
                                        data: {
                                            name: 'Geothermal', // row_title
                                            hasRawData: true,
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.002
                                        }
                                    },
                                    {
                                        key: '0-0-1-2',
                                        data: {
                                            name: 'Natural Gas', // row_title
                                            hasRawData: true,
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.002
                                        }
                                    },
                                    {
                                        key: '0-0-1-3',
                                        data: {
                                            name: 'Petroleum', // row_title
                                            recalc_1990: 0,
                                            recalc_2005: 0,
                                            recalc_2018: 0,
                                            recalc_2019: 0,
                                            recalc_2020: 0,
                                            recalc_2021: 0,
                                            outlier_2022: 0.002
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
        key: 'ch4',
        data: {
            name: 'CH4'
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
                                    name: 'Industrial', // row_title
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
