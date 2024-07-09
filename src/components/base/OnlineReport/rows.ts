import {Row, CellStyle, TextCell, DefaultCellTypes, ChevronCell, NumberCell} from "@silevis/reactgrid";

const height = 25;

const numFormat = Intl.NumberFormat('en-US', {style: 'decimal', minimumFractionDigits: 1, maximumFractionDigits: 2});

const textCell = (
  text: string,
  className = "",
  style?: CellStyle
): TextCell => ({type: "text", text, className, style});

const numberCell = (
  value: number,
  className = "",
  style?: CellStyle
): NumberCell => ({
  type: "number",
  value,
  className,
  style,
  nonEditable: true, format: numFormat
});

const chevronParentCell = (
  text: string,
  className = ""
):ChevronCell => ({
  type: "chevron",
  text,
  isExpanded: true,
  className
});

function headerCellFormatter(
  label: string,
  additionalClassNames = ""
): DefaultCellTypes {
  return textCell(label, `rg-font-bold ${additionalClassNames}`, {
    background: "#107C41",
    color: "white",
  });
}

function rowLabelFormatter(
  label: string,
  additionalClassNames = ""
): DefaultCellTypes {
  return textCell(label, `rg-font-bold ${additionalClassNames}`, {
    color: "black"
  });
}

function summaryRowFormatter(
  label: string,
  additionalClassNames = ""
): DefaultCellTypes {
  return textCell(label, `rg-font-bold ${additionalClassNames}`, {
    border: {
      bottom: {
        width: "1px",
        color: "#000000",
        style: "solid"
      }
    }
  });
}

function summaryTextFormatter(
  label: string,
  additionalClassNames = ""
): DefaultCellTypes {
  return textCell(label, `${additionalClassNames}`, {
    border: {
      bottom: {
        width: "1px",
        color: "#000000",
        style: "solid"
      }
    }
  });
}


function summaryNumFormatter(
  value: number,
  additionalClassNames = ""
): DefaultCellTypes {
  return numberCell(value, `rg-font-bold ${additionalClassNames}`, {
    border: {
      bottom: {
        width: "1px",
        color: "#000000",
        style: "solid"
      }
    }
  });
}

function catagoryNumFormatter(
  value: number,
  additionalClassNames = ""
): DefaultCellTypes {
  return numberCell(value, `rg-font-bold ${additionalClassNames}`);
}


export const headerRow: Row = {
  rowId: "header",
  reorderable: false,
  height,
  cells: [
    headerCellFormatter("Sector/Source"),
    headerCellFormatter( "1990" ),
    headerCellFormatter( "1991" ),
    headerCellFormatter( "1992" ),
    headerCellFormatter( "1993" ),
    headerCellFormatter( "1994" ),
    headerCellFormatter( "1995" ),
    headerCellFormatter( "1996" ),
    headerCellFormatter( "1997" ),
    headerCellFormatter( "1998" ),
    headerCellFormatter( "1999" ),
    headerCellFormatter( "2000" ),
    headerCellFormatter( "2001" ),
    headerCellFormatter( "2002" ),
    headerCellFormatter( "2003" ),
    headerCellFormatter( "2004" ),
    headerCellFormatter( "2005" ),
    headerCellFormatter( "2006" ),
    headerCellFormatter( "2007" ),
    headerCellFormatter( "2008" ),
    headerCellFormatter( "2009" ),
    headerCellFormatter( "2010" ),
    headerCellFormatter( "2011" ),
    headerCellFormatter( "2012" ),
    headerCellFormatter( "2013" ),
    headerCellFormatter( "2014" ),
    headerCellFormatter( "2015" ),
    headerCellFormatter( "2016" ),
    headerCellFormatter( "2017" ),
    headerCellFormatter( "2018" ),
    headerCellFormatter( "2019" ),
    headerCellFormatter( "2020" )
  ]
};

export const rows = (reorderable: boolean): Row[] => [
  {
    rowId: 1,
    height,
    reorderable,
    cells: [
      chevronParentCell("Transportation", "rg-chevron-bold"),
      catagoryNumFormatter(1521.4),
      catagoryNumFormatter(1000.0),
      catagoryNumFormatter(1990.0),
      catagoryNumFormatter(1991.0),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.60),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.6),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(7890.1),
      catagoryNumFormatter(2234.5),
      catagoryNumFormatter(2234.0),
      catagoryNumFormatter(1111.1),
      catagoryNumFormatter(999.9)
    ]
  },
  {
    rowId: 2,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "CO2 from Fossil Fuel Combustion", isExpanded: true, parentId: 1 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 3,
    height,
    reorderable,
    cells: [
      chevronParentCell("Electric Power Industry", "rg-chevron-bold" ),
      catagoryNumFormatter(1521.4),
      catagoryNumFormatter(1000.0),
      catagoryNumFormatter(1990.0),
      catagoryNumFormatter(1991.0),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.60),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.6),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(7890.1),
      catagoryNumFormatter(2234.5),
      catagoryNumFormatter(2234.0),
      catagoryNumFormatter(1111.1),
      catagoryNumFormatter(999.9)
    ]
  },
  {
    rowId: 4,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "CO2 from Fossil Fuel Combustion", isExpanded: true, parentId: 3 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 5,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "Stationary Combustion", isExpanded: true, parentId: 3 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 6,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "Incinertion of Waste", isExpanded: true, parentId: 3 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 7,
    height,
    reorderable,
    cells: [
      chevronParentCell("Agriculture", "rg-chevron-bold"),
      catagoryNumFormatter(1521.4),
      catagoryNumFormatter(1000.0),
      catagoryNumFormatter(1990.0),
      catagoryNumFormatter(1991.0),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.60),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.6),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(7890.1),
      catagoryNumFormatter(2234.5),
      catagoryNumFormatter(2234.0),
      catagoryNumFormatter(1111.1),
      catagoryNumFormatter(999.9)
    ]
  },
  {
    rowId: 8,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "CO2 from Fossil Fuel Combustion", isExpanded: true, parentId: 7 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 9,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "Manure Management", isExpanded: true, parentId: 7 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 10,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "Liming", isExpanded: true, parentId: 7 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 11,
    height,
    reorderable,
    cells: [
      chevronParentCell("U.S. Teritories", "rg-chevron-bold"),
      catagoryNumFormatter(1521.4),
      catagoryNumFormatter(1000.0),
      catagoryNumFormatter(1990.0),
      catagoryNumFormatter(1991.0),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.60),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(1357.9),
      catagoryNumFormatter(2468.0),
      catagoryNumFormatter(11234.6),
      catagoryNumFormatter(1234.5),
      catagoryNumFormatter(3453.2),
      catagoryNumFormatter(23.7),
      catagoryNumFormatter(25.25),
      catagoryNumFormatter(6543.2),
      catagoryNumFormatter(4321.8),
      catagoryNumFormatter(777.9),
      catagoryNumFormatter(666.6),
      catagoryNumFormatter(7890.1),
      catagoryNumFormatter(2234.5),
      catagoryNumFormatter(2234.0),
      catagoryNumFormatter(1111.1),
      catagoryNumFormatter(999.9)
    ]
  },
  {
    rowId: 12,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "CO2 from Fossil Fuel Combustion", isExpanded: true, parentId: 11 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 13,
    height,
    reorderable,
    cells: [
      { type: "chevron", text: "Stationary Combustion", isExpanded: true, parentId: 11 },
      { type: "number", value: 1521.4, nonEditable: true, format: numFormat },
      { type: "number", value: 1000.0, nonEditable: true, format: numFormat},
      { type: "number", value: 1990.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1991.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1357.9, nonEditable: true, format: numFormat },
      { type: "number", value: 2468.0, nonEditable: true, format: numFormat },
      { type: "number", value: 11234.6, nonEditable: true, format: numFormat },
      { type: "number", value: 1234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 3453.2, nonEditable: true, format: numFormat },
      { type: "number", value: 23.7, nonEditable: true, format: numFormat },
      { type: "number", value: 25.25, nonEditable: true, format: numFormat },
      { type: "number", value: 6543.2, nonEditable: true, format: numFormat },
      { type: "number", value: 4321.8, nonEditable: true, format: numFormat },
      { type: "number", value: 777.9, nonEditable: true, format: numFormat },
      { type: "number", value: 666.6, nonEditable: true, format: numFormat },
      { type: "number", value: 7890.1, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.5, nonEditable: true, format: numFormat },
      { type: "number", value: 2234.0, nonEditable: true, format: numFormat },
      { type: "number", value: 1111.1, nonEditable: true, format: numFormat },
      { type: "number", value: 999.9, nonEditable: true, format: numFormat}
    ]
  },
  {
    rowId: 14,
    height,
    reorderable,
    cells: [
      summaryRowFormatter("Total Emmissions","rg-cell-border" ),
      summaryNumFormatter(1521.4),
      summaryNumFormatter(1000.0),
      summaryNumFormatter(1990.0),
      summaryNumFormatter(1991.0),
      summaryNumFormatter(1357.9),
      summaryNumFormatter(2468.0),
      summaryNumFormatter(11234.60),
      summaryNumFormatter(1234.5),
      summaryNumFormatter(3453.2),
      summaryNumFormatter(23.7),
      summaryNumFormatter(25.25),
      summaryNumFormatter(6543.2),
      summaryNumFormatter(4321.8),
      summaryNumFormatter(777.9),
      summaryNumFormatter(666.6),
      summaryNumFormatter(1357.9),
      summaryNumFormatter(2468.0),
      summaryNumFormatter(11234.6),
      summaryNumFormatter(1234.5),
      summaryNumFormatter(3453.2),
      summaryNumFormatter(23.7),
      summaryNumFormatter(25.25),
      summaryNumFormatter(6543.2),
      summaryNumFormatter(4321.8),
      summaryNumFormatter(777.9),
      summaryNumFormatter(666.6),
      summaryNumFormatter(7890.1),
      summaryNumFormatter(2234.5),
      summaryNumFormatter(2234.0),
      summaryNumFormatter(1111.1),
      summaryNumFormatter(999.9)
    ]
  },
  {
    rowId: 15,
    height,
    reorderable,
    cells: [
      summaryRowFormatter("LULUCF Sector Total","rg-cell-border"),
      summaryNumFormatter(-21.4),
      summaryNumFormatter(-900.0),
      summaryNumFormatter(-990.0),
      summaryNumFormatter(-91.1),
      summaryNumFormatter(-57.9),
      summaryNumFormatter(-68.0),
      summaryNumFormatter(-23.60),
      summaryNumFormatter(-34.5),
      summaryNumFormatter(-53.2),
      summaryNumFormatter(-23.7),
      summaryNumFormatter(-25.25),
      summaryNumFormatter(-543.2),
      summaryNumFormatter(-321.8),
      summaryNumFormatter(-777.9),
      summaryNumFormatter(-666.6),
      summaryNumFormatter(-357.9),
      summaryNumFormatter(-468.0),
      summaryNumFormatter(-1234.6),
      summaryNumFormatter(-234.5),
      summaryNumFormatter(-453.2),
      summaryNumFormatter(-23.7),
      summaryNumFormatter(-25.25),
      summaryNumFormatter(-6543.2),
      summaryNumFormatter(-4321.8),
      summaryNumFormatter(-777.9),
      summaryNumFormatter(-666.6),
      summaryNumFormatter(-7890.1),
      summaryNumFormatter(-2234.5),
      summaryNumFormatter(-2234.0),
      summaryNumFormatter(-1111.1),
      summaryNumFormatter(-999.9)
    ]
  },
  {
    rowId: 16,
    height,
    reorderable,
    cells: [
      summaryRowFormatter("Net Emmissions (Sources and Sinks)"),
      summaryNumFormatter(1521.4),
      summaryNumFormatter(1000.0),
      summaryNumFormatter(1990.0),
      summaryNumFormatter(1991.0),
      summaryNumFormatter(1357.9),
      summaryNumFormatter(2468.0),
      summaryNumFormatter(11234.60),
      summaryNumFormatter(1234.5),
      summaryNumFormatter(3453.2),
      summaryNumFormatter(23.7),
      summaryNumFormatter(25.25),
      summaryNumFormatter(6543.2),
      summaryNumFormatter(4321.8),
      summaryNumFormatter(777.9),
      summaryNumFormatter(666.6),
      summaryNumFormatter(1357.9),
      summaryNumFormatter(2468.0),
      summaryNumFormatter(11234.6),
      summaryNumFormatter(1234.5),
      summaryNumFormatter(3453.2),
      summaryNumFormatter(23.7),
      summaryNumFormatter(25.25),
      summaryNumFormatter(6543.2),
      summaryNumFormatter(4321.8),
      summaryNumFormatter(777.9),
      summaryNumFormatter(666.6),
      summaryNumFormatter(7890.1),
      summaryNumFormatter(2234.5),
      summaryNumFormatter(2234.0),
      summaryNumFormatter(1111.1),
      summaryNumFormatter(999.9)
    ]
  }
];