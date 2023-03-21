/**
 * @preserve tableExport.jquery.plugin
 *
 * Version 1.9.6
 *
 * Copyright (c) 2015-2017 hhurz, https://github.com/hhurz
 *
 * Original Work Copyright (c) 2014 Giri Raj
 *
 * Licensed under the MIT License
 **/

(function ($) {
    $.fn.extend({
        tableExport: function (options) {
            var defaults = {
                consoleLog: false,
                csvEnclosure: '"',
                csvSeparator: ",",
                csvUseBOM: true,
                displayTableName: false,
                escape: false,
                excelFileFormat:
                    "xlshtml", // xmlss = XML Spreadsheet 2003 file format (XMLSS), xlshtml = Excel 2000 html format
                excelstyles: [], // e.g. ['border-bottom', 'border-top', 'border-left', 'border-right']
                fileName: "tableExport",
                htmlContent: false,
                ignoreColumn: [],
                ignoreRow: [],
                jsonScope: "all", // head, data, all
                jspdf: {
                    orientation: "p",
                    unit: "pt",
                    format: "a4", // jspdf page format or 'bestfit' for autmatic paper format selection
                    margins: { left: 20, right: 10, top: 10, bottom: 10 },
                    onDocCreated: null,
                    autotable: {
                        styles: {
                            cellPadding: 2,
                            rowHeight: 12,
                            fontSize: 8,
                            fillColor: 255, // color value or 'inherit' to use css background-color from html table
                            textColor: 50, // color value or 'inherit' to use css color from html table
                            fontStyle:
                                "normal", // normal, bold, italic, bolditalic or 'inherit' to use css font-weight and fonst-style from html table
                            overflow: "ellipsize", // visible, hidden, ellipsize or linebreak
                            halign: "left", // left, center, right
                            valign: "middle" // top, middle, bottom
                        },
                        headerStyles: {
                            fillColor: [52, 73, 94],
                            textColor: 255,
                            fontStyle: "bold",
                            halign: "center"
                        },
                        alternateRowStyles: {
                            fillColor: 245
                        },
                        tableExport: {
                            doc: null, // jsPDF doc object. If set, an already created doc will be used to export to
                            onAfterAutotable: null,
                            onBeforeAutotable: null,
                            onAutotableText: null,
                            onTable: null,
                            outputImages: true
                        }
                    }
                },
                numbers: {
                    html: {
                        decimalMark: ",",
                        thousandsSeparator: "."
                    },
                    output: // set to false to not format numbers in exported output
                    {
                        decimalMark: ",",
                        thousandsSeparator: "."
                    }
                },
                onCellData: null,
                onCellHtmlData: null,
                onIgnoreRow: null, // onIgnoreRow($tr, rowIndex): function should return true to not export a row
                onMsoNumberFormat:
                    null, // Excel 2000 html format only. See readme.md for more information about msonumberformat
                outputMode: "file", // 'file', 'string', 'base64' or 'window' (experimental)
                pdfmake: {
                    enabled: false, // true: use pdfmake instead of jspdf and jspdf-autotable (experimental)
                    docDefinition: {
                        pageOrientation: "portrait", // 'portrait' or 'landscape'
                        defaultStyle: {
                            font:
                                "Roboto" // default is 'Roboto', for arabic font set this option to 'Mirza' and include mirza_fonts.js
                        }
                    },
                    fonts: {}
                },
                tbodySelector: "tr",
                tfootSelector: "tr", // set empty ('') to prevent export of tfoot rows
                theadSelector: "tr",
                tableName: "myTableName",
                type: "csv", // 'csv', 'tsv', 'txt', 'sql', 'json', 'xml', 'excel', 'doc', 'png' or 'pdf'
                worksheetName: "Worksheet"
            };

            var FONT_ROW_RATIO = 1.15;
            var el = this;
            var DownloadEvt = null;
            var $hrows = [];
            var $rows = [];
            var rowIndex = 0;
            var rowspans = [];
            var trData = "";
            var colNames = [];
            var blob;
            var $hiddenTableElements = [];
            var checkCellVisibilty = false; // used to speed up export of tables with extensive css styling

            $.extend(true, defaults, options);

            colNames = GetColumnNames(el);

            if (defaults.type == "csv" || defaults.type == "tsv" || defaults.type == "txt") {

                var csvData = "";
                var rowlength = 0;
                rowIndex = 0;

                function csvString(cell, rowIndex, colIndex) {
                    var result = "";

                    if (cell !== null) {
                        var dataString = parseString(cell, rowIndex, colIndex);

                        var csvValue = (dataString === null || dataString === "") ? "" : dataString.toString();

                        if (defaults.type == "tsv") {
                            if (dataString instanceof Date)
                                dataString.toLocaleString();

                            // According to http://www.iana.org/assignments/media-types/text/tab-separated-values
                            // are fields that contain tabs not allowable in tsv encoding
                            result = replaceAll(csvValue, "\t", " ");
                        } else {
                            // Takes a string and encapsulates it (by default in double-quotes) if it
                            // contains the csv field separator, spaces, or linebreaks.
                            if (dataString instanceof Date)
                                result = defaults.csvEnclosure + dataString.toLocaleString() + defaults.csvEnclosure;
                            else {
                                result = replaceAll(csvValue,
                                    defaults.csvEnclosure,
                                    defaults.csvEnclosure + defaults.csvEnclosure);

                                if (result.indexOf(defaults.csvSeparator) >= 0 || /[\r\n ]/g.test(result))
                                    result = defaults.csvEnclosure + result + defaults.csvEnclosure;
                            }
                        }
                    }

                    return result;
                }

                var CollectCsvData = function ($rows, rowselector, length) {

                    $rows.each(function () {
                        trData = "";
                        ForEachVisibleCell(this,
                            rowselector,
                            rowIndex,
                            length + $rows.length,
                            function (cell, row, col) {
                                trData += csvString(cell, row, col) +
                                    (defaults.type == "tsv" ? "\t" : defaults.csvSeparator);
                            });
                        trData = $.trim(trData).substring(0, trData.length - 1);
                        if (trData.length > 0) {

                            if (csvData.length > 0)
                                csvData += "\n";

                            csvData += trData;
                        }
                        rowIndex++;
                    });

                    return $rows.length;
                };

                rowlength += CollectCsvData($(el).find("thead").first().find(defaults.theadSelector),
                    "th,td",
                    rowlength);
                $(el).find("tbody").each(function () {
                    rowlength += CollectCsvData($(this).find(defaults.tbodySelector), "td,th", rowlength);
                });
                if (defaults.tfootSelector.length)
                    CollectCsvData($(el).find("tfoot").first().find(defaults.tfootSelector), "td,th", rowlength);

                csvData += "\n";

                //output
                if (defaults.consoleLog === true)
                    if (defaults.outputMode === "string")
                        return csvData;

                if (defaults.outputMode === "base64")
                    return base64encode(csvData);

                if (defaults.outputMode === "window") {
                    downloadFile(false,
                        "data:text/" + (defaults.type == "csv" ? "csv" : "plain") + ";charset=utf-8,",
                        csvData);
                    return;
                }

                try {
                    blob = new Blob([csvData],
                        { type: "text/" + (defaults.type == "csv" ? "csv" : "plain") + ";charset=utf-8" });
                    saveAs(blob,
                        defaults.fileName + "." + defaults.type,
                        (defaults.type != "csv" || defaults.csvUseBOM === false));
                } catch (e) {
                    downloadFile(defaults.fileName + "." + defaults.type,
                        "data:text/" +
                        (defaults.type == "csv" ? "csv" : "plain") +
                        ";charset=utf-8," +
                        ((defaults.type == "csv" && defaults.csvUseBOM) ? "\ufeff" : ""),
                        csvData);
                }

            } else if (defaults.type == "sql") {

                // Header
                rowIndex = 0;
                var tdData = "INSERT INTO `" + defaults.tableName + "` (";
                $hrows = $(el).find("thead").first().find(defaults.theadSelector);
                $hrows.each(function () {
                    ForEachVisibleCell(this,
                        "th,td",
                        rowIndex,
                        $hrows.length,
                        function (cell, row, col) {
                            tdData += "'" + parseString(cell, row, col) + "',";
                        });
                    rowIndex++;
                    tdData = $.trim(tdData);
                    tdData = $.trim(tdData).substring(0, tdData.length - 1);
                });
                tdData += ") VALUES ";
                // Row vs Column
                $(el).find("tbody").each(function () {
                    $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                });
                if (defaults.tfootSelector.length)
                    $rows.push.apply($rows, $(el).find("tfoot").find(defaults.tfootSelector));
                $($rows).each(function () {
                    trData = "";
                    ForEachVisibleCell(this,
                        "td,th",
                        rowIndex,
                        $hrows.length + $rows.length,
                        function (cell, row, col) {
                            trData += "'" + parseString(cell, row, col) + "',";
                        });
                    if (trData.length > 3) {
                        tdData += "(" + trData;
                        tdData = $.trim(tdData).substring(0, tdData.length - 1);
                        tdData += "),";
                    }
                    rowIndex++;
                });

                tdData = $.trim(tdData).substring(0, tdData.length - 1);
                tdData += ";";

                //output
                if (defaults.consoleLog === true)
                    console.log(tdData);

                if (defaults.outputMode === "string")
                    return tdData;

                if (defaults.outputMode === "base64")
                    return base64encode(tdData);

                try {
                    blob = new Blob([tdData], { type: "text/plain;charset=utf-8" });
                    saveAs(blob, defaults.fileName + ".sql");
                } catch (e) {
                    downloadFile(defaults.fileName + ".sql",
                        "data:application/sql;charset=utf-8,",
                        tdData);
                }

            } else if (defaults.type == "json") {
                var jsonHeaderArray = [];
                $hrows = $(el).find("thead").first().find(defaults.theadSelector);
                $hrows.each(function () {
                    var jsonArrayTd = [];

                    ForEachVisibleCell(this,
                        "th,td",
                        rowIndex,
                        $hrows.length,
                        function (cell, row, col) {
                            jsonArrayTd.push(parseString(cell, row, col));
                        });
                    jsonHeaderArray.push(jsonArrayTd);
                });

                var jsonArray = [];
                $(el).find("tbody").each(function () {
                    $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                });
                if (defaults.tfootSelector.length)
                    $rows.push.apply($rows, $(el).find("tfoot").find(defaults.tfootSelector));
                $($rows).each(function () {
                    var jsonObjectTd = {};
                    var colIndex = 0;

                    ForEachVisibleCell(this,
                        "td,th",
                        rowIndex,
                        $hrows.length + $rows.length,
                        function (cell, row, col) {
                            if (jsonHeaderArray.length) {
                                jsonObjectTd[jsonHeaderArray[jsonHeaderArray.length - 1][colIndex]] =
                                    parseString(cell, row, col);
                            } else {
                                jsonObjectTd[colIndex] = parseString(cell, row, col);
                            }
                            colIndex++;
                        });
                    if ($.isEmptyObject(jsonObjectTd) === false)
                        jsonArray.push(jsonObjectTd);

                    rowIndex++;
                });

                var sdata = "";

                if (defaults.jsonScope == "head")
                    sdata = JSON.stringify(jsonHeaderArray);
                else if (defaults.jsonScope == "data")
                    sdata = JSON.stringify(jsonArray);
                else // all
                    sdata = JSON.stringify({ header: jsonHeaderArray, data: jsonArray });

                if (defaults.consoleLog === true)
                    console.log(sdata);

                if (defaults.outputMode === "string")
                    return sdata;

                if (defaults.outputMode === "base64")
                    return base64encode(sdata);

                try {
                    blob = new Blob([sdata], { type: "application/json;charset=utf-8" });
                    saveAs(blob, defaults.fileName + ".json");
                } catch (e) {
                    downloadFile(defaults.fileName + ".json",
                        "data:application/json;charset=utf-8;base64,",
                        sdata);
                }

            } else if (defaults.type === "xml") {

                rowIndex = 0;
                var xml = '<?xml version="1.0" encoding="utf-8"?>';
                xml += "<tabledata><fields>";

                // Header
                $hrows = $(el).find("thead").first().find(defaults.theadSelector);
                $hrows.each(function () {

                    ForEachVisibleCell(this,
                        "th,td",
                        rowIndex,
                        $hrows.length,
                        function (cell, row, col) {
                            xml += "<field>" + parseString(cell, row, col) + "</field>";
                        });
                    rowIndex++;
                });
                xml += "</fields><data>";

                // Row Vs Column
                var rowCount = 1;
                $(el).find("tbody").each(function () {
                    $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                });
                if (defaults.tfootSelector.length)
                    $rows.push.apply($rows, $(el).find("tfoot").find(defaults.tfootSelector));
                $($rows).each(function () {
                    var colCount = 1;
                    trData = "";
                    ForEachVisibleCell(this,
                        "td,th",
                        rowIndex,
                        $hrows.length + $rows.length,
                        function (cell, row, col) {
                            trData += "<column-" +
                                colCount +
                                ">" +
                                parseString(cell, row, col) +
                                "</column-" +
                                colCount +
                                ">";
                            colCount++;
                        });
                    if (trData.length > 0 && trData != "<column-1></column-1>") {
                        xml += '<row id="' + rowCount + '">' + trData + "</row>";
                        rowCount++;
                    }

                    rowIndex++;
                });
                xml += "</data></tabledata>";

                //output
                if (defaults.consoleLog === true)
                    console.log(xml);

                if (defaults.outputMode === "string")
                    return xml;

                if (defaults.outputMode === "base64")
                    return base64encode(xml);

                try {
                    blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
                    saveAs(blob, defaults.fileName + ".xml");
                } catch (e) {
                    downloadFile(defaults.fileName + ".xml",
                        "data:application/xml;charset=utf-8;base64,",
                        xml);
                }
            } else if (defaults.type === "excel" && defaults.excelFileFormat === "xmlss") {
                var docDatas = [];

                $(el).filter(function () {
                    return isVisible($(this));
                }).each(function () {
                    var $table = $(this);
                    var docData = "";

                    $hiddenTableElements = $table.find("tr, th, td").filter(":hidden");
                    checkCellVisibilty = $hiddenTableElements.length > 0;

                    rowIndex = 0;
                    colNames = GetColumnNames(this);
                    $hrows = $table.find("thead").first().find(defaults.theadSelector);
                    docData += "<Table>";

                    // Header
                    var cols = 0;
                    $hrows.each(function () {
                        trData = "";
                        ForEachVisibleCell(this,
                            "th,td",
                            rowIndex,
                            $hrows.length,
                            function (cell, row, col) {
                                if (cell !== null) {
                                    trData += '<Cell><Data ss:Type="String">' +
                                        parseString(cell, row, col) +
                                        "</Data></Cell>";
                                    cols++;
                                }
                            });
                        if (trData.length > 0)
                            docData += "<Row>" + trData + "</Row>";
                        rowIndex++;
                    });

                    // Row Vs Column, support multiple tbodys
                    $rows = [];
                    $table.find("tbody").each(function () {
                        $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                    });

                    //if (defaults.tfootSelector.length)
                    //    $rows.push.apply($rows, $table.find('tfoot').find(defaults.tfootSelector));

                    $($rows).each(function () {
                        trData = "";
                        ForEachVisibleCell(this,
                            "td,th",
                            rowIndex,
                            $hrows.length + $rows.length,
                            function (cell, row, col) {
                                if (cell !== null) {
                                    var type = "String";
                                    var style = "";
                                    var data = parseString(cell, row, col);

                                    if (jQuery.isNumeric(data) !== false) {
                                        type = "Number";
                                    } else {
                                        var number = parsePercent(data);
                                        if (number !== false) {
                                            data = number;
                                            type = "Number";
                                            style = ' ss:StyleID="pct1"';
                                        }
                                    }

                                    if (type !== "Number")
                                        data = data.replace(/\n/g, "<br>");

                                    trData += "<Cell" +
                                        style +
                                        '><Data ss:Type="' +
                                        type +
                                        '">' +
                                        data +
                                        "</Data></Cell>";
                                }
                            });
                        if (trData.length > 0)
                            docData += "<Row>" + trData + "</Row>";
                        rowIndex++;
                    });

                    docData += "</Table>";
                    docDatas.push(docData);

                    if (defaults.consoleLog === true)
                        console.log(docData);
                });

                var CreationDate = new Date().toISOString();
                var xmlssDocFile = '<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?> ' +
                    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" ' +
                    'xmlns:o="urn:schemas-microsoft-com:office:office" ' +
                    'xmlns:x="urn:schemas-microsoft-com:office:excel" ' +
                    'xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" ' +
                    'xmlns:html="http://www.w3.org/TR/REC-html40"> ' +
                    '<DocumentProperties xmlns="urn:schemas-microsoft-com:office:office"> ' +
                    "<Created>" +
                    CreationDate +
                    "</Created> " +
                    "</DocumentProperties> " +
                    '<OfficeDocumentSettings xmlns="urn:schemas-microsoft-com:office:office"> ' +
                    "<AllowPNG/> " +
                    "</OfficeDocumentSettings> " +
                    '<ExcelWorkbook xmlns="urn:schemas-microsoft-com:office:excel"> ' +
                    "<WindowHeight>9000</WindowHeight> " +
                    "<WindowWidth>13860</WindowWidth> " +
                    "<WindowTopX>0</WindowTopX> " +
                    "<WindowTopY>0</WindowTopY> " +
                    "<ProtectStructure>False</ProtectStructure> " +
                    "<ProtectWindows>False</ProtectWindows> " +
                    "</ExcelWorkbook> " +
                    "<Styles> " +
                    '<Style ss:ID="Default" ss:Name="Default"> ' +
                    '<Alignment ss:Vertical="Center"/> ' +
                    "<Borders/> " +
                    "<Font/> " +
                    "<Interior/> " +
                    "<NumberFormat/> " +
                    "<Protection/> " +
                    "</Style> " +
                    '<Style ss:ID="Normal" ss:Name="Normal"/> ' +
                    '<Style ss:ID="pct1"> ' +
                    '  <NumberFormat ss:Format="Percent"/> ' +
                    "</Style> " +
                    "</Styles>";

                for (var j = 0; j < docDatas.length; j++) {
                    var ssName = typeof defaults.worksheetName === "string"
                        ? defaults.worksheetName + " " + (j + 1)
                        : typeof defaults.worksheetName[j] !== "undefined"
                            ? defaults.worksheetName[j]
                            : "Table " + (j + 1);

                    xmlssDocFile += '<Worksheet ss:Name="' +
                        ssName +
                        '">' +
                        docDatas[j] +
                        "<WorksheetOptions/> " +
                        "</Worksheet>";
                }

                xmlssDocFile += "</Workbook>";

                if (defaults.consoleLog === true)
                    console.log(xmlssDocFile);

                if (defaults.outputMode === "string")
                    return xmlssDocFile;

                if (defaults.outputMode === "base64")
                    return base64encode(xmlssDocFile);

                try {
                    blob = new Blob([xmlssDocFile], { type: "application/xml;charset=utf-8" });
                    saveAs(blob, defaults.fileName + ".xml");
                } catch (e) {
                    downloadFile(defaults.fileName + ".xml",
                        "data:application/xml;charset=utf-8;base64,",
                        xmlssDocFile);
                }
            } else if (defaults.type == "excel" ||
                defaults.type == "xls" ||
                defaults.type == "word" ||
                defaults.type == "doc") {

                var MSDocType = (defaults.type == "excel" || defaults.type == "xls") ? "excel" : "word";
                var MSDocExt = (MSDocType == "excel") ? "xls" : "doc";
                var MSDocSchema = 'xmlns:x="urn:schemas-microsoft-com:office:' + MSDocType + '"';
                var docData = "";

                $(el).filter(function () {
                    return isVisible($(this));
                }).each(function () {
                    var $table = $(this);

                    $hiddenTableElements = $table.find("tr, th, td").filter(":hidden");
                    checkCellVisibilty = $hiddenTableElements.length > 0;

                    rowIndex = 0;
                    colNames = GetColumnNames(this);

                    // Header
                    docData += "<table><thead>";
                    $hrows = $table.find("thead").first().find(defaults.theadSelector);
                    $hrows.each(function () {
                        trData = "";
                        ForEachVisibleCell(this,
                            "th,td",
                            rowIndex,
                            $hrows.length,
                            function (cell, row, col) {
                                if (cell !== null) {
                                    var thstyle = "";
                                    trData += "<th";
                                    for (var styles in defaults.excelstyles) {
                                        if (defaults.excelstyles.hasOwnProperty(styles)) {
                                            var thcss = $(cell).css(defaults.excelstyles[styles]);
                                            if (thcss !== "" &&
                                                thcss != "0px none rgb(0, 0, 0)" &&
                                                thcss != "rgba(0, 0, 0, 0)") {
                                                thstyle += (thstyle === "") ? 'style="' : ";";
                                                thstyle += defaults.excelstyles[styles] + ":" + thcss;
                                            }
                                        }
                                    }
                                    if (thstyle !== "")
                                        trData += " " + thstyle + '"';
                                    if ($(cell).is("[colspan]"))
                                        trData += ' colspan="' + $(cell).attr("colspan") + '"';
                                    if ($(cell).is("[rowspan]"))
                                        trData += ' rowspan="' + $(cell).attr("rowspan") + '"';
                                    trData += ">" + parseString(cell, row, col) + "</th>";
                                }
                            });
                        if (trData.length > 0)
                            docData += "<tr>" + trData + "</tr>";
                        rowIndex++;
                    });

                    docData += "</thead><tbody>";
                    // Row Vs Column, support multiple tbodys
                    $table.find("tbody").each(function () {
                        $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                    });
                    if (defaults.tfootSelector.length)
                        $rows.push.apply($rows, $table.find("tfoot").find(defaults.tfootSelector));

                    $($rows).each(function () {
                        var $row = $(this);
                        trData = "";
                        ForEachVisibleCell(this,
                            "td,th",
                            rowIndex,
                            $hrows.length + $rows.length,
                            function (cell, row, col) {
                                if (cell !== null) {
                                    var tdvalue = parseString(cell, row, col);
                                    var tdstyle = "";
                                    var tdcss = $(cell).data("tableexport-msonumberformat");

                                    if (typeof tdcss == "undefined" && typeof defaults.onMsoNumberFormat === "function")
                                        tdcss = defaults.onMsoNumberFormat(cell, row, col);

                                    if (typeof tdcss != "undefined" && tdcss !== "")
                                        tdstyle = 'style="mso-number-format:\'' + tdcss + "'";

                                    for (var cssStyle in defaults.excelstyles) {
                                        if (defaults.excelstyles.hasOwnProperty(cssStyle)) {
                                            tdcss = $(cell).css(defaults.excelstyles[cssStyle]);
                                            if (tdcss === "")
                                                tdcss = $row.css(defaults.excelstyles[cssStyle]);

                                            if (tdcss !== "" &&
                                                tdcss != "0px none rgb(0, 0, 0)" &&
                                                tdcss != "rgba(0, 0, 0, 0)") {
                                                tdstyle += (tdstyle === "") ? 'style="' : ";";
                                                tdstyle += defaults.excelstyles[cssStyle] + ":" + tdcss;
                                            }
                                        }
                                    }
                                    trData += "<td";
                                    if (tdstyle !== "")
                                        trData += " " + tdstyle + '"';
                                    if ($(cell).is("[colspan]"))
                                        trData += ' colspan="' + $(cell).attr("colspan") + '"';
                                    if ($(cell).is("[rowspan]"))
                                        trData += ' rowspan="' + $(cell).attr("rowspan") + '"';

                                    if (typeof tdvalue === "string" && tdvalue != "")
                                        tdvalue = tdvalue.replace(/\n/g, "<br>");

                                    trData += ">" + tdvalue + "</td>";
                                }
                            });
                        if (trData.length > 0)
                            docData += "<tr>" + trData + "</tr>";
                        rowIndex++;
                    });

                    if (defaults.displayTableName)
                        docData += "<tr><td></td></tr><tr><td></td></tr><tr><td>" +
                            parseString($("<p>" + defaults.tableName + "</p>")) +
                            "</td></tr>";

                    docData += "</tbody></table>";

                    if (defaults.consoleLog === true)
                        console.log(docData);
                });

                //noinspection XmlUnusedNamespaceDeclaration
                var docFile = '<html xmlns:o="urn:schemas-microsoft-com:office:office" ' +
                    MSDocSchema +
                    ' xmlns="http://www.w3.org/TR/REC-html40">';
                docFile += '<meta http-equiv="content-type" content="application/vnd.ms-' +
                    MSDocType +
                    '; charset=UTF-8">';
                docFile += "<head>";
                if (MSDocType === "excel") {
                    docFile += "<!--[if gte mso 9]>";
                    docFile += "<xml>";
                    docFile += "<x:ExcelWorkbook>";
                    docFile += "<x:ExcelWorksheets>";
                    docFile += "<x:ExcelWorksheet>";
                    docFile += "<x:Name>";
                    docFile += defaults.worksheetName;
                    docFile += "</x:Name>";
                    docFile += "<x:WorksheetOptions>";
                    docFile += "<x:DisplayGridlines/>";
                    docFile += "</x:WorksheetOptions>";
                    docFile += "</x:ExcelWorksheet>";
                    docFile += "</x:ExcelWorksheets>";
                    docFile += "</x:ExcelWorkbook>";
                    docFile += "</xml>";
                    docFile += "<![endif]-->";
                }
                docFile += "<style>br {mso-data-placement:same-cell;}</style>";
                docFile += "</head>";
                docFile += "<body>";
                docFile += docData;
                docFile += "</body>";
                docFile += "</html>";

                console.log(docFile);

                if (defaults.outputMode === "string")
                    return docFile;

                if (defaults.outputMode === "base64")
                    return base64encode(docFile);

                try {
                    blob = new Blob([docFile], { type: "application/vnd.ms-" + defaults.type });
                    saveAs(blob, defaults.fileName + "." + MSDocExt);
                } catch (e) {
                    downloadFile(defaults.fileName + "." + MSDocExt,
                        "data:application/vnd.ms-" + MSDocType + ";base64,",
                        docFile);
                }

            } else if (defaults.type == "xlsx") {

                var data = [];
                var ranges = [];
                rowIndex = 0;

                $rows = $(el).find("thead").first().find(defaults.theadSelector);
                $(el).find("tbody").each(function () {
                    $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                });
                if (defaults.tfootSelector.length)
                    $rows.push.apply($rows, $(el).find("tfoot").find(defaults.tfootSelector));

                $($rows).each(function () {
                    var cols = [];
                    ForEachVisibleCell(this,
                        "th,td",
                        rowIndex,
                        $rows.length,
                        function (cell, row, col) {
                            if (typeof cell !== "undefined" && cell !== null) {

                                var cellValue = parseString(cell, row, col);

                                var colspan = parseInt(cell.getAttribute("colspan"));
                                var rowspan = parseInt(cell.getAttribute("rowspan"));

                                // Skip ranges
                                ranges.forEach(function (range) {
                                    if (rowIndex >= range.s.r &&
                                        rowIndex <= range.e.r &&
                                        cols.length >= range.s.c &&
                                        cols.length <= range.e.c) {
                                        for (var i = 0; i <= range.e.c - range.s.c; ++i)
                                            cols.push(null);
                                    }
                                });

                                // Handle Row Span
                                if (rowspan || colspan) {
                                    rowspan = rowspan || 1;
                                    colspan = colspan || 1;
                                    ranges.push({
                                        s: { r: rowIndex, c: cols.length },
                                        e: { r: rowIndex + rowspan - 1, c: cols.length + colspan - 1 }
                                    });
                                }

                                // Handle Value
                                if (typeof defaults.onCellData !== "function") {

                                    // Type conversion
                                    if (cellValue !== "" && cellValue == +cellValue)
                                        cellValue = +cellValue;
                                }
                                cols.push(cellValue !== "" ? cellValue : null);

                                // Handle Colspan
                                if (colspan)
                                    for (var k = 0; k < colspan - 1; ++k)
                                        cols.push(null);
                            }
                        });
                    data.push(cols);
                    rowIndex++;
                });

                //noinspection JSPotentiallyInvalidConstructorUsage
                var wb = new jx_Workbook(),
                    ws = jx_createSheet(data);

                // add ranges to worksheet
                ws["!merges"] = ranges;

                // add worksheet to workbook
                wb.SheetNames.push(defaults.worksheetName);
                wb.Sheets[defaults.worksheetName] = ws;

                var wbout = XLSX.write(wb, { bookType: defaults.type, bookSST: false, type: "binary" });

                try {
                    blob = new Blob([jx_s2ab(wbout)],
                        { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8" });
                    saveAs(blob, defaults.fileName + "." + defaults.type);
                } catch (e) {
                    downloadFile(defaults.fileName + "." + defaults.type,
                        "data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8,",
                        jx_s2ab(wbout));
                }

            } else if (defaults.type == "png") {
                //html2canvas($(el)[0], {
                //  onrendered: function (canvas) {
                html2canvas($(el)[0]).then(
                    function (canvas) {

                        var image = canvas.toDataURL();
                        var byteString = atob(image.substring(22)); // remove data stuff
                        var buffer = new ArrayBuffer(byteString.length);
                        var intArray = new Uint8Array(buffer);

                        for (var i = 0; i < byteString.length; i++)
                            intArray[i] = byteString.charCodeAt(i);


                        if (defaults.outputMode === "string")
                            return byteString;

                        if (defaults.outputMode === "base64")
                            return base64encode(image);

                        if (defaults.outputMode === "window") {
                            window.open(image);
                            return;
                        }

                        try {
                            blob = new Blob([buffer], { type: "image/png" });
                            saveAs(blob, defaults.fileName + ".png");
                        } catch (e) {
                            downloadFile(defaults.fileName + ".png", "data:image/png,", blob);
                        }
                        //}
                    });

            } else if (defaults.type == "pdf") {

                if (defaults.pdfmake.enabled === true) {
                    // pdf output using pdfmake
                    // https://github.com/bpampuch/pdfmake

                    var widths = [];
                    var body = [];
                    rowIndex = 0;

                    var CollectPdfmakeData = function ($rows, colselector, length) {
                        var rlength = 0;

                        $($rows).each(function () {
                            var r = [];

                            ForEachVisibleCell(this,
                                colselector,
                                rowIndex,
                                length,
                                function (cell, row, col) {
                                    if (typeof cell !== "undefined" && cell !== null) {

                                        var colspan = parseInt(cell.getAttribute("colspan"));
                                        var rowspan = parseInt(cell.getAttribute("rowspan"));

                                        var cellValue = parseString(cell, row, col) || " ";

                                        if (colspan > 1 || rowspan > 1) {
                                            colspan = colspan || 1;
                                            rowspan = rowspan || 1;
                                            r.push({ colSpan: colspan, rowSpan: rowspan, text: cellValue });
                                        } else
                                            r.push(cellValue);
                                    } else
                                        r.push(" ");
                                });

                            if (r.length)
                                body.push(r);

                            if (rlength < r.length)
                                rlength = r.length;

                            rowIndex++;
                        });

                        return rlength;
                    };

                    $hrows = $(this).find("thead").first().find(defaults.theadSelector);

                    var colcount = CollectPdfmakeData($hrows, "th,td", $hrows.length);

                    for (var i = widths.length; i < colcount; i++)
                        widths.push("*");

                    $(this).find("tbody").each(function () {
                        $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                    });
                    if (defaults.tfootSelector.length)
                        $rows.push.apply($rows, $(this).find("tfoot").find(defaults.tfootSelector));

                    CollectPdfmakeData($rows, "th,td", $hrows.length + $rows.length);

                    var docDefinition = {
                        content: [
                            {
                                table: {
                                    headerRows: $hrows.length,
                                    widths: widths,
                                    body: body
                                }
                            }
                        ]
                    };

                    $.extend(true, docDefinition, defaults.pdfmake.docDefinition);

                    pdfMake.fonts = {
                        Roboto: {
                            normal: "Roboto-Regular.ttf",
                            bold: "Roboto-Medium.ttf",
                            italics: "Roboto-Italic.ttf",
                            bolditalics: "Roboto-MediumItalic.ttf"
                        }
                    };

                    $.extend(true, pdfMake.fonts, defaults.pdfmake.fonts);

                    pdfMake.createPdf(docDefinition).getBuffer(function (buffer) {

                        try {
                            var blob = new Blob([buffer], { type: "application/pdf" });
                            saveAs(blob, defaults.fileName + ".pdf");
                        } catch (e) {
                            downloadFile(defaults.fileName + ".pdf",
                                "data:application/pdf;base64,",
                                buffer);
                        }
                    });

                } else if (defaults.jspdf.autotable === false) {
                    // pdf output using jsPDF's core html support

                    var addHtmlOptions = {
                        dim: {
                            w: getPropertyUnitValue($(el).first().get(0), "width", "mm"),
                            h: getPropertyUnitValue($(el).first().get(0), "height", "mm")
                        },
                        pagesplit: false
                    };

                    var doc = new jsPDF(defaults.jspdf.orientation, defaults.jspdf.unit, defaults.jspdf.format);
                    doc.addHTML($(el).first(),
                        defaults.jspdf.margins.left,
                        defaults.jspdf.margins.top,
                        addHtmlOptions,
                        function () {
                            jsPdfOutput(doc, false);
                        });
                    //delete doc;
                } else {
                    // pdf output using jsPDF AutoTable plugin
                    // https://github.com/simonbengtsson/jsPDF-AutoTable

                    var teOptions = defaults.jspdf.autotable.tableExport;

                    // When setting jspdf.format to 'bestfit' tableExport tries to choose
                    // the minimum required paper format and orientation in which the table
                    // (or tables in multitable mode) completely fits without column adjustment
                    if (typeof defaults.jspdf.format === "string" &&
                        defaults.jspdf.format.toLowerCase() === "bestfit") {
                        var pageFormats = {
                            'a0': [2383.94, 3370.39],
                            'a1': [1683.78, 2383.94],
                            'a2': [1190.55, 1683.78],
                            'a3': [841.89, 1190.55],
                            'a4': [595.28, 841.89]
                        };
                        var rk = "", ro = "";
                        var mw = 0;

                        $(el).each(function () {
                            if (isVisible($(this))) {
                                var w = getPropertyUnitValue($(this).get(0), "width", "pt");

                                if (w > mw) {
                                    if (w > pageFormats.a0[0]) {
                                        rk = "a0";
                                        ro = "l";
                                    }
                                    for (var key in pageFormats) {
                                        if (pageFormats.hasOwnProperty(key)) {
                                            if (pageFormats[key][1] > w) {
                                                rk = key;
                                                ro = "l";
                                                if (pageFormats[key][0] > w)
                                                    ro = "p";
                                            }
                                        }
                                    }
                                    mw = w;
                                }
                            }
                        });
                        defaults.jspdf.format = (rk === "" ? "a4" : rk);
                        defaults.jspdf.orientation = (ro === "" ? "w" : ro);
                    }

                    // The jsPDF doc object is stored in defaults.jspdf.autotable.tableExport,
                    // thus it can be accessed from any callback function
                    if (teOptions.doc == null) {
                        teOptions.doc = new jsPDF(defaults.jspdf.orientation,
                            defaults.jspdf.unit,
                            defaults.jspdf.format);

                        if (typeof defaults.jspdf.onDocCreated === "function")
                            defaults.jspdf.onDocCreated(teOptions.doc);
                    }

                    if (teOptions.outputImages === true)
                        teOptions.images = {};

                    if (typeof teOptions.images != "undefined") {
                        $(el).filter(function () {
                            return isVisible($(this));
                        }).each(function () {
                            var rowCount = 0;

                            $hiddenTableElements = $(this).find("tr, th, td").filter(":hidden");
                            checkCellVisibilty = $hiddenTableElements.length > 0;

                            $hrows = $(this).find("thead").find(defaults.theadSelector);
                            $(this).find("tbody").each(function () {
                                $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                            });
                            if (defaults.tfootSelector.length)
                                $rows.push.apply($rows, $(this).find("tfoot").find(defaults.tfootSelector));

                            $($rows).each(function () {
                                ForEachVisibleCell(this,
                                    "td,th",
                                    $hrows.length + rowCount,
                                    $hrows.length + $rows.length,
                                    function (cell) {
                                        if (typeof cell !== "undefined" && cell !== null) {
                                            var kids = $(cell).children();
                                            if (typeof kids != "undefined" && kids.length > 0)
                                                collectImages(cell, kids, teOptions);
                                        }
                                    });
                                rowCount++;
                            });
                        });

                        $hrows = [];
                        $rows = [];
                    }

                    loadImages(teOptions,
                        function () {
                            $(el).filter(function () {
                                return isVisible($(this));
                            }).each(function () {
                                var colKey;
                                var rowIndex = 0;

                                $hiddenTableElements = $(this).find("tr, th, td").filter(":hidden");
                                checkCellVisibilty = $hiddenTableElements.length > 0;

                                colNames = GetColumnNames(this);

                                teOptions.columns = [];
                                teOptions.rows = [];
                                teOptions.rowoptions = {};

                                // onTable: optional callback function for every matching table that can be used
                                // to modify the tableExport options or to skip the output of a particular table
                                // if the table selector targets multiple tables
                                if (typeof teOptions.onTable === "function")
                                    if (teOptions.onTable($(this), defaults) === false)
                                        return true; // continue to next iteration step (table)

                                // each table works with an own copy of AutoTable options
                                defaults.jspdf.autotable.tableExport = null; // avoid deep recursion error
                                var atOptions = $.extend(true, {}, defaults.jspdf.autotable);
                                defaults.jspdf.autotable.tableExport = teOptions;

                                atOptions.margin = {};
                                $.extend(true, atOptions.margin, defaults.jspdf.margins);
                                atOptions.tableExport = teOptions;

                                // Fix jsPDF Autotable's row height calculation
                                if (typeof atOptions.beforePageContent !== "function") {
                                    atOptions.beforePageContent = function (data) {
                                        if (data.pageCount == 1) {
                                            var all = data.table.rows.concat(data.table.headerRow);
                                            all.forEach(function (row) {
                                                if (row.height > 0) {
                                                    row.height += (2 - FONT_ROW_RATIO) / 2 * row.styles.fontSize;
                                                    data.table.height += (2 - FONT_ROW_RATIO) / 2 * row.styles.fontSize;
                                                }
                                            });
                                        }
                                    };
                                }

                                if (typeof atOptions.createdHeaderCell !== "function") {
                                    // apply some original css styles to pdf header cells
                                    atOptions.createdHeaderCell = function (cell, data) {

                                        // jsPDF AutoTable plugin v2.0.14 fix: each cell needs its own styles object
                                        cell.styles = $.extend({}, data.row.styles);

                                        if (typeof teOptions.columns[data.column.dataKey] != "undefined") {
                                            var col = teOptions.columns[data.column.dataKey];

                                            if (typeof col.rect != "undefined") {
                                                var rh;

                                                cell.contentWidth = col.rect.width;

                                                if (typeof teOptions.heightRatio == "undefined" ||
                                                    teOptions.heightRatio === 0) {
                                                    if (data.row.raw[data.column.dataKey].rowspan)
                                                        rh = data.row.raw[data.column.dataKey].rect.height /
                                                            data.row.raw[data.column.dataKey].rowspan;
                                                    else
                                                        rh = data.row.raw[data.column.dataKey].rect.height;

                                                    teOptions.heightRatio = cell.styles.rowHeight / rh;
                                                }

                                                rh = data.row.raw[data.column.dataKey].rect.height *
                                                    teOptions.heightRatio;
                                                if (rh > cell.styles.rowHeight)
                                                    cell.styles.rowHeight = rh;
                                            }

                                            if (typeof col.style != "undefined" && col.style.hidden !== true) {
                                                cell.styles.halign = col.style.align;
                                                if (atOptions.styles.fillColor === "inherit")
                                                    cell.styles.fillColor = col.style.bcolor;
                                                if (atOptions.styles.textColor === "inherit")
                                                    cell.styles.textColor = col.style.color;
                                                if (atOptions.styles.fontStyle === "inherit")
                                                    cell.styles.fontStyle = col.style.fstyle;
                                            }
                                        }
                                    };
                                }

                                if (typeof atOptions.createdCell !== "function") {
                                    // apply some original css styles to pdf table cells
                                    atOptions.createdCell = function (cell, data) {
                                        var rowopt = teOptions.rowoptions[data.row.index + ":" + data.column.dataKey];

                                        if (typeof rowopt != "undefined" &&
                                            typeof rowopt.style != "undefined" &&
                                            rowopt.style.hidden !== true) {
                                            cell.styles.halign = rowopt.style.align;
                                            if (atOptions.styles.fillColor === "inherit")
                                                cell.styles.fillColor = rowopt.style.bcolor;
                                            if (atOptions.styles.textColor === "inherit")
                                                cell.styles.textColor = rowopt.style.color;
                                            if (atOptions.styles.fontStyle === "inherit")
                                                cell.styles.fontStyle = rowopt.style.fstyle;
                                        }
                                    };
                                }

                                if (typeof atOptions.drawHeaderCell !== "function") {
                                    atOptions.drawHeaderCell = function (cell, data) {
                                        var colopt = teOptions.columns[data.column.dataKey];

                                        if ((colopt.style.hasOwnProperty("hidden") !== true ||
                                            colopt.style.hidden !== true) &&
                                            colopt.rowIndex >= 0)
                                            return prepareAutoTableText(cell, data, colopt);
                                        else
                                            return false; // cell is hidden
                                    };
                                }

                                if (typeof atOptions.drawCell !== "function") {
                                    atOptions.drawCell = function (cell, data) {
                                        var rowopt = teOptions.rowoptions[data.row.index + ":" + data.column.dataKey];
                                        if (prepareAutoTableText(cell, data, rowopt)) {

                                            teOptions.doc.rect(cell.x,
                                                cell.y,
                                                cell.width,
                                                cell.height,
                                                cell.styles.fillStyle);

                                            if (typeof rowopt != "undefined" &&
                                                typeof rowopt.kids != "undefined" &&
                                                rowopt.kids.length > 0) {

                                                var dh = cell.height / rowopt.rect.height;
                                                if (dh > teOptions.dh || typeof teOptions.dh == "undefined")
                                                    teOptions.dh = dh;
                                                teOptions.dw = cell.width / rowopt.rect.width;

                                                var y = cell.textPos.y;
                                                drawAutotableElements(cell, rowopt.kids, teOptions);
                                                cell.textPos.y = y;
                                                drawAutotableText(cell, rowopt.kids, teOptions);
                                            } else
                                                drawAutotableText(cell, {}, teOptions);
                                        }
                                        return false;
                                    };
                                }

                                // collect header and data rows
                                teOptions.headerrows = [];
                                $hrows = $(this).find("thead").find(defaults.theadSelector);
                                $hrows.each(function () {
                                    colKey = 0;

                                    teOptions.headerrows[rowIndex] = [];

                                    ForEachVisibleCell(this,
                                        "th,td",
                                        rowIndex,
                                        $hrows.length,
                                        function (cell, row, col) {
                                            var obj = getCellStyles(cell);
                                            obj.title = parseString(cell, row, col);
                                            obj.key = colKey++;
                                            obj.rowIndex = rowIndex;
                                            teOptions.headerrows[rowIndex].push(obj);
                                        });
                                    rowIndex++;
                                });

                                if (rowIndex > 0) {
                                    // iterate through last row
                                    var lastrow = rowIndex - 1;
                                    while (lastrow >= 0) {
                                        $.each(teOptions.headerrows[lastrow],
                                            function () {
                                                var obj = this;

                                                if (lastrow > 0 && this.rect === null)
                                                    obj = teOptions.headerrows[lastrow - 1][this.key];

                                                if (obj !== null &&
                                                    obj.rowIndex >= 0 &&
                                                    (obj.style.hasOwnProperty("hidden") !== true ||
                                                        obj.style.hidden !== true))
                                                    teOptions.columns.push(obj);
                                            });

                                        lastrow = (teOptions.columns.length > 0) ? -1 : lastrow - 1;
                                    }
                                }

                                var rowCount = 0;
                                $rows = [];
                                $(this).find("tbody").each(function () {
                                    $rows.push.apply($rows, $(this).find(defaults.tbodySelector));
                                });
                                if (defaults.tfootSelector.length)
                                    $rows.push.apply($rows, $(this).find("tfoot").find(defaults.tfootSelector));
                                $($rows).each(function () {
                                    var rowData = [];
                                    colKey = 0;

                                    ForEachVisibleCell(this,
                                        "td,th",
                                        rowIndex,
                                        $hrows.length + $rows.length,
                                        function (cell, row, col) {
                                            var obj;

                                            if (typeof teOptions.columns[colKey] === "undefined") {
                                                // jsPDF-Autotable needs columns. Thus define hidden ones for tables without thead
                                                obj = {
                                                    title: "",
                                                    key: colKey,
                                                    style: {
                                                        hidden: true
                                                    }
                                                };
                                                teOptions.columns.push(obj);
                                            }
                                            if (typeof cell !== "undefined" && cell !== null) {
                                                obj = getCellStyles(cell);
                                                obj.kids = $(cell).children();
                                                teOptions.rowoptions[rowCount + ":" + colKey++] = obj;
                                            } else {
                                                obj = $.extend(true,
                                                    {},
                                                    teOptions.rowoptions[rowCount + ":" + (colKey - 1)]);
                                                obj.colspan = -1;
                                                teOptions.rowoptions[rowCount + ":" + colKey++] = obj;
                                            }

                                            rowData.push(parseString(cell, row, col));
                                        });
                                    if (rowData.length) {
                                        teOptions.rows.push(rowData);
                                        rowCount++;
                                    }
                                    rowIndex++;
                                });

                                // onBeforeAutotable: optional callback function before calling
                                // jsPDF AutoTable that can be used to modify the AutoTable options
                                if (typeof teOptions.onBeforeAutotable === "function")
                                    teOptions.onBeforeAutotable($(this), teOptions.columns, teOptions.rows, atOptions);

                                teOptions.doc.autoTable(teOptions.columns, teOptions.rows, atOptions);

                                // onAfterAutotable: optional callback function after returning
                                // from jsPDF AutoTable that can be used to modify the AutoTable options
                                if (typeof teOptions.onAfterAutotable === "function")
                                    teOptions.onAfterAutotable($(this), atOptions);

                                // set the start position for the next table (in case there is one)
                                defaults.jspdf.autotable.startY =
                                    teOptions.doc.autoTableEndPosY() + atOptions.margin.top;

                            });

                            jsPdfOutput(teOptions.doc,
                                (typeof teOptions.images != "undefined" &&
                                    jQuery.isEmptyObject(teOptions.images) === false));

                            if (typeof teOptions.headerrows != "undefined")
                                teOptions.headerrows.length = 0;
                            if (typeof teOptions.columns != "undefined")
                                teOptions.columns.length = 0;
                            if (typeof teOptions.rows != "undefined")
                                teOptions.rows.length = 0;
                            delete teOptions.doc;
                            teOptions.doc = null;
                        });
                }
            }

            /*
            function FindColObject (objects, colIndex, rowIndex) {
              var result = null;
              $.each(objects, function () {
                if ( this.rowIndex == rowIndex && this.key == colIndex ) {
                  result = this;
                  return false;
                }
              });
              return result;
            }
            */

            function GetColumnNames(table) {
                var result = [];
                $(table).find("thead").first().find("th").each(function (index, el) {
                    if ($(el).attr("data-field") !== undefined)
                        result[index] = $(el).attr("data-field");
                    else
                        result[index] = index.toString();
                });
                return result;
            }

            function isVisible($element) {
                var isCell = typeof $element[0].cellIndex !== "undefined";
                var isRow = typeof $element[0].rowIndex !== "undefined";
                var isElementVisible = (isCell || isRow) ? isTableElementVisible($element) : $element.is(":visible");
                var tableexportDisplay = $element.data("tableexport-display");

                if (isCell && tableexportDisplay != "none" && tableexportDisplay != "always") {
                    $element = $($element[0].parentNode);
                    isRow = typeof $element[0].rowIndex !== "undefined";
                    tableexportDisplay = $element.data("tableexport-display");
                }
                if (isRow && tableexportDisplay != "none" && tableexportDisplay != "always") {
                    tableexportDisplay = $element.closest("table").data("tableexport-display");
                }

                return tableexportDisplay !== "none" && (isElementVisible == true || tableexportDisplay == "always");
            }

            function isTableElementVisible($element) {
                var hiddenEls = [];

                if (checkCellVisibilty) {
                    hiddenEls = $hiddenTableElements.filter(function () {
                        var found = false;

                        if (this.nodeType == $element[0].nodeType) {
                            if (typeof this.rowIndex !== "undefined" && this.rowIndex == $element[0].rowIndex)
                                found = true;
                            else if (typeof this.cellIndex !== "undefined" &&
                                this.cellIndex == $element[0].cellIndex &&
                                typeof this.parentNode.rowIndex !== "undefined" &&
                                typeof $element[0].parentNode.rowIndex !== "undefined" &&
                                this.parentNode.rowIndex == $element[0].parentNode.rowIndex)
                                found = true;
                        }
                        return found;
                    });
                }
                return (checkCellVisibilty == false || hiddenEls.length == 0);
            }

            function isColumnIgnored($cell, rowLength, colIndex) {
                var result = false;

                if (isVisible($cell)) {
                    if (defaults.ignoreColumn.length > 0) {
                        if ($.inArray(colIndex, defaults.ignoreColumn) != -1 ||
                            $.inArray(colIndex - rowLength, defaults.ignoreColumn) != -1 ||
                            (colNames.length > colIndex &&
                                typeof colNames[colIndex] != "undefined" &&
                                $.inArray(colNames[colIndex], defaults.ignoreColumn) != -1))
                            result = true;
                    }
                } else
                    result = true;

                return result;
            }

            function ForEachVisibleCell(tableRow, selector, rowIndex, rowCount, cellcallback) {
                if (typeof (cellcallback) === "function") {
                    var ignoreRow = false;

                    if (typeof defaults.onIgnoreRow === "function")
                        ignoreRow = defaults.onIgnoreRow($(tableRow), rowIndex);

                    if (ignoreRow === false &&
                        $.inArray(rowIndex, defaults.ignoreRow) == -1 &&
                        $.inArray(rowIndex - rowCount, defaults.ignoreRow) == -1 &&
                        isVisible($(tableRow))) {

                        var $cells = $(tableRow).find(selector);
                        var rowColspan = 0;

                        $cells.each(function (colIndex) {
                            var $cell = $(this);
                            var c, Colspan = 1;
                            var r, Rowspan = 1;
                            var cellCount = $cells.length;

                            // handle rowspans from previous rows
                            if (typeof rowspans[rowIndex] != "undefined" && rowspans[rowIndex].length > 0) {
                                var colCount = colIndex;
                                for (c = 0; c <= colCount; c++) {
                                    if (typeof rowspans[rowIndex][c] != "undefined") {
                                        if (isColumnIgnored($cell, cellCount, colIndex + rowColspan) === false)
                                            cellcallback(null, rowIndex, c);
                                        delete rowspans[rowIndex][c];
                                        colCount++;
                                    }
                                }
                                colIndex += rowspans[rowIndex].length;
                                cellCount += rowspans[rowIndex].length;
                            }

                            if ($cell.is("[colspan]")) {
                                Colspan = parseInt($cell.attr("colspan")) || 1;

                                rowColspan += Colspan > 0 ? Colspan - 1 : 0;
                            } else if ($cell.is("[rowspan]"))
                                Rowspan = parseInt($cell.attr("rowspan")) || 1;

                            if (isColumnIgnored($cell, cellCount, colIndex + rowColspan) === false) {
                                // output content of current cell
                                cellcallback(this, rowIndex, colIndex);

                                // handle colspan of current cell
                                for (c = 1; c < Colspan; c++)
                                    cellcallback(null, rowIndex, colIndex + c);
                            }

                            // store rowspan for following rows
                            if (Rowspan > 1) {
                                for (r = 1; r < Rowspan; r++) {
                                    if (typeof rowspans[rowIndex + r] == "undefined")
                                        rowspans[rowIndex + r] = [];

                                    rowspans[rowIndex + r][colIndex + rowColspan] = "";

                                    for (c = 1; c < Colspan; c++)
                                        rowspans[rowIndex + r][colIndex + rowColspan - c] = "";
                                }
                            }
                        });

                        // handle rowspans from previous rows
                        if (typeof rowspans[rowIndex] != "undefined" && rowspans[rowIndex].length > 0) {
                            for (var c = 0; c <= rowspans[rowIndex].length; c++) {
                                if (typeof rowspans[rowIndex][c] != "undefined") {
                                    cellcallback(null, rowIndex, c);
                                    delete rowspans[rowIndex][c];
                                }
                            }
                        }
                    }
                }
            }

            function jsPdfOutput(doc, hasimages) {
                if (defaults.consoleLog === true)
                    if (defaults.outputMode === "string")
                        return doc.output();

                if (defaults.outputMode === "base64")
                    return base64encode(doc.output());

                if (defaults.outputMode === "window") {
                    window.open(URL.createObjectURL(doc.output("blob")));
                    return;
                }

                try {
                    var blob = doc.output("blob");
                    saveAs(blob, defaults.fileName + ".pdf");
                } catch (e) {
                    downloadFile(defaults.fileName + ".pdf",
                        "data:application/pdf" + (hasimages ? "" : ";base64") + ",",
                        hasimages ? doc.output("blob") : doc.output());
                }
            }

            function prepareAutoTableText(cell, data, cellopt) {
                var cs = 0;
                if (typeof cellopt != "undefined")
                    cs = cellopt.colspan;

                if (cs >= 0) {
                    // colspan handling
                    var cellWidth = cell.width;
                    var textPosX = cell.textPos.x;
                    var i = data.table.columns.indexOf(data.column);

                    for (var c = 1; c < cs; c++) {
                        var column = data.table.columns[i + c];
                        cellWidth += column.width;
                    }

                    if (cs > 1) {
                        if (cell.styles.halign === "right")
                            textPosX = cell.textPos.x + cellWidth - cell.width;
                        else if (cell.styles.halign === "center")
                            textPosX = cell.textPos.x + (cellWidth - cell.width) / 2;
                    }

                    cell.width = cellWidth;
                    cell.textPos.x = textPosX;

                    if (typeof cellopt != "undefined" && cellopt.rowspan > 1)
                        cell.height = cell.height * cellopt.rowspan;

                    // fix jsPDF's calculation of text position
                    if (cell.styles.valign === "middle" || cell.styles.valign === "bottom") {
                        var splittedText = typeof cell.text === "string" ? cell.text.split(/\r\n|\r|\n/g) : cell.text;
                        var lineCount = splittedText.length || 1;
                        if (lineCount > 2)
                            cell.textPos.y -= ((2 - FONT_ROW_RATIO) / 2 * data.row.styles.fontSize) *
                                (lineCount - 2) /
                                3;
                    }
                    return true;
                } else
                    return false; // cell is hidden (colspan = -1), don't draw it
            }

            function collectImages(cell, elements, teOptions) {
                if (typeof teOptions.images != "undefined") {
                    elements.each(function () {
                        var kids = $(this).children();

                        if ($(this).is("img")) {
                            var hash = strHashCode(this.src);

                            teOptions.images[hash] = {
                                url: this.src,
                                src: this.src
                            };
                        }

                        if (typeof kids != "undefined" && kids.length > 0)
                            collectImages(cell, kids, teOptions);
                    });
                }
            }

            function loadImages(teOptions, callback) {
                var i;
                var imageCount = 0;
                var x = 0;

                function done() {
                    callback(imageCount);
                }

                function loadImage(image) {
                    if (!image.url)
                        return;
                    var img = new Image();
                    imageCount = ++x;
                    img.crossOrigin = "Anonymous";
                    img.onerror = img.onload = function () {
                        if (img.complete) {

                            if (img.src.indexOf("data:image/") === 0) {
                                img.width = image.width || img.width || 0;
                                img.height = image.height || img.height || 0;
                            }

                            if (img.width + img.height) {
                                var canvas = document.createElement("canvas");
                                var ctx = canvas.getContext("2d");

                                canvas.width = img.width;
                                canvas.height = img.height;
                                ctx.drawImage(img, 0, 0);

                                image.src = canvas.toDataURL("image/jpeg");
                            }
                        }
                        if (!--x)
                            done();
                    };
                    img.src = image.url;
                }

                if (typeof teOptions.images != "undefined") {
                    for (i in teOptions.images)
                        if (teOptions.images.hasOwnProperty(i))
                            loadImage(teOptions.images[i]);
                }

                return x || done();
            }

            function drawAutotableElements(cell, elements, teOptions) {
                elements.each(function () {
                    var kids = $(this).children();
                    var uy = 0;

                    if ($(this).is("div")) {
                        var bcolor = rgb2array(getStyle(this, "background-color"), [255, 255, 255]);
                        var lcolor = rgb2array(getStyle(this, "border-top-color"), [0, 0, 0]);
                        var lwidth = getPropertyUnitValue(this, "border-top-width", defaults.jspdf.unit);

                        var r = this.getBoundingClientRect();
                        var ux = this.offsetLeft * teOptions.dw;
                        uy = this.offsetTop * teOptions.dh;
                        var uw = r.width * teOptions.dw;
                        var uh = r.height * teOptions.dh;

                        teOptions.doc.setDrawColor.apply(undefined, lcolor);
                        teOptions.doc.setFillColor.apply(undefined, bcolor);
                        teOptions.doc.setLineWidth(lwidth);
                        teOptions.doc.rect(cell.x + ux, cell.y + uy, uw, uh, lwidth ? "FD" : "F");
                    } else if ($(this).is("img")) {
                        if (typeof teOptions.images != "undefined") {
                            var hash = strHashCode(this.src);
                            var image = teOptions.images[hash];

                            if (typeof image != "undefined") {

                                var arCell = cell.width / cell.height;
                                var arImg = this.width / this.height;
                                var imgWidth = cell.width;
                                var imgHeight = cell.height;
                                var px2pt = 0.264583 * 72 / 25.4;

                                if (arImg <= arCell) {
                                    imgHeight = Math.min(cell.height, this.height);
                                    imgWidth = this.width * imgHeight / this.height;
                                } else if (arImg > arCell) {
                                    imgWidth = Math.min(cell.width, this.width);
                                    imgHeight = this.height * imgWidth / this.width;
                                }

                                imgWidth *= px2pt;
                                imgHeight *= px2pt;

                                if (imgHeight < cell.height)
                                    uy = (cell.height - imgHeight) / 2;

                                try {
                                    teOptions.doc.addImage(image.src, cell.textPos.x, cell.y + uy, imgWidth, imgHeight);
                                } catch (e) {
                                    // TODO: IE -> convert png to jpeg
                                }
                                cell.textPos.x += imgWidth;
                            }
                        }
                    }

                    if (typeof kids != "undefined" && kids.length > 0)
                        drawAutotableElements(cell, kids, teOptions);
                });
            }

            function drawAutotableText(cell, texttags, teOptions) {
                if (typeof teOptions.onAutotableText === "function") {
                    teOptions.onAutotableText(teOptions.doc, cell, texttags);
                } else {
                    var x = cell.textPos.x;
                    var y = cell.textPos.y;
                    var style = { halign: cell.styles.halign, valign: cell.styles.valign };

                    if (texttags.length) {
                        var tag = texttags[0];
                        while (tag.previousSibling)
                            tag = tag.previousSibling;

                        var b = false, i = false;

                        while (tag) {
                            var txt = tag.innerText || tag.textContent || "";

                            txt = ((txt.length && txt[0] == " ") ? " " : "") +
                                $.trim(txt) +
                                ((txt.length > 1 && txt[txt.length - 1] == " ") ? " " : "");

                            if ($(tag).is("br")) {
                                x = cell.textPos.x;
                                y += teOptions.doc.internal.getFontSize();
                            }

                            if ($(tag).is("b"))
                                b = true;
                            else if ($(tag).is("i"))
                                i = true;

                            if (b || i)
                                teOptions.doc.setFontType((b && i) ? "bolditalic" : b ? "bold" : "italic");

                            var w = teOptions.doc.getStringUnitWidth(txt) * teOptions.doc.internal.getFontSize();

                            if (w) {
                                if (cell.styles.overflow === "linebreak" &&
                                    x > cell.textPos.x &&
                                    (x + w) > (cell.textPos.x + cell.width)) {
                                    var chars = ".,!%*;:=-";
                                    if (chars.indexOf(txt.charAt(0)) >= 0) {
                                        var s = txt.charAt(0);
                                        w = teOptions.doc.getStringUnitWidth(s) * teOptions.doc.internal.getFontSize();
                                        if ((x + w) <= (cell.textPos.x + cell.width)) {
                                            teOptions.doc.autoTableText(s, x, y, style);
                                            txt = txt.substring(1, txt.length);
                                        }
                                        w = teOptions.doc.getStringUnitWidth(txt) *
                                            teOptions.doc.internal.getFontSize();
                                    }
                                    x = cell.textPos.x;
                                    y += teOptions.doc.internal.getFontSize();
                                }

                                while (txt.length && (x + w) > (cell.textPos.x + cell.width)) {
                                    txt = txt.substring(0, txt.length - 1);
                                    w = teOptions.doc.getStringUnitWidth(txt) * teOptions.doc.internal.getFontSize();
                                }

                                teOptions.doc.autoTableText(txt, x, y, style);
                                x += w;
                            }

                            if (b || i) {
                                if ($(tag).is("b"))
                                    b = false;
                                else if ($(tag).is("i"))
                                    i = false;

                                teOptions.doc.setFontType((!b && !i) ? "normal" : b ? "bold" : "italic");
                            }

                            tag = tag.nextSibling;
                        }
                        cell.textPos.x = x;
                        cell.textPos.y = y;
                    } else {
                        teOptions.doc.autoTableText(cell.text, cell.textPos.x, cell.textPos.y, style);
                    }
                }
            }

            function escapeRegExp(string) {
                return string.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");
            }

            function replaceAll(string, find, replace) {
                return string.replace(new RegExp(escapeRegExp(find), "g"), replace);
            }

            function parseNumber(value) {
                value = value || "0";
                value = replaceAll(value, defaults.numbers.html.thousandsSeparator, "");
                value = replaceAll(value, defaults.numbers.html.decimalMark, ".");

                return typeof value === "number" || jQuery.isNumeric(value) !== false ? value : false;
            }

            function parsePercent(value) {
                if (value.indexOf("%") > -1) {
                    value = parseNumber(value.replace(/%/g, ""));
                    if (value !== false)
                        value = value / 100;
                } else
                    value = false;
                return value;
            }

            function parseString(cell, rowIndex, colIndex) {
                var result = "";

                if (cell !== null) {
                    var $cell = $(cell);
                    var htmlData;

                    if ($cell[0].hasAttribute("data-tableexport-value")) {
                        htmlData = $cell.data("tableexport-value");
                        htmlData = htmlData ? htmlData + "" : "";
                    } else {
                        htmlData = $cell.html();

                        if (typeof defaults.onCellHtmlData === "function")
                            htmlData = defaults.onCellHtmlData($cell, rowIndex, colIndex, htmlData);
                        else if (htmlData != "") {
                            var html = $.parseHTML(htmlData);
                            var inputidx = 0;
                            var selectidx = 0;

                            htmlData = "";
                            $.each(html,
                                function () {
                                    if ($(this).is("input"))
                                        htmlData += $cell.find("input").eq(inputidx++).val();
                                    else if ($(this).is("select"))
                                        htmlData += $cell.find("select option:selected").eq(selectidx++).text();
                                    else {
                                        if (typeof $(this).html() === "undefined")
                                            htmlData += $(this).text();
                                        else if (jQuery().bootstrapTable === undefined ||
                                            $(this).hasClass("filterControl") !== true)
                                            htmlData += $(this).html();
                                    }
                                });
                        }
                    }

                    if (defaults.htmlContent === true) {
                        result = $.trim(htmlData);
                    } else if (htmlData && htmlData != "") {
                        var text = htmlData.replace(/\n/g, "\u2028").replace(/<br\s*[\/]?>/gi, "\u2060");
                        var obj = $("<div/>").html(text).contents();
                        var number = false;
                        text = "";
                        $.each(obj.text().split("\u2028"),
                            function (i, v) {
                                if (i > 0)
                                    text += " ";
                                text += $.trim(v);
                            });

                        $.each(text.split("\u2060"),
                            function (i, v) {
                                if (i > 0)
                                    result += "\n";
                                result += $.trim(v).replace(/\u00AD/g, ""); // remove soft hyphens
                            });

                        if (defaults.type == "json" ||
                            (defaults.type === "excel" && defaults.excelFileFormat === "xmlss") ||
                            defaults.numbers.output === false) {
                            number = parseNumber(result);

                            if (number !== false)
                                result = Number(number);
                        } else if (defaults.numbers.html.decimalMark != defaults.numbers.output.decimalMark ||
                            defaults.numbers.html.thousandsSeparator != defaults.numbers.output.thousandsSeparator) {
                            number = parseNumber(result);

                            if (number !== false) {
                                var frac = ("" + number.substr(number < 0 ? 1 : 0)).split(".");
                                if (frac.length == 1)
                                    frac[1] = "";
                                var mod = frac[0].length > 3 ? frac[0].length % 3 : 0;

                                result = (number < 0 ? "-" : "") +
                                    (defaults.numbers.output.thousandsSeparator
                                        ? ((mod
                                            ? frac[0].substr(0, mod) + defaults.numbers.output.thousandsSeparator
                                            : "") +
                                            frac[0].substr(mod).replace(/(\d{3})(?=\d)/g,
                                                "$1" + defaults.numbers.output.thousandsSeparator))
                                        : frac[0]) +
                                    (frac[1].length ? defaults.numbers.output.decimalMark + frac[1] : "");
                            }
                        }
                    }

                    if (defaults.escape === true) {
                        //noinspection JSDeprecatedSymbols
                        result = escape(result);
                    }

                    if (typeof defaults.onCellData === "function") {
                        result = defaults.onCellData($cell, rowIndex, colIndex, result);
                    }
                }

                return result;
            }

            //noinspection JSUnusedLocalSymbols
            function hyphenate(a, b, c) {
                return b + "-" + c.toLowerCase();
            }

            function rgb2array(rgb_string, default_result) {
                var re = /^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/;
                var bits = re.exec(rgb_string);
                var result = default_result;
                if (bits)
                    result = [parseInt(bits[1]), parseInt(bits[2]), parseInt(bits[3])];
                return result;
            }

            function getCellStyles(cell) {
                var a = getStyle(cell, "text-align");
                var fw = getStyle(cell, "font-weight");
                var fs = getStyle(cell, "font-style");
                var f = "";
                if (a == "start")
                    a = getStyle(cell, "direction") == "rtl" ? "right" : "left";
                if (fw >= 700)
                    f = "bold";
                if (fs == "italic")
                    f += fs;
                if (f === "")
                    f = "normal";

                var result = {
                    style: {
                        align: a,
                        bcolor: rgb2array(getStyle(cell, "background-color"), [255, 255, 255]),
                        color: rgb2array(getStyle(cell, "color"), [0, 0, 0]),
                        fstyle: f
                    },
                    colspan: (parseInt($(cell).attr("colspan")) || 0),
                    rowspan: (parseInt($(cell).attr("rowspan")) || 0)
                };

                if (cell !== null) {
                    var r = cell.getBoundingClientRect();
                    result.rect = {
                        width: r.width,
                        height: r.height
                    };
                }

                return result;
            }

            // get computed style property
            function getStyle(target, prop) {
                try {
                    if (window.getComputedStyle) { // gecko and webkit
                        prop = prop.replace(/([a-z])([A-Z])/, hyphenate); // requires hyphenated, not camel
                        return window.getComputedStyle(target, null).getPropertyValue(prop);
                    }
                    if (target.currentStyle) { // ie
                        return target.currentStyle[prop];
                    }
                    return target.style[prop];
                } catch (e) {
                }
                return "";
            }

            function getUnitValue(parent, value, unit) {
                var baseline = 100; // any number serves

                var temp = document.createElement("div"); // create temporary element
                temp.style.overflow = "hidden"; // in case baseline is set too low
                temp.style.visibility = "hidden"; // no need to show it

                parent.appendChild(temp); // insert it into the parent for em, ex and %

                temp.style.width = baseline + unit;
                var factor = baseline / temp.offsetWidth;

                parent.removeChild(temp); // clean up

                return (value * factor);
            }

            function getPropertyUnitValue(target, prop, unit) {
                var value = getStyle(target, prop); // get the computed style value

                var numeric = value.match(/\d+/); // get the numeric component
                if (numeric !== null) {
                    numeric = numeric[0]; // get the string

                    return getUnitValue(target.parentElement, numeric, unit);
                }
                return 0;
            }

            function jx_Workbook() {
                if (!(this instanceof jx_Workbook)) {
                    //noinspection JSPotentiallyInvalidConstructorUsage
                    return new jx_Workbook();
                }
                this.SheetNames = [];
                this.Sheets = {};
            }

            function jx_s2ab(s) {
                var buf = new ArrayBuffer(s.length);
                var view = new Uint8Array(buf);
                for (var i = 0; i != s.length; ++i) view[i] = s.charCodeAt(i) & 0xFF;
                return buf;
            }

            function jx_datenum(v, date1904) {
                if (date1904) v += 1462;
                var epoch = Date.parse(v);
                return (epoch - new Date(Date.UTC(1899, 11, 30))) / (24 * 60 * 60 * 1000);
            }

            function jx_createSheet(data) {
                var ws = {};
                var range = { s: { c: 10000000, r: 10000000 }, e: { c: 0, r: 0 } };
                for (var R = 0; R != data.length; ++R) {
                    for (var C = 0; C != data[R].length; ++C) {
                        if (range.s.r > R) range.s.r = R;
                        if (range.s.c > C) range.s.c = C;
                        if (range.e.r < R) range.e.r = R;
                        if (range.e.c < C) range.e.c = C;
                        var cell = { v: data[R][C] };
                        if (cell.v === null) continue;
                        var cell_ref = XLSX.utils.encode_cell({ c: C, r: R });

                        if (typeof cell.v === "number") cell.t = "n";
                        else if (typeof cell.v === "boolean") cell.t = "b";
                        else if (cell.v instanceof Date) {
                            cell.t = "n";
                            cell.z = XLSX.SSF._table[14];
                            cell.v = jx_datenum(cell.v);
                        } else cell.t = "s";
                        ws[cell_ref] = cell;
                    }
                }

                if (range.s.c < 10000000) ws["!ref"] = XLSX.utils.encode_range(range);
                return ws;
            }

            function strHashCode(str) {
                var hash = 0, i, chr, len;
                if (str.length === 0) return hash;
                for (i = 0, len = str.length; i < len; i++) {
                    chr = str.charCodeAt(i);
                    hash = ((hash << 5) - hash) + chr;
                    hash |= 0; // Convert to 32bit integer
                }
                return hash;
            }

            function downloadFile(filename, header, data) {

                var ua = window.navigator.userAgent;
                if (filename !== false && (ua.indexOf("MSIE ") > 0 || !!ua.match(/Trident.*rv\:11\./))) {
                    if (window.navigator.msSaveOrOpenBlob) {
                        //noinspection JSUnresolvedFunction
                        window.navigator.msSaveOrOpenBlob(new Blob([data]), filename);
                    } else {
                        // Internet Explorer (<= 9) workaround by Darryl (https://github.com/dawiong/tableExport.jquery.plugin)
                        // based on sampopes answer on http://stackoverflow.com/questions/22317951
                        // ! Not working for json and pdf format !
                        var frame = document.createElement("iframe");

                        if (frame) {
                            document.body.appendChild(frame);
                            frame.setAttribute("style", "display:none");
                            frame.contentDocument.open("txt/html", "replace");
                            frame.contentDocument.write(data);
                            frame.contentDocument.close();
                            frame.focus();

                            frame.contentDocument.execCommand("SaveAs", true, filename);
                            document.body.removeChild(frame);
                        }
                    }
                } else {
                    var DownloadLink = document.createElement("a");

                    if (DownloadLink) {
                        var blobUrl = null;

                        DownloadLink.style.display = "none";
                        if (filename !== false)
                            DownloadLink.download = filename;
                        else
                            DownloadLink.target = "_blank";

                        if (typeof data == "object") {
                            blobUrl = window.URL.createObjectURL(data);
                            DownloadLink.href = blobUrl;
                        } else if (header.toLowerCase().indexOf("base64,") >= 0)
                            DownloadLink.href = header + base64encode(data);
                        else
                            DownloadLink.href = header + encodeURIComponent(data);

                        document.body.appendChild(DownloadLink);

                        if (document.createEvent) {
                            if (DownloadEvt === null)
                                DownloadEvt = document.createEvent("MouseEvents");

                            DownloadEvt.initEvent("click", true, false);
                            DownloadLink.dispatchEvent(DownloadEvt);
                        } else if (document.createEventObject)
                            DownloadLink.fireEvent("onclick");
                        else if (typeof DownloadLink.onclick == "function")
                            DownloadLink.onclick();

                        if (blobUrl)
                            window.URL.revokeObjectURL(blobUrl);

                        document.body.removeChild(DownloadLink);
                    }
                }
            }

            function utf8Encode(string) {
                string = string.replace(/\x0d\x0a/g, "\x0a");
                var utftext = "";
                for (var n = 0; n < string.length; n++) {
                    var c = string.charCodeAt(n);
                    if (c < 128) {
                        utftext += String.fromCharCode(c);
                    } else if ((c > 127) && (c < 2048)) {
                        utftext += String.fromCharCode((c >> 6) | 192);
                        utftext += String.fromCharCode((c & 63) | 128);
                    } else {
                        utftext += String.fromCharCode((c >> 12) | 224);
                        utftext += String.fromCharCode(((c >> 6) & 63) | 128);
                        utftext += String.fromCharCode((c & 63) | 128);
                    }
                }
                return utftext;
            }

            function base64encode(input) {
                var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
                var keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                var output = "";
                var i = 0;
                input = utf8Encode(input);
                while (i < input.length) {
                    chr1 = input.charCodeAt(i++);
                    chr2 = input.charCodeAt(i++);
                    chr3 = input.charCodeAt(i++);
                    enc1 = chr1 >> 2;
                    enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
                    enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
                    enc4 = chr3 & 63;
                    if (isNaN(chr2)) {
                        enc3 = enc4 = 64;
                    } else if (isNaN(chr3)) {
                        enc4 = 64;
                    }
                    output = output +
                        keyStr.charAt(enc1) +
                        keyStr.charAt(enc2) +
                        keyStr.charAt(enc3) +
                        keyStr.charAt(enc4);
                }
                return output;
            }

            return this;
        }
    });
})(jQuery);
/**
 * @author zhixin wen <wenzhixin2010@gmail.com>
 * extensions: https://github.com/kayalshri/tableExport.jquery.plugin
 */

(function ($) {
    "use strict";
    var sprintf = $.fn.bootstrapTable.utils.sprintf;

    var TYPE_NAME = {
        json: "JSON",
        xml: "XML",
        png: "PNG",
        csv: "CSV",
        txt: "TXT",
        sql: "SQL",
        doc: "MS-Word",
        excel: "MS-Excel",
        xlsx: "MS-Excel (OpenXML)",
        powerpoint: "MS-Powerpoint",
        pdf: "PDF"
    };

    $.extend($.fn.bootstrapTable.defaults,
        {
            showExport: false,
            exportDataType: "basic", // basic, all, selected
            // 'json', 'xml', 'png', 'csv', 'txt', 'sql', 'doc', 'excel', 'powerpoint', 'pdf'
            exportTypes: ["excel"],
            exportOptions: { fileName: "KVK_" }
        });

    $.extend($.fn.bootstrapTable.defaults.icons,
        {
            export: "glyphicon glyphicon-export"
        });

    $.extend($.fn.bootstrapTable.locales,
        {
            formatExport: function () {
                return "Export data";
            }
        });
    $.extend($.fn.bootstrapTable.defaults, $.fn.bootstrapTable.locales);

    var BootstrapTable = $.fn.bootstrapTable.Constructor,
        _initToolbar = BootstrapTable.prototype.initToolbar;

    BootstrapTable.prototype.initToolbar = function () {
        this.showToolbar = this.options.showExport;

        _initToolbar.apply(this, Array.prototype.slice.apply(arguments));

        if (this.options.showExport) {
            var that = this,
                $btnGroup = this.$toolbar.find(">.btn-group"),
                $export = $btnGroup.find("div.export");

            if (!$export.length) {
                $export = $([
                    '<div class="export btn-group">',
                    '<button class="btn' +
                    sprintf(" btn-%s", this.options.buttonsClass) +
                    sprintf(" btn-%s", this.options.iconSize) +
                    ' dropdown-toggle" aria-label="export type" ' +
                    'title="' +
                    this.options.formatExport() +
                    '" ' +
                    'data-toggle="dropdown" type="button">',
                    sprintf('<i class="%s %s"></i> ', this.options.iconsPrefix, this.options.icons.export),
                    '<span class="caret"></span>',
                    "</button>",
                    '<ul class="dropdown-menu" role="menu">',
                    "</ul>",
                    "</div>"
                ].join("")).appendTo($btnGroup);

                var $menu = $export.find(".dropdown-menu"),
                    exportTypes = this.options.exportTypes;

                if (typeof this.options.exportTypes === "string") {
                    var types = this.options.exportTypes.slice(1, -1).replace(/ /g, "").split(",");

                    exportTypes = [];
                    $.each(types,
                        function (i, value) {
                            exportTypes.push(value.slice(1, -1));
                        });
                }
                $.each(exportTypes,
                    function (i, type) {
                        if (TYPE_NAME.hasOwnProperty(type)) {
                            $menu.append([
                                '<li role="menuitem" data-type="' + type + '">',
                                '<a href="javascript:void(0)">',
                                TYPE_NAME[type],
                                "</a>",
                                "</li>"
                            ].join(""));
                        }
                    });

                $menu.find("li").click(function () {
                    var type = $(this).data("type"),
                        doExport = function () {

                            if (!!that.options.exportFooter) {
                                var data = that.getData();
                                var $footerRow = that.$tableFooter.find("tr").first();

                                var footerData = {};
                                var footerHtml = [];

                                $.each($footerRow.children(),
                                    function (index, footerCell) {

                                        var footerCellHtml = $(footerCell).children(".th-inner").first().html();
                                        footerData[that.columns[index].field] =
                                            footerCellHtml == "&nbsp;" ? null : footerCellHtml;

                                        // grab footer cell text into cell index-based array
                                        footerHtml.push(footerCellHtml);
                                    });

                                that.append(footerData);

                                var $lastTableRow = that.$body.children().last();

                                $.each($lastTableRow.children(),
                                    function (index, lastTableRowCell) {

                                        $(lastTableRowCell).html(footerHtml[index]);
                                    });
                            }

                            that.$el.tableExport($.extend({},
                                that.options.exportOptions,
                                {
                                    type: type,
                                    escape: false,
                                    htmlContent: true
                                }));

                            if (!!that.options.exportFooter) {
                                that.load(data);
                            }
                        };

                    if (that.options.exportDataType === "all" && that.options.pagination) {
                        that.$el.one(
                            that.options.sidePagination === "server" ? "post-body.bs.table" : "page-change.bs.table",
                            function () {
                                doExport();
                                that.togglePagination();
                            });
                        that.togglePagination();
                    } else if (that.options.exportDataType === "selected") {
                        var data = that.getData(),
                            selectedData = that.getAllSelections();

                        // Quick fix #2220
                        if (that.options.sidePagination === "server") {
                            data = { total: that.options.totalRows };
                            data[that.options.dataField] = that.getData();

                            selectedData = { total: that.options.totalRows };
                            selectedData[that.options.dataField] = that.getAllSelections();
                        }

                        that.load(selectedData);
                        doExport();
                        that.load(data);
                    } else {
                        doExport();
                    }
                });
            }
        }
    };
})(jQuery);
KvkGrid = function() {
    return {
        init: function () {
            $.extend($.fn.bootstrapTable.defaults,
                {
                    classes: "table",
                    totalField: "Count",
                    dataField: "Data",
                    method: "POST",
                    locale: "tr-TR",
                    cache: false,
                    pageSize: 20,
                    searchTimeOut: 1500,
                    sortOrder: "desc",
                    pageList: [20,50, 100,250, "All"],
                    exportDataType: "all",
                    cookie: true,
                    cookiesEnabled: [
                        "bs.table.columns"
                    ],
                    queryParams: function(params) {
                        var filterParameter = [];
                        var filterIsInput;
                        if (params.filter !== undefined) {
                            var b = JSON.parse(params.filter);
                            for (var key in b) {
                                if (b.hasOwnProperty(key)) {
                                    if (b[key] !== "") {
                                        filterIsInput = $(".bootstrap-table-filter-control-" + key).is("input");
                                        filterParameter.push({
                                            'PropertyName': key,
                                            'Value': b[key].trim(),
                                            'FilterOperator': filterIsInput === false ? "EqualTo" : "Contains"
                                        });
                                    }
                                }
                            }
                        }
                        if (params.search !== undefined) {
                            var a = params.search.split(";");
                            for (var i = 0; i < a.length; i++) {
                                var fieldDesc = a[i].split(",");
                                if (fieldDesc.length === 2) {
                                    filterIsInput = $(".bootstrap-table-filter-control-" + fieldDesc[0]).is("input");
                                    filterParameter.push({
                                        'PropertyName': fieldDesc[0],
                                        'Value': fieldDesc[1].trim(),
                                        'FilterOperator': filterIsInput === false ? "EqualTo" : "Contains"
                                    });
                                }
                            }
                        }
                        return {
                            Limit: params.limit,
                            OffSet: params.offset,
                            Order: params.order,
                            Filters: filterParameter,
                            Sort: params.sort === null ? "1" : params.sort
                        };
                    },
                    sortable: true,
                    onLoadError: function(status, res) {
                        $(".table").unblock();
                        errorParse(status, res);
                    }
                });

            $.fn.dateFormatter = function(value) {
                var convertedDate = moment(value);
                if (moment(convertedDate).year() > 1) {
                    if (convertedDate.format("HH") > 0) {
                        return convertedDate.format("DD.MM.YYYY HH:mm");
                    } else {
                        return convertedDate.format("DD.MM.YYYY");
                    }
                } else {
                    return convertedDate.format("DD.MM.YYYY");
                }
            };
            $.fn.moneyFormatter = function(value) {
                return $.fn.formatMoney(value);
            };

            $.fn.percentFormatter = function(value) {
                return "%" + value;
            };

            $.fn.moneyBasicFormatter = function(value) {
                return $.fn.formatNumber(value, 0, 2);
            };

            $.fn.allActionFormatter = function() {
                return "<button class=\"btn btn-xs btn-primary detail\" type=\"button\"><i class=\"fa fa-edit\"></i></button>" +
                    "<button class=\"btn btn-xs red remove\" type=\"button\"><i class=\"fa fa-minus\"></i></button>";
            };
            $.fn.disableCheckboxFormatter = function(value, row, index) {
                return {
                    disabled: true
                };
            };

            $.fn.partNoAndDescription = function (value, row, index) {
                return row["PartNo"] + " - " + row["PartDescription"];
            };

            $.fn.detailActionFormatter = function() {
                return "<button class=\"btn btn-xs btn-primary detail\" type=\"button\"><i class=\"fa fa-edit\"></i></button>";
            };

            $.fn.removeActionFormatter = function() {
                return "<button class=\"btn btn-xs red remove\" type=\"button\"><i class=\"fa fa-minus\"></i></button>";
            };

            $.fn.imageFormatter = function(value) {
                return "<a data-img='" + value + "' class='imgShow'>Görsel</>";
            };

            $.fn.isActiveFormatter = function(value) {
                return value === 1 ? "Aktif" : "Pasif";
            };
            $.fn.actionEvents = {
                'click .detail': function() {
                    var parentTable = $(this).parents("table");
                    var detailMethod = parentTable.data("detail-method");
                    var tableId = parentTable.attr("id");
                    var uniqueid = $(this).parents("tr").data("uniqueid");
                    var detailUrl = $(this).parents("table").data("detail-url")
                        .replace("contentId", $(this).parents("tr").data("uniqueid"));
                    if (detailMethod === "redirect") {
                        window.location = detailUrl;
                    } else if (detailMethod === "modal") {
                        $.fn.modalOpen(detailUrl, "Detaylar");
                    } else if (detailMethod === "contentDiv") {
                        var subModalName = tableId.replace("tbl", "");
                        var loadMethod =
                            (RetailMain.settings.ActiveController.charAt(0).toLowerCase() +
                                    RetailMain.settings.ActiveController.substr(1)) +
                                "." +
                                (subModalName.charAt(0).toLowerCase() + subModalName.substr(1)) +
                                "Load";
                        executeFunction(loadMethod, uniqueid);
                    } else if (detailMethod === "outputDiv") {
                        $("#output").load(detailUrl);
                    }
                },
                'click .remove': function(event, value, row) {
                    var parentTable = $(this).parents("table");
                    var removeUrl = parentTable.data("remove-url");
                    var uniqueId = $(this).parents("tr").data("uniqueid");
                    if (uniqueId === undefined) {
                        var virtualUniqueKey = parentTable.data("virtual-key");
                        parentTable.bootstrapTable("refresh");
                    } else {
                        alertify.confirm("Seçili kaydı silmek istediğinizden emin misiniz?",
                            function() {
                                var removeReturn = $.fn.postAjaxProcess(removeUrl, { id: uniqueId });
                                if (removeReturn.Success) {
                                    parentTable.bootstrapTable("refresh");
                                    alertify.notify(removeReturn.Message,"success");
                                } else {
                                    alertify.notify(removeReturn.Message, "error");
                                }
                            },
                            function() {});

                    }
                }
            };
        }
    }
}();
/**
 * @author zhixin wen <wenzhixin2010@gmail.com>
 * extensions: https://github.com/vitalets/x-editable
 */

(function($) {

    "use strict";

    $.extend($.fn.bootstrapTable.defaults,
        {
            editable: true,
            onEditableInit: function() {
                return false;
            },
            onEditableSave: function(field, row, oldValue, $el) {
                return false;
            },
            onEditableShown: function(field, row, $el, editable) {
                return false;
            },
            onEditableHidden: function(field, row, $el, reason) {
                return false;
            }
        });

    $.extend($.fn.bootstrapTable.Constructor.EVENTS,
        {
            'editable-init.bs.table': "onEditableInit",
            'editable-save.bs.table': "onEditableSave",
            'editable-shown.bs.table': "onEditableShown",
            'editable-hidden.bs.table': "onEditableHidden"
        });

    var BootstrapTable = $.fn.bootstrapTable.Constructor,
        _initTable = BootstrapTable.prototype.initTable,
        _initBody = BootstrapTable.prototype.initBody;

    BootstrapTable.prototype.initTable = function() {
        var that = this;
        _initTable.apply(this, Array.prototype.slice.apply(arguments));

        if (!this.options.editable) {
            return;
        }

        $.each(this.columns,
            function(i, column) {
                if (!column.editable) {
                    return;
                }

                var editableOptions = {},
                    editableDataMarkup = [],
                    editableDataPrefix = "editable-";

                var processDataOptions = function(key, value) {
                    // Replace camel case with dashes.
                    var dashKey = key.replace(/([A-Z])/g,
                        function($1) {
                            return "-" + $1.toLowerCase();
                        });
                    if (dashKey.slice(0, editableDataPrefix.length) == editableDataPrefix) {
                        var dataKey = dashKey.replace(editableDataPrefix, "data-");
                        editableOptions[dataKey] = value;
                    }
                };

                $.each(that.options, processDataOptions);

                column.formatter = column.formatter ||
                    function(value, row, index) {
                        return value;
                    };
                column._formatter = column._formatter ? column._formatter : column.formatter;
                column.formatter = function(value, row, index) {
                    var result = column._formatter ? column._formatter(value, row, index) : value;

                    $.each(column, processDataOptions);

                    $.each(editableOptions,
                        function(key, value) {
                            editableDataMarkup.push(" " + key + '="' + value + '"');
                        });

                    var _dont_edit_formatter = false;
                    if (column.editable.hasOwnProperty("noeditFormatter")) {
                        _dont_edit_formatter = column.editable.noeditFormatter(value, row, index);
                    }

                    if (_dont_edit_formatter === false) {
                        return [
                            '<a href="javascript:void(0)"',
                            ' data-name="' + column.field + '"',
                            ' data-pk="' + row[that.options.idField] + '"',
                            ' data-value="' + result + '"',
                            editableDataMarkup.join(""),
                            ">" + "</a>"
                        ].join("");
                    } else {
                        return _dont_edit_formatter;
                    }

                };
            });
    };

    BootstrapTable.prototype.initBody = function() {
        var that = this;
        _initBody.apply(this, Array.prototype.slice.apply(arguments));

        if (!this.options.editable) {
            return;
        }

        $.each(this.columns,
            function(i, column) {
                if (!column.editable) {
                    return;
                }

                that.$body.find('a[data-name="' + column.field + '"]').editable(column.editable)
                    .off("save").on("save",
                        function(e, params) {
                            var data = that.getData(),
                                index = $(this).parents("tr[data-index]").data("index"),
                                row = data[index],
                                oldValue = row[column.field];

                            $(this).data("value", params.submitValue);
                            row[column.field] = params.submitValue;
                            that.trigger("editable-save", column.field, row, oldValue, $(this));
                            that.resetFooter();
                        });
                that.$body.find('a[data-name="' + column.field + '"]').editable(column.editable)
                    .off("shown").on("shown",
                        function(e, editable) {
                            var data = that.getData(),
                                index = $(this).parents("tr[data-index]").data("index"),
                                row = data[index];

                            that.trigger("editable-shown", column.field, row, $(this), editable);
                        });
                that.$body.find('a[data-name="' + column.field + '"]').editable(column.editable)
                    .off("hidden").on("hidden",
                        function(e, reason) {
                            var data = that.getData(),
                                index = $(this).parents("tr[data-index]").data("index"),
                                row = data[index];

                            that.trigger("editable-hidden", column.field, row, $(this), reason);
                        });
            });
        this.trigger("editable-init");
    };

})(jQuery);
/*
* bootstrap-table - v1.6.0 - 2015-02-03
* https://github.com/wenzhixin/bootstrap-table
* Copyright (c) 2015 zhixin wen
* Licensed MIT License
*/
!function(a) {
    "use strict";
    a.fn.bootstrapTable.locales["tr-TR"] = {
        formatLoadingMessage: function() { return"Yükleniyor, lütfen bekleyin..." },
        formatRecordsPerPage: function(a) { return"Sayfa başına " + a + " kayıt." },
        formatShowingRows: function(a, b, c) { return c + " kayıttan " + a + "-" + b + " arası gösteriliyor." },
        formatSearch: function() { return"Ara" },
        formatNoMatches: function() { return"Eşleşen kayıt bulunamadı." },
        formatRefresh: function() { return"Yenile" },
        formatToggle: function() { return"Değiştir" },
        formatColumns: function() { return"Sütunlar" }
    }, a.extend(a.fn.bootstrapTable.defaults, a.fn.bootstrapTable.locales["tr-TR"])
}(jQuery);
/**
 * @author zhixin wen <wenzhixin2010@gmail.com>
 * version: 1.11.1
 * https://github.com/wenzhixin/bootstrap-table/
 */

(function($) {
    "use strict";

    // TOOLS DEFINITION
    // ======================

    var cachedWidth = null;

    // it only does '%s', and return '' when arguments are undefined
    var sprintf = function(str) {
        var args = arguments,
            flag = true,
            i = 1;

        str = str.replace(/%s/g,
            function() {
                var arg = args[i++];

                if (typeof arg === "undefined") {
                    flag = false;
                    return "";
                }
                return arg;
            });
        return flag ? str : "";
    };

    var getPropertyFromOther = function(list, from, to, value) {
        var result = "";
        $.each(list,
            function(i, item) {
                if (item[from] === value) {
                    result = item[to];
                    return false;
                }
                return true;
            });
        return result;
    };

    var getFieldIndex = function(columns, field) {
        var index = -1;

        $.each(columns,
            function(i, column) {
                if (column.field === field) {
                    index = i;
                    return false;
                }
                return true;
            });
        return index;
    };

    // http://jsfiddle.net/wenyi/47nz7ez9/3/
    var setFieldIndex = function(columns) {
        var i,
            j,
            k,
            totalCol = 0,
            flag = [];

        for (i = 0; i < columns[0].length; i++) {
            totalCol += columns[0][i].colspan || 1;
        }

        for (i = 0; i < columns.length; i++) {
            flag[i] = [];
            for (j = 0; j < totalCol; j++) {
                flag[i][j] = false;
            }
        }

        for (i = 0; i < columns.length; i++) {
            for (j = 0; j < columns[i].length; j++) {
                var r = columns[i][j],
                    rowspan = r.rowspan || 1,
                    colspan = r.colspan || 1,
                    index = $.inArray(false, flag[i]);

                if (colspan === 1) {
                    r.fieldIndex = index;
                    // when field is undefined, use index instead
                    if (typeof r.field === "undefined") {
                        r.field = index;
                    }
                }

                for (k = 0; k < rowspan; k++) {
                    flag[i + k][index] = true;
                }
                for (k = 0; k < colspan; k++) {
                    flag[i][index + k] = true;
                }
            }
        }
    };

    var getScrollBarWidth = function() {
        if (cachedWidth === null) {
            var inner = $("<p/>").addClass("fixed-table-scroll-inner"),
                outer = $("<div/>").addClass("fixed-table-scroll-outer"),
                w1,
                w2;

            outer.append(inner);
            $("body").append(outer);

            w1 = inner[0].offsetWidth;
            outer.css("overflow", "scroll");
            w2 = inner[0].offsetWidth;

            if (w1 === w2) {
                w2 = outer[0].clientWidth;
            }

            outer.remove();
            cachedWidth = w1 - w2;
        }
        return cachedWidth;
    };

    var calculateObjectValue = function(self, name, args, defaultValue) {
        var func = name;

        if (typeof name === "string") {
            // support obj.func1.func2
            var names = name.split(".");

            if (names.length > 1) {
                func = window;
                $.each(names,
                    function(i, f) {
                        func = func[f];
                    });
            } else {
                func = window[name];
            }
        }
        if (typeof func === "object") {
            return func;
        }
        if (typeof func === "function") {
            return func.apply(self, args || []);
        }
        if (!func && typeof name === "string" && sprintf.apply(this, [name].concat(args))) {
            return sprintf.apply(this, [name].concat(args));
        }
        return defaultValue;
    };

    var compareObjects = function(objectA, objectB, compareLength) {
        // Create arrays of property names
        var objectAProperties = Object.getOwnPropertyNames(objectA),
            objectBProperties = Object.getOwnPropertyNames(objectB),
            propName = "";

        if (compareLength) {
            // If number of properties is different, objects are not equivalent
            if (objectAProperties.length !== objectBProperties.length) {
                return false;
            }
        }

        for (var i = 0; i < objectAProperties.length; i++) {
            propName = objectAProperties[i];

            // If the property is not in the object B properties, continue with the next property
            if ($.inArray(propName, objectBProperties) > -1) {
                // If values of same property are not equal, objects are not equivalent
                if (objectA[propName] !== objectB[propName]) {
                    return false;
                }
            }
        }

        // If we made it this far, objects are considered equivalent
        return true;
    };

    var escapeHTML = function(text) {
        if (typeof text === "string") {
            return text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;")
                .replace(/`/g, "&#x60;");
        }
        return text;
    };

    var getRealDataAttr = function(dataAttr) {
        for (var attr in dataAttr) {
            var auxAttr = attr.split(/(?=[A-Z])/).join("-").toLowerCase();
            if (auxAttr !== attr) {
                dataAttr[auxAttr] = dataAttr[attr];
                delete dataAttr[attr];
            }
        }

        return dataAttr;
    };

    var getItemField = function(item, field, escape) {
        var value = item;

        if (typeof field !== "string" || item.hasOwnProperty(field)) {
            return escape ? escapeHTML(item[field]) : item[field];
        }
        var props = field.split(".");
        for (var p in props) {
            if (props.hasOwnProperty(p)) {
                value = value && value[props[p]];
            }
        }
        return escape ? escapeHTML(value) : value;
    };

    var isIEBrowser = function() {
        return !!(navigator.userAgent.indexOf("MSIE ") > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./));
    };

    var objectKeys = function() {
        // From https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
        if (!Object.keys) {
            Object.keys = (function() {
                var hasOwnProperty = Object.prototype.hasOwnProperty,
                    hasDontEnumBug = !({ toString: null }).propertyIsEnumerable("toString"),
                    dontEnums = [
                        "toString",
                        "toLocaleString",
                        "valueOf",
                        "hasOwnProperty",
                        "isPrototypeOf",
                        "propertyIsEnumerable",
                        "constructor"
                    ],
                    dontEnumsLength = dontEnums.length;

                return function(obj) {
                    if (typeof obj !== "object" && (typeof obj !== "function" || obj === null)) {
                        throw new TypeError("Object.keys called on non-object");
                    }

                    var result = [], prop, i;

                    for (prop in obj) {
                        if (hasOwnProperty.call(obj, prop)) {
                            result.push(prop);
                        }
                    }

                    if (hasDontEnumBug) {
                        for (i = 0; i < dontEnumsLength; i++) {
                            if (hasOwnProperty.call(obj, dontEnums[i])) {
                                result.push(dontEnums[i]);
                            }
                        }
                    }
                    return result;
                };
            }());
        }
    };

    // BOOTSTRAP TABLE CLASS DEFINITION
    // ======================

    var BootstrapTable = function(el, options) {
        this.options = options;
        this.$el = $(el);
        this.$el_ = this.$el.clone();
        this.timeoutId_ = 0;
        this.timeoutFooter_ = 0;

        this.init();
    };

    BootstrapTable.DEFAULTS = {
        classes: "table table-hover",
        sortClass: undefined,
        locale: undefined,
        height: undefined,
        undefinedText: "-",
        sortName: undefined,
        sortOrder: "asc",
        sortStable: false,
        striped: false,
        columns: [[]],
        data: [],
        totalField: "total",
        dataField: "rows",
        method: "get",
        url: undefined,
        ajax: undefined,
        cache: true,
        contentType: "application/json",
        dataType: "json",
        ajaxOptions: {},
        queryParams: function(params) {
            return params;
        },
        queryParamsType: "limit", // undefined
        responseHandler: function(res) {
            return res;
        },
        pagination: false,
        onlyInfoPagination: false,
        paginationLoop: true,
        sidePagination: "client", // client or server
        totalRows: 0, // server side need to set
        pageNumber: 1,
        pageSize: 10,
        pageList: [10, 25, 50, 100],
        paginationHAlign: "right", //right, left
        paginationVAlign: "bottom", //bottom, top, both
        paginationDetailHAlign: "left", //right, left
        paginationPreText: "&lsaquo;",
        paginationNextText: "&rsaquo;",
        search: false,
        searchOnEnterKey: false,
        strictSearch: false,
        searchAlign: "right",
        selectItemName: "btSelectItem",
        showHeader: true,
        showFooter: false,
        showColumns: false,
        showPaginationSwitch: false,
        showRefresh: false,
        showToggle: false,
        buttonsAlign: "right",
        smartDisplay: true,
        escape: false,
        minimumCountColumns: 1,
        idField: undefined,
        uniqueId: undefined,
        cardView: false,
        detailView: false,
        detailFormatter: function(index, row) {
            return "";
        },
        trimOnSearch: true,
        clickToSelect: false,
        singleSelect: false,
        toolbar: undefined,
        toolbarAlign: "left",
        checkboxHeader: true,
        sortable: true,
        silentSort: true,
        maintainSelected: false,
        searchTimeOut: 500,
        searchText: "",
        iconSize: undefined,
        buttonsClass: "default",
        iconsPrefix: "glyphicon", // glyphicon of fa (font awesome)
        icons: {
            paginationSwitchDown: "glyphicon-collapse-down icon-chevron-down",
            paginationSwitchUp: "glyphicon-collapse-up icon-chevron-up",
            refresh: "glyphicon-refresh icon-refresh",
            toggle: "glyphicon-list-alt icon-list-alt",
            columns: "glyphicon-th icon-th",
            detailOpen: "glyphicon-plus icon-plus",
            detailClose: "glyphicon-minus icon-minus"
        },

        customSearch: $.noop,

        customSort: $.noop,

        rowStyle: function(row, index) {
            return {};
        },

        rowAttributes: function(row, index) {
            return {};
        },

        footerStyle: function(row, index) {
            return {};
        },

        onAll: function(name, args) {
            return false;
        },
        onClickCell: function(field, value, row, $element) {
            return false;
        },
        onDblClickCell: function(field, value, row, $element) {
            return false;
        },
        onClickRow: function(item, $element) {
            return false;
        },
        onDblClickRow: function(item, $element) {
            return false;
        },
        onSort: function(name, order) {
            return false;
        },
        onCheck: function(row) {
            return false;
        },
        onUncheck: function(row) {
            return false;
        },
        onCheckAll: function(rows) {
            return false;
        },
        onUncheckAll: function(rows) {
            return false;
        },
        onCheckSome: function(rows) {
            return false;
        },
        onUncheckSome: function(rows) {
            return false;
        },
        onLoadSuccess: function(data) {
            return false;
        },
        onLoadError: function(status) {
            return false;
        },
        onColumnSwitch: function(field, checked) {
            return false;
        },
        onPageChange: function(number, size) {
            return false;
        },
        onSearch: function(text) {
            return false;
        },
        onToggle: function(cardView) {
            return false;
        },
        onPreBody: function(data) {
            return false;
        },
        onPostBody: function() {
            return false;
        },
        onPostHeader: function() {
            return false;
        },
        onExpandRow: function(index, row, $detail) {
            return false;
        },
        onCollapseRow: function(index, row) {
            return false;
        },
        onRefreshOptions: function(options) {
            return false;
        },
        onRefresh: function(params) {
            return false;
        },
        onResetView: function() {
            return false;
        }
    };

    BootstrapTable.LOCALES = {};

    BootstrapTable.LOCALES["en-US"] = BootstrapTable.LOCALES.en = {
        formatLoadingMessage: function() {
            return "Loading, please wait...";
        },
        formatRecordsPerPage: function(pageNumber) {
            return sprintf("%s rows per page", pageNumber);
        },
        formatShowingRows: function(pageFrom, pageTo, totalRows) {
            return sprintf("Showing %s to %s of %s rows", pageFrom, pageTo, totalRows);
        },
        formatDetailPagination: function(totalRows) {
            return sprintf("Showing %s rows", totalRows);
        },
        formatSearch: function() {
            return "Search";
        },
        formatNoMatches: function() {
            return "No matching records found";
        },
        formatPaginationSwitch: function() {
            return "Hide/Show pagination";
        },
        formatRefresh: function() {
            return "Refresh";
        },
        formatToggle: function() {
            return "Toggle";
        },
        formatColumns: function() {
            return "Columns";
        },
        formatAllRows: function() {
            return "All";
        }
    };

    $.extend(BootstrapTable.DEFAULTS, BootstrapTable.LOCALES["en-US"]);

    BootstrapTable.COLUMN_DEFAULTS = {
        radio: false,
        checkbox: false,
        checkboxEnabled: true,
        field: undefined,
        title: undefined,
        titleTooltip: undefined,
        'class': undefined,
        align: undefined, // left, right, center
        halign: undefined, // left, right, center
        falign: undefined, // left, right, center
        valign: undefined, // top, middle, bottom
        width: undefined,
        sortable: false,
        order: "asc", // asc, desc
        visible: true,
        switchable: true,
        clickToSelect: true,
        formatter: undefined,
        footerFormatter: undefined,
        events: undefined,
        sorter: undefined,
        sortName: undefined,
        cellStyle: undefined,
        searchable: true,
        searchFormatter: true,
        cardVisible: true,
        escape: false
    };

    BootstrapTable.EVENTS = {
        'all.bs.table': "onAll",
        'click-cell.bs.table': "onClickCell",
        'dbl-click-cell.bs.table': "onDblClickCell",
        'click-row.bs.table': "onClickRow",
        'dbl-click-row.bs.table': "onDblClickRow",
        'sort.bs.table': "onSort",
        'check.bs.table': "onCheck",
        'uncheck.bs.table': "onUncheck",
        'check-all.bs.table': "onCheckAll",
        'uncheck-all.bs.table': "onUncheckAll",
        'check-some.bs.table': "onCheckSome",
        'uncheck-some.bs.table': "onUncheckSome",
        'load-success.bs.table': "onLoadSuccess",
        'load-error.bs.table': "onLoadError",
        'column-switch.bs.table': "onColumnSwitch",
        'page-change.bs.table': "onPageChange",
        'search.bs.table': "onSearch",
        'toggle.bs.table': "onToggle",
        'pre-body.bs.table': "onPreBody",
        'post-body.bs.table': "onPostBody",
        'post-header.bs.table': "onPostHeader",
        'expand-row.bs.table': "onExpandRow",
        'collapse-row.bs.table': "onCollapseRow",
        'refresh-options.bs.table': "onRefreshOptions",
        'reset-view.bs.table': "onResetView",
        'refresh.bs.table': "onRefresh"
    };

    BootstrapTable.prototype.init = function() {
        this.initLocale();
        this.initContainer();
        this.initTable();
        this.initHeader();
        this.initData();
        this.initHiddenRows();
        this.initFooter();
        this.initToolbar();
        this.initPagination();
        this.initBody();
        this.initSearchText();
        this.initServer();
    };

    BootstrapTable.prototype.initLocale = function() {
        if (this.options.locale) {
            var parts = this.options.locale.split(/-|_/);
            parts[0].toLowerCase();
            if (parts[1]) parts[1].toUpperCase();
            if ($.fn.bootstrapTable.locales[this.options.locale]) {
                // locale as requested
                $.extend(this.options, $.fn.bootstrapTable.locales[this.options.locale]);
            } else if ($.fn.bootstrapTable.locales[parts.join("-")]) {
                // locale with sep set to - (in case original was specified with _)
                $.extend(this.options, $.fn.bootstrapTable.locales[parts.join("-")]);
            } else if ($.fn.bootstrapTable.locales[parts[0]]) {
                // short locale language code (i.e. 'en')
                $.extend(this.options, $.fn.bootstrapTable.locales[parts[0]]);
            }
        }
    };

    BootstrapTable.prototype.initContainer = function() {
        this.$container = $([
            '<div class="bootstrap-table">',
            '<div class="fixed-table-toolbar"></div>',
            this.options.paginationVAlign === "top" || this.options.paginationVAlign === "both"
            ? '<div class="fixed-table-pagination" style="clear: both;"></div>'
            : "",
            '<div class="fixed-table-container">',
            '<div class="fixed-table-header"><table></table></div>',
            '<div class="fixed-table-body">',
            '<div class="fixed-table-loading">',
            this.options.formatLoadingMessage(),
            "</div>",
            "</div>",
            '<div class="fixed-table-footer"><table><tr></tr></table></div>',
            this.options.paginationVAlign === "bottom" || this.options.paginationVAlign === "both"
            ? '<div class="fixed-table-pagination"></div>'
            : "",
            "</div>",
            "</div>"
        ].join(""));

        this.$container.insertAfter(this.$el);
        this.$tableContainer = this.$container.find(".fixed-table-container");
        this.$tableHeader = this.$container.find(".fixed-table-header");
        this.$tableBody = this.$container.find(".fixed-table-body");
        this.$tableLoading = this.$container.find(".fixed-table-loading");
        this.$tableFooter = this.$container.find(".fixed-table-footer");
        this.$toolbar = this.$container.find(".fixed-table-toolbar");
        this.$pagination = this.$container.find(".fixed-table-pagination");

        this.$tableBody.append(this.$el);
        this.$container.after('<div class="clearfix"></div>');

        this.$el.addClass(this.options.classes);
        if (this.options.striped) {
            this.$el.addClass("table-striped");
        }
        if ($.inArray("table-no-bordered", this.options.classes.split(" ")) !== -1) {
            this.$tableContainer.addClass("table-no-bordered");
        }
    };

    BootstrapTable.prototype.initTable = function() {
        var that = this,
            columns = [],
            data = [];

        this.$header = this.$el.find(">thead");
        if (!this.$header.length) {
            this.$header = $("<thead></thead>").appendTo(this.$el);
        }
        this.$header.find("tr").each(function() {
            var column = [];

            $(this).find("th").each(function() {
                // Fix #2014 - getFieldIndex and elsewhere assume this is string, causes issues if not
                if (typeof $(this).data("field") !== "undefined") {
                    $(this).data("field", $(this).data("field") + "");
                }
                column.push($.extend({},
                    {
                        title: $(this).html(),
                        'class': $(this).attr("class"),
                        titleTooltip: $(this).attr("title"),
                        rowspan: $(this).attr("rowspan") ? +$(this).attr("rowspan") : undefined,
                        colspan: $(this).attr("colspan") ? +$(this).attr("colspan") : undefined
                    },
                    $(this).data()));
            });
            columns.push(column);
        });
        if (!$.isArray(this.options.columns[0])) {
            this.options.columns = [this.options.columns];
        }
        this.options.columns = $.extend(true, [], columns, this.options.columns);
        this.columns = [];

        setFieldIndex(this.options.columns);
        $.each(this.options.columns,
            function(i, columns) {
                $.each(columns,
                    function(j, column) {
                        column = $.extend({}, BootstrapTable.COLUMN_DEFAULTS, column);

                        if (typeof column.fieldIndex !== "undefined") {
                            that.columns[column.fieldIndex] = column;
                        }

                        that.options.columns[i][j] = column;
                    });
            });

        // if options.data is setting, do not process tbody data
        if (this.options.data.length) {
            return;
        }

        var m = [];
        this.$el.find(">tbody>tr").each(function(y) {
            var row = {};

            // save tr's id, class and data-* attributes
            row._id = $(this).attr("id");
            row._class = $(this).attr("class");
            row._data = getRealDataAttr($(this).data());

            $(this).find(">td").each(function(x) {
                var $this = $(this),
                    cspan = +$this.attr("colspan") || 1,
                    rspan = +$this.attr("rowspan") || 1,
                    tx,
                    ty;

                for (; m[y] && m[y][x]; x++); //skip already occupied cells in current row

                for (tx = x; tx < x + cspan; tx++) { //mark matrix elements occupied by current cell with true
                    for (ty = y; ty < y + rspan; ty++) {
                        if (!m[ty]) { //fill missing rows
                            m[ty] = [];
                        }
                        m[ty][tx] = true;
                    }
                }

                var field = that.columns[x].field;

                row[field] = $(this).html();
                // save td's id, class and data-* attributes
                row["_" + field + "_id"] = $(this).attr("id");
                row["_" + field + "_class"] = $(this).attr("class");
                row["_" + field + "_rowspan"] = $(this).attr("rowspan");
                row["_" + field + "_colspan"] = $(this).attr("colspan");
                row["_" + field + "_title"] = $(this).attr("title");
                row["_" + field + "_data"] = getRealDataAttr($(this).data());
            });
            data.push(row);
        });
        this.options.data = data;
        if (data.length) this.fromHtml = true;
    };

    BootstrapTable.prototype.initHeader = function() {
        var that = this,
            visibleColumns = {},
            html = [];

        this.header = {
            fields: [],
            styles: [],
            classes: [],
            formatters: [],
            events: [],
            sorters: [],
            sortNames: [],
            cellStyles: [],
            searchables: []
        };

        $.each(this.options.columns,
            function(i, columns) {
                html.push("<tr>");

                if (i === 0 && !that.options.cardView && that.options.detailView) {
                    html.push(sprintf('<th class="detail" rowspan="%s"><div class="fht-cell"></div></th>',
                        that.options.columns.length));
                }

                $.each(columns,
                    function(j, column) {
                        var text = "",
                            halign = "", // header align style
                            align = "", // body align style
                            style = "",
                            class_ = sprintf(' class="%s"', column["class"]),
                            order = that.options.sortOrder || column.order,
                            unitWidth = "px",
                            width = column.width;

                        if (column.width !== undefined && (!that.options.cardView)) {
                            if (typeof column.width === "string") {
                                if (column.width.indexOf("%") !== -1) {
                                    unitWidth = "%";
                                }
                            }
                        }
                        if (column.width && typeof column.width === "string") {
                            width = column.width.replace("%", "").replace("px", "");
                        }

                        halign = sprintf("text-align: %s; ", column.halign ? column.halign : column.align);
                        align = sprintf("text-align: %s; ", column.align);
                        style = sprintf("vertical-align: %s; ", column.valign);
                        style += sprintf("width: %s; ",
                            (column.checkbox || column.radio) && !width
                            ? "36px"
                            : (width ? width + unitWidth : undefined));

                        if (typeof column.fieldIndex !== "undefined") {
                            that.header.fields[column.fieldIndex] = column.field;
                            that.header.styles[column.fieldIndex] = align + style;
                            that.header.classes[column.fieldIndex] = class_;
                            that.header.formatters[column.fieldIndex] = column.formatter;
                            that.header.events[column.fieldIndex] = column.events;
                            that.header.sorters[column.fieldIndex] = column.sorter;
                            that.header.sortNames[column.fieldIndex] = column.sortName;
                            that.header.cellStyles[column.fieldIndex] = column.cellStyle;
                            that.header.searchables[column.fieldIndex] = column.searchable;

                            if (!column.visible) {
                                return;
                            }

                            if (that.options.cardView && (!column.cardVisible)) {
                                return;
                            }

                            visibleColumns[column.field] = column;
                        }

                        html.push("<th" + sprintf(' title="%s"', column.titleTooltip),
                            column.checkbox || column.radio
                            ? sprintf(' class="bs-checkbox %s"', column["class"] || "")
                            : class_,
                            sprintf(' style="%s"', halign + style),
                            sprintf(' rowspan="%s"', column.rowspan),
                            sprintf(' colspan="%s"', column.colspan),
                            sprintf(' data-field="%s"', column.field),
                            ">");

                        html.push(sprintf('<div class="th-inner %s">',
                            that.options.sortable && column.sortable ? "sortable both" : ""));

                        text = that.options.escape ? escapeHTML(column.title) : column.title;

                        if (column.checkbox) {
                            if (!that.options.singleSelect && that.options.checkboxHeader) {
                                text = '<input name="btSelectAll" type="checkbox" />';
                            }
                            that.header.stateField = column.field;
                        }
                        if (column.radio) {
                            text = "";
                            that.header.stateField = column.field;
                            that.options.singleSelect = true;
                        }

                        html.push(text);
                        html.push("</div>");
                        html.push('<div class="fht-cell"></div>');
                        html.push("</div>");
                        html.push("</th>");
                    });
                html.push("</tr>");
            });

        this.$header.html(html.join(""));
        this.$header.find("th[data-field]").each(function(i) {
            $(this).data(visibleColumns[$(this).data("field")]);
        });
        this.$container.off("click", ".th-inner").on("click",
            ".th-inner",
            function(event) {
                var target = $(this);

                if (that.options.detailView) {
                    if (target.closest(".bootstrap-table")[0] !== that.$container[0])
                        return false;
                }

                if (that.options.sortable && target.parent().data().sortable) {
                    that.onSort(event);
                }
            });

        this.$header.children().children().off("keypress").on("keypress",
            function(event) {
                if (that.options.sortable && $(this).data().sortable) {
                    var code = event.keyCode || event.which;
                    if (code == 13) { //Enter keycode
                        that.onSort(event);
                    }
                }
            });

        $(window).off("resize.bootstrap-table");
        if (!this.options.showHeader || this.options.cardView) {
            this.$header.hide();
            this.$tableHeader.hide();
            this.$tableLoading.css("top", 0);
        } else {
            this.$header.show();
            this.$tableHeader.show();
            this.$tableLoading.css("top", this.$header.outerHeight() + 1);
            // Assign the correct sortable arrow
            this.getCaret();
            $(window).on("resize.bootstrap-table", $.proxy(this.resetWidth, this));
        }

        this.$selectAll = this.$header.find('[name="btSelectAll"]');
        this.$selectAll.off("click").on("click",
            function() {
                var checked = $(this).prop("checked");
                that[checked ? "checkAll" : "uncheckAll"]();
                that.updateSelected();
            });
    };

    BootstrapTable.prototype.initFooter = function() {
        if (!this.options.showFooter || this.options.cardView) {
            this.$tableFooter.hide();
        } else {
            this.$tableFooter.show();
        }
    };

    /**
     * @param data
     * @param type: append / prepend
     */
    BootstrapTable.prototype.initData = function(data, type) {
        if (type === "append") {
            this.data = this.data.concat(data);
        } else if (type === "prepend") {
            this.data = [].concat(data).concat(this.data);
        } else {
            this.data = data || this.options.data;
        }

        // Fix #839 Records deleted when adding new row on filtered table
        if (type === "append") {
            this.options.data = this.options.data.concat(data);
        } else if (type === "prepend") {
            this.options.data = [].concat(data).concat(this.options.data);
        } else {
            this.options.data = this.data;
        }

        if (this.options.sidePagination === "server") {
            return;
        }
        this.initSort();
    };

    BootstrapTable.prototype.initSort = function() {
        var that = this,
            name = this.options.sortName,
            order = this.options.sortOrder === "desc" ? -1 : 1,
            index = $.inArray(this.options.sortName, this.header.fields),
            timeoutId = 0;

        if (this.options.customSort !== $.noop) {
            this.options.customSort.apply(this, [this.options.sortName, this.options.sortOrder]);
            return;
        }

        if (index !== -1) {
            if (this.options.sortStable) {
                $.each(this.data,
                    function(i, row) {
                        if (!row.hasOwnProperty("_position")) row._position = i;
                    });
            }

            this.data.sort(function(a, b) {
                if (that.header.sortNames[index]) {
                    name = that.header.sortNames[index];
                }
                var aa = getItemField(a, name, that.options.escape),
                    bb = getItemField(b, name, that.options.escape),
                    value = calculateObjectValue(that.header, that.header.sorters[index], [aa, bb]);

                if (value !== undefined) {
                    return order * value;
                }

                // Fix #161: undefined or null string sort bug.
                if (aa === undefined || aa === null) {
                    aa = "";
                }
                if (bb === undefined || bb === null) {
                    bb = "";
                }

                if (that.options.sortStable && aa === bb) {
                    aa = a._position;
                    bb = b._position;
                }

                // IF both values are numeric, do a numeric comparison
                if ($.isNumeric(aa) && $.isNumeric(bb)) {
                    // Convert numerical values form string to float.
                    aa = parseFloat(aa);
                    bb = parseFloat(bb);
                    if (aa < bb) {
                        return order * -1;
                    }
                    return order;
                }

                if (aa === bb) {
                    return 0;
                }

                // If value is not a string, convert to string
                if (typeof aa !== "string") {
                    aa = aa.toString();
                }

                if (aa.localeCompare(bb) === -1) {
                    return order * -1;
                }

                return order;
            });

            if (this.options.sortClass !== undefined) {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(function() {
                        that.$el.removeClass(that.options.sortClass);
                        var index = that.$header.find(sprintf('[data-field="%s"]',
                                that.options.sortName).index() +
                            1);
                        that.$el.find(sprintf("tr td:nth-child(%s)", index))
                            .addClass(that.options.sortClass);
                    },
                    250);
            }
        }
    };

    BootstrapTable.prototype.onSort = function(event) {
        var $this = event.type === "keypress" ? $(event.currentTarget) : $(event.currentTarget).parent(),
            $this_ = this.$header.find("th").eq($this.index());

        this.$header.add(this.$header_).find("span.order").remove();

        if (this.options.sortName === $this.data("field")) {
            this.options.sortOrder = this.options.sortOrder === "asc" ? "desc" : "asc";
        } else {
            this.options.sortName = $this.data("field");
            this.options.sortOrder = $this.data("order") === "asc" ? "desc" : "asc";
        }
        this.trigger("sort", this.options.sortName, this.options.sortOrder);

        $this.add($this_).data("order", this.options.sortOrder);

        // Assign the correct sortable arrow
        this.getCaret();

        if (this.options.sidePagination === "server") {
            this.initServer(this.options.silentSort);
            return;
        }

        this.initSort();
        this.initBody();
    };

    BootstrapTable.prototype.initToolbar = function() {
        var that = this,
            html = [],
            timeoutId = 0,
            $keepOpen,
            $search,
            switchableCount = 0;

        if (this.$toolbar.find(".bs-bars").children().length) {
            $("body").append($(this.options.toolbar));
        }
        this.$toolbar.html("");

        if (typeof this.options.toolbar === "string" || typeof this.options.toolbar === "object") {
            $(sprintf('<div class="bs-bars pull-%s"></div>', this.options.toolbarAlign))
                .appendTo(this.$toolbar)
                .append($(this.options.toolbar));
        }

        // showColumns, showToggle, showRefresh
        html = [
            sprintf('<div class="columns columns-%s btn-group pull-%s">',
                this.options.buttonsAlign,
                this.options.buttonsAlign)
        ];

        if (typeof this.options.icons === "string") {
            this.options.icons = calculateObjectValue(null, this.options.icons);
        }

        if (this.options.showPaginationSwitch) {
            html.push(sprintf('<button class="btn' +
                    sprintf(" btn-%s", this.options.buttonsClass) +
                    sprintf(" btn-%s", this.options.iconSize) +
                    '" type="button" name="paginationSwitch" aria-label="pagination Switch" title="%s">',
                    this.options.formatPaginationSwitch()),
                sprintf('<i class="%s %s"></i>', this.options.iconsPrefix, this.options.icons.paginationSwitchDown),
                "</button>");
        }

        if (this.options.showRefresh) {
            html.push(sprintf('<button class="btn' +
                    sprintf(" btn-%s", this.options.buttonsClass) +
                    sprintf(" btn-%s", this.options.iconSize) +
                    '" type="button" name="refresh" aria-label="refresh" title="%s">',
                    this.options.formatRefresh()),
                sprintf('<i class="%s %s"></i>', this.options.iconsPrefix, this.options.icons.refresh),
                "</button>");
        }

        if (this.options.showToggle) {
            html.push(sprintf('<button class="btn' +
                    sprintf(" btn-%s", this.options.buttonsClass) +
                    sprintf(" btn-%s", this.options.iconSize) +
                    '" type="button" name="toggle" aria-label="toggle" title="%s">',
                    this.options.formatToggle()),
                sprintf('<i class="%s %s"></i>', this.options.iconsPrefix, this.options.icons.toggle),
                "</button>");
        }

        if (this.options.showColumns) {
            html.push(sprintf('<div class="keep-open btn-group" title="%s">',
                    this.options.formatColumns()),
                '<button type="button" aria-label="columns" class="btn' +
                sprintf(" btn-%s", this.options.buttonsClass) +
                sprintf(" btn-%s", this.options.iconSize) +
                ' dropdown-toggle" data-toggle="dropdown">',
                sprintf('<i class="%s %s"></i>', this.options.iconsPrefix, this.options.icons.columns),
                ' <span class="caret"></span>',
                "</button>",
                '<ul class="dropdown-menu" role="menu">');

            $.each(this.columns,
                function(i, column) {
                    if (column.radio || column.checkbox) {
                        return;
                    }

                    if (that.options.cardView && !column.cardVisible) {
                        return;
                    }

                    var checked = column.visible ? ' checked="checked"' : "";

                    if (column.switchable) {
                        html.push(sprintf('<li role="menuitem">' +
                            '<label><input type="checkbox" data-field="%s" value="%s"%s> %s</label>' +
                            "</li>",
                            column.field,
                            i,
                            checked,
                            column.title));
                        switchableCount++;
                    }
                });
            html.push("</ul>",
                "</div>");
        }

        html.push("</div>");

        // Fix #188: this.showToolbar is for extensions
        if (this.showToolbar || html.length > 2) {
            this.$toolbar.append(html.join(""));
        }

        if (this.options.showPaginationSwitch) {
            this.$toolbar.find('button[name="paginationSwitch"]')
                .off("click").on("click", $.proxy(this.togglePagination, this));
        }

        if (this.options.showRefresh) {
            this.$toolbar.find('button[name="refresh"]')
                .off("click").on("click", $.proxy(this.refresh, this));
        }

        if (this.options.showToggle) {
            this.$toolbar.find('button[name="toggle"]')
                .off("click").on("click",
                    function() {
                        that.toggleView();
                    });
        }

        if (this.options.showColumns) {
            $keepOpen = this.$toolbar.find(".keep-open");

            if (switchableCount <= this.options.minimumCountColumns) {
                $keepOpen.find("input").prop("disabled", true);
            }

            $keepOpen.find("li").off("click").on("click",
                function(event) {
                    event.stopImmediatePropagation();
                });
            $keepOpen.find("input").off("click").on("click",
                function() {
                    var $this = $(this);

                    that.toggleColumn($(this).val(), $this.prop("checked"), false);
                    that.trigger("column-switch", $(this).data("field"), $this.prop("checked"));
                });
        }

        if (this.options.search) {
            html = [];
            html.push(
                '<div class="pull-' + this.options.searchAlign + ' search">',
                sprintf('<input class="form-control' +
                    sprintf(" input-%s", this.options.iconSize) +
                    '" type="text" placeholder="%s">',
                    this.options.formatSearch()),
                "</div>");

            this.$toolbar.append(html.join(""));
            $search = this.$toolbar.find(".search input");
            $search.off("keyup drop blur").on("keyup drop blur",
                function(event) {
                    if (that.options.searchOnEnterKey && event.keyCode !== 13) {
                        return;
                    }

                    if ($.inArray(event.keyCode, [37, 38, 39, 40]) > -1) {
                        return;
                    }

                    clearTimeout(timeoutId); // doesn't matter if it's 0
                    timeoutId = setTimeout(function() {
                            that.onSearch(event);
                        },
                        that.options.searchTimeOut);
                });

            if (isIEBrowser()) {
                $search.off("mouseup").on("mouseup",
                    function(event) {
                        clearTimeout(timeoutId); // doesn't matter if it's 0
                        timeoutId = setTimeout(function() {
                                that.onSearch(event);
                            },
                            that.options.searchTimeOut);
                    });
            }
        }
    };

    BootstrapTable.prototype.onSearch = function(event) {
        var text = $.trim($(event.currentTarget).val());

        // trim search input
        if (this.options.trimOnSearch && $(event.currentTarget).val() !== text) {
            $(event.currentTarget).val(text);
        }

        if (text === this.searchText) {
            return;
        }
        this.searchText = text;
        this.options.searchText = text;
        this.options.pageNumber = 1;
        this.initSearch();
        this.updatePagination();
        this.trigger("search", text);
    };

    BootstrapTable.prototype.initSearch = function() {
        var that = this;

        if (this.options.sidePagination !== "server") {
            if (this.options.customSearch !== $.noop) {
                this.options.customSearch.apply(this, [this.searchText]);
                return;
            }

            var s = this.searchText &&
                (this.options.escape ? escapeHTML(this.searchText) : this.searchText).toLowerCase();
            var f = $.isEmptyObject(this.filterColumns) ? null : this.filterColumns;

            // Check filter
            this.data = f
                ? $.grep(this.options.data,
                    function(item, i) {
                        for (var key in f) {
                            if ($.isArray(f[key]) && $.inArray(item[key], f[key]) === -1 ||
                                !$.isArray(f[key]) && item[key] !== f[key]) {
                                return false;
                            }
                        }
                        return true;
                    })
                : this.options.data;

            this.data = s
                ? $.grep(this.data,
                    function(item, i) {
                        for (var j = 0; j < that.header.fields.length; j++) {

                            if (!that.header.searchables[j]) {
                                continue;
                            }

                            var key = $.isNumeric(that.header.fields[j])
                                ? parseInt(that.header.fields[j], 10)
                                : that.header.fields[j];
                            var column = that.columns[getFieldIndex(that.columns, key)];
                            var value;

                            if (typeof key === "string") {
                                value = item;
                                var props = key.split(".");
                                for (var prop_index = 0; prop_index < props.length; prop_index++) {
                                    value = value[props[prop_index]];
                                }

                                // Fix #142: respect searchForamtter boolean
                                if (column && column.searchFormatter) {
                                    value = calculateObjectValue(column,
                                        that.header.formatters[j],
                                        [value, item, i],
                                        value);
                                }
                            } else {
                                value = item[key];
                            }

                            if (typeof value === "string" || typeof value === "number") {
                                if (that.options.strictSearch) {
                                    if ((value + "").toLowerCase() === s) {
                                        return true;
                                    }
                                } else {
                                    if ((value + "").toLowerCase().indexOf(s) !== -1) {
                                        return true;
                                    }
                                }
                            }
                        }
                        return false;
                    })
                : this.data;
        }
    };

    BootstrapTable.prototype.initPagination = function() {
        if (!this.options.pagination) {
            this.$pagination.hide();
            return;
        } else {
            this.$pagination.show();
        }

        var that = this,
            html = [],
            $allSelected = false,
            i,
            from,
            to,
            $pageList,
            $first,
            $pre,
            $next,
            $last,
            $number,
            data = this.getData(),
            pageList = this.options.pageList;

        if (this.options.sidePagination !== "server") {
            this.options.totalRows = data.length;
        }

        this.totalPages = 0;
        if (this.options.totalRows) {
            if (this.options.pageSize === this.options.formatAllRows()) {
                this.options.pageSize = this.options.totalRows;
                $allSelected = true;
            } else if (this.options.pageSize === this.options.totalRows) {
                // Fix #667 Table with pagination,
                // multiple pages and a search that matches to one page throws exception
                var pageLst = typeof this.options.pageList === "string"
                    ? this.options.pageList.replace("[", "").replace("]", "")
                    .replace(/ /g, "").toLowerCase().split(",")
                    : this.options.pageList;
                if ($.inArray(this.options.formatAllRows().toLowerCase(), pageLst) > -1) {
                    $allSelected = true;
                }
            }

            this.totalPages = ~~((this.options.totalRows - 1) / this.options.pageSize) + 1;

            this.options.totalPages = this.totalPages;
        }
        if (this.totalPages > 0 && this.options.pageNumber > this.totalPages) {
            this.options.pageNumber = this.totalPages;
        }

        this.pageFrom = (this.options.pageNumber - 1) * this.options.pageSize + 1;
        this.pageTo = this.options.pageNumber * this.options.pageSize;
        if (this.pageTo > this.options.totalRows) {
            this.pageTo = this.options.totalRows;
        }

        html.push(
            '<div class="pull-' + this.options.paginationDetailHAlign + ' pagination-detail">',
            '<span class="pagination-info">',
            this.options.onlyInfoPagination
            ? this.options.formatDetailPagination(this.options.totalRows)
            : this.options.formatShowingRows(this.pageFrom, this.pageTo, this.options.totalRows),
            "</span>");

        if (!this.options.onlyInfoPagination) {
            html.push('<span class="page-list">');

            var pageNumber = [
                sprintf('<span class="btn-group %s">',
                    this.options.paginationVAlign === "top" || this.options.paginationVAlign === "both"
                    ? "dropdown"
                    : "dropup"),
                '<button type="button" class="btn' +
                sprintf(" btn-%s", this.options.buttonsClass) +
                sprintf(" btn-%s", this.options.iconSize) +
                ' dropdown-toggle" data-toggle="dropdown">',
                '<span class="page-size">',
                $allSelected ? this.options.formatAllRows() : this.options.pageSize,
                "</span>",
                ' <span class="caret"></span>',
                "</button>",
                '<ul class="dropdown-menu" role="menu">'
            ];

            if (typeof this.options.pageList === "string") {
                var list = this.options.pageList.replace("[", "").replace("]", "")
                    .replace(/ /g, "").split(",");

                pageList = [];
                $.each(list,
                    function(i, value) {
                        pageList.push(value.toUpperCase() === that.options.formatAllRows().toUpperCase()
                            ? that.options.formatAllRows()
                            : +value);
                    });
            }

            $.each(pageList,
                function(i, page) {
                    if (!that.options.smartDisplay || i === 0 || pageList[i - 1] < that.options.totalRows) {
                        var active;
                        if ($allSelected) {
                            active = page === that.options.formatAllRows() ? ' class="active"' : "";
                        } else {
                            active = page === that.options.pageSize ? ' class="active"' : "";
                        }
                        pageNumber.push(sprintf('<li role="menuitem"%s><a href="#">%s</a></li>', active, page));
                    }
                });
            pageNumber.push("</ul></span>");

            html.push(this.options.formatRecordsPerPage(pageNumber.join("")));
            html.push("</span>");

            html.push("</div>",
                '<div class="pull-' + this.options.paginationHAlign + ' pagination">',
                '<ul class="pagination' + sprintf(" pagination-%s", this.options.iconSize) + '">',
                '<li class="page-pre"><a href="#">' + this.options.paginationPreText + "</a></li>");

            if (this.totalPages < 5) {
                from = 1;
                to = this.totalPages;
            } else {
                from = this.options.pageNumber - 2;
                to = from + 4;
                if (from < 1) {
                    from = 1;
                    to = 5;
                }
                if (to > this.totalPages) {
                    to = this.totalPages;
                    from = to - 4;
                }
            }

            if (this.totalPages >= 6) {
                if (this.options.pageNumber >= 3) {
                    html.push('<li class="page-first' + (1 === this.options.pageNumber ? " active" : "") + '">',
                        '<a href="#">',
                        1,
                        "</a>",
                        "</li>");

                    from++;
                }

                if (this.options.pageNumber >= 4) {
                    if (this.options.pageNumber == 4 || this.totalPages == 6 || this.totalPages == 7) {
                        from--;
                    } else {
                        html.push('<li class="page-first-separator disabled">',
                            '<a href="#">...</a>',
                            "</li>");
                    }

                    to--;
                }
            }

            if (this.totalPages >= 7) {
                if (this.options.pageNumber >= (this.totalPages - 2)) {
                    from--;
                }
            }

            if (this.totalPages == 6) {
                if (this.options.pageNumber >= (this.totalPages - 2)) {
                    to++;
                }
            } else if (this.totalPages >= 7) {
                if (this.totalPages == 7 || this.options.pageNumber >= (this.totalPages - 3)) {
                    to++;
                }
            }

            for (i = from; i <= to; i++) {
                html.push('<li class="page-number' + (i === this.options.pageNumber ? " active" : "") + '">',
                    '<a href="#">',
                    i,
                    "</a>",
                    "</li>");
            }

            if (this.totalPages >= 8) {
                if (this.options.pageNumber <= (this.totalPages - 4)) {
                    html.push('<li class="page-last-separator disabled">',
                        '<a href="#">...</a>',
                        "</li>");
                }
            }

            if (this.totalPages >= 6) {
                if (this.options.pageNumber <= (this.totalPages - 3)) {
                    html.push('<li class="page-last' +
                        (this.totalPages === this.options.pageNumber ? " active" : "") +
                        '">',
                        '<a href="#">',
                        this.totalPages,
                        "</a>",
                        "</li>");
                }
            }

            html.push(
                '<li class="page-next"><a href="#">' + this.options.paginationNextText + "</a></li>",
                "</ul>",
                "</div>");
        }
        this.$pagination.html(html.join(""));

        if (!this.options.onlyInfoPagination) {
            $pageList = this.$pagination.find(".page-list a");
            $first = this.$pagination.find(".page-first");
            $pre = this.$pagination.find(".page-pre");
            $next = this.$pagination.find(".page-next");
            $last = this.$pagination.find(".page-last");
            $number = this.$pagination.find(".page-number");

            if (this.options.smartDisplay) {
                if (this.totalPages <= 1) {
                    this.$pagination.find("div.pagination").hide();
                }
                if (pageList.length < 2 || this.options.totalRows <= pageList[0]) {
                    this.$pagination.find("span.page-list").hide();
                }

                // when data is empty, hide the pagination
                this.$pagination[this.getData().length ? "show" : "hide"]();
            }

            if (!this.options.paginationLoop) {
                if (this.options.pageNumber === 1) {
                    $pre.addClass("disabled");
                }
                if (this.options.pageNumber === this.totalPages) {
                    $next.addClass("disabled");
                }
            }

            if ($allSelected) {
                this.options.pageSize = this.options.formatAllRows();
            }
            $pageList.off("click").on("click", $.proxy(this.onPageListChange, this));
            $first.off("click").on("click", $.proxy(this.onPageFirst, this));
            $pre.off("click").on("click", $.proxy(this.onPagePre, this));
            $next.off("click").on("click", $.proxy(this.onPageNext, this));
            $last.off("click").on("click", $.proxy(this.onPageLast, this));
            $number.off("click").on("click", $.proxy(this.onPageNumber, this));
        }
    };

    BootstrapTable.prototype.updatePagination = function(event) {
        // Fix #171: IE disabled button can be clicked bug.
        if (event && $(event.currentTarget).hasClass("disabled")) {
            return;
        }

        if (!this.options.maintainSelected) {
            this.resetRows();
        }

        this.initPagination();
        if (this.options.sidePagination === "server") {
            this.initServer();
        } else {
            this.initBody();
        }

        this.trigger("page-change", this.options.pageNumber, this.options.pageSize);
    };

    BootstrapTable.prototype.onPageListChange = function(event) {
        var $this = $(event.currentTarget);

        $this.parent().addClass("active").siblings().removeClass("active");
        this.options.pageSize = $this.text().toUpperCase() === this.options.formatAllRows().toUpperCase()
            ? this.options.formatAllRows()
            : +$this.text();
        this.$toolbar.find(".page-size").text(this.options.pageSize);

        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.onPageFirst = function(event) {
        this.options.pageNumber = 1;
        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.onPagePre = function(event) {
        if ((this.options.pageNumber - 1) === 0) {
            this.options.pageNumber = this.options.totalPages;
        } else {
            this.options.pageNumber--;
        }
        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.onPageNext = function(event) {
        if ((this.options.pageNumber + 1) > this.options.totalPages) {
            this.options.pageNumber = 1;
        } else {
            this.options.pageNumber++;
        }
        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.onPageLast = function(event) {
        this.options.pageNumber = this.totalPages;
        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.onPageNumber = function(event) {
        if (this.options.pageNumber === +$(event.currentTarget).text()) {
            return;
        }
        this.options.pageNumber = +$(event.currentTarget).text();
        this.updatePagination(event);
        return false;
    };

    BootstrapTable.prototype.initRow = function(item, i, data, parentDom) {
        var that = this,
            key,
            html = [],
            style = {},
            csses = [],
            data_ = "",
            attributes = {},
            htmlAttributes = [];

        if ($.inArray(item, this.hiddenRows) > -1) {
            return;
        }

        style = calculateObjectValue(this.options, this.options.rowStyle, [item, i], style);

        if (style && style.css) {
            for (key in style.css) {
                csses.push(key + ": " + style.css[key]);
            }
        }

        attributes = calculateObjectValue(this.options,
            this.options.rowAttributes,
            [item, i],
            attributes);

        if (attributes) {
            for (key in attributes) {
                htmlAttributes.push(sprintf('%s="%s"', key, escapeHTML(attributes[key])));
            }
        }

        if (item._data && !$.isEmptyObject(item._data)) {
            $.each(item._data,
                function(k, v) {
                    // ignore data-index
                    if (k === "index") {
                        return;
                    }
                    data_ += sprintf(' data-%s="%s"', k, v);
                });
        }

        html.push("<tr",
            sprintf(" %s", htmlAttributes.join(" ")),
            sprintf(' id="%s"', $.isArray(item) ? undefined : item._id),
            sprintf(' class="%s"', style.classes || ($.isArray(item) ? undefined : item._class)),
            sprintf(' data-index="%s"', i),
            sprintf(' data-uniqueid="%s"', item[this.options.uniqueId]),
            sprintf("%s", data_),
            ">"
        );

        if (this.options.cardView) {
            html.push(sprintf('<td colspan="%s"><div class="card-views">', this.header.fields.length));
        }

        if (!this.options.cardView && this.options.detailView) {
            html.push("<td>",
                '<a class="detail-icon" href="#">',
                sprintf('<i class="%s %s"></i>', this.options.iconsPrefix, this.options.icons.detailOpen),
                "</a>",
                "</td>");
        }

        $.each(this.header.fields,
            function(j, field) {
                var text = "",
                    value_ = getItemField(item, field, that.options.escape),
                    value = "",
                    type = "",
                    cellStyle = {},
                    id_ = "",
                    class_ = that.header.classes[j],
                    data_ = "",
                    rowspan_ = "",
                    colspan_ = "",
                    title_ = "",
                    column = that.columns[j];

                if (that.fromHtml && typeof value_ === "undefined") {
                    return;
                }

                if (!column.visible) {
                    return;
                }

                if (that.options.cardView && (!column.cardVisible)) {
                    return;
                }

                if (column.escape) {
                    value_ = escapeHTML(value_);
                }

                style = sprintf('style="%s"', csses.concat(that.header.styles[j]).join("; "));

                // handle td's id and class
                if (item["_" + field + "_id"]) {
                    id_ = sprintf(' id="%s"', item["_" + field + "_id"]);
                }
                if (item["_" + field + "_class"]) {
                    class_ = sprintf(' class="%s"', item["_" + field + "_class"]);
                }
                if (item["_" + field + "_rowspan"]) {
                    rowspan_ = sprintf(' rowspan="%s"', item["_" + field + "_rowspan"]);
                }
                if (item["_" + field + "_colspan"]) {
                    colspan_ = sprintf(' colspan="%s"', item["_" + field + "_colspan"]);
                }
                if (item["_" + field + "_title"]) {
                    title_ = sprintf(' title="%s"', item["_" + field + "_title"]);
                }
                cellStyle = calculateObjectValue(that.header,
                    that.header.cellStyles[j],
                    [value_, item, i, field],
                    cellStyle);
                if (cellStyle.classes) {
                    class_ = sprintf(' class="%s"', cellStyle.classes);
                }
                if (cellStyle.css) {
                    var csses_ = [];
                    for (var key in cellStyle.css) {
                        csses_.push(key + ": " + cellStyle.css[key]);
                    }
                    style = sprintf('style="%s"', csses_.concat(that.header.styles[j]).join("; "));
                }

                value = calculateObjectValue(column,
                    that.header.formatters[j],
                    [value_, item, i],
                    value_);

                if (item["_" + field + "_data"] && !$.isEmptyObject(item["_" + field + "_data"])) {
                    $.each(item["_" + field + "_data"],
                        function(k, v) {
                            // ignore data-index
                            if (k === "index") {
                                return;
                            }
                            data_ += sprintf(' data-%s="%s"', k, v);
                        });
                }

                if (column.checkbox || column.radio) {
                    type = column.checkbox ? "checkbox" : type;
                    type = column.radio ? "radio" : type;

                    text = [
                        sprintf(that.options.cardView ? '<div class="card-view %s">' : '<td class="bs-checkbox %s">',
                            column["class"] || ""),
                        "<input" +
                        sprintf(' data-index="%s"', i) +
                        sprintf(' name="%s"', that.options.selectItemName) +
                        sprintf(' type="%s"', type) +
                        sprintf(' value="%s"', item[that.options.idField]) +
                        sprintf(' checked="%s"',
                            value === true ||
                            (value_ || value && value.checked)
                            ? "checked"
                            : undefined) +
                        sprintf(' disabled="%s"',
                            !column.checkboxEnabled ||
                            (value && value.disabled)
                            ? "disabled"
                            : undefined) +
                        " />",
                        that.header.formatters[j] && typeof value === "string" ? value : "",
                        that.options.cardView ? "</div>" : "</td>"
                    ].join("");

                    item[that.header.stateField] = value === true || (value && value.checked);
                } else {
                    value = typeof value === "undefined" || value === null ? that.options.undefinedText : value;

                    text = that.options.cardView
                        ? [
                            '<div class="card-view">',
                            that.options.showHeader
                            ? sprintf('<span class="title" %s>%s</span>',
                                style,
                                getPropertyFromOther(that.columns, "field", "title", field))
                            : "",
                            sprintf('<span class="value">%s</span>', value),
                            "</div>"
                        ].join("")
                        : [
                            sprintf("<td%s %s %s %s %s %s %s>",
                                id_,
                                class_,
                                style,
                                data_,
                                rowspan_,
                                colspan_,
                                title_),
                            value,
                            "</td>"
                        ].join("");

                    // Hide empty data on Card view when smartDisplay is set to true.
                    if (that.options.cardView && that.options.smartDisplay && value === "") {
                        // Should set a placeholder for event binding correct fieldIndex
                        text = '<div class="card-view"></div>';
                    }
                }

                html.push(text);
            });

        if (this.options.cardView) {
            html.push("</div></td>");
        }
        html.push("</tr>");

        return html.join(" ");
    };

    BootstrapTable.prototype.initBody = function(fixedScroll) {
        var that = this,
            html = [],
            data = this.getData();

        this.trigger("pre-body", data);

        this.$body = this.$el.find(">tbody");
        if (!this.$body.length) {
            this.$body = $("<tbody></tbody>").appendTo(this.$el);
        }

        //Fix #389 Bootstrap-table-flatJSON is not working

        if (!this.options.pagination || this.options.sidePagination === "server") {
            this.pageFrom = 1;
            this.pageTo = data.length;
        }

        var trFragments = $(document.createDocumentFragment());
        var hasTr;

        for (var i = this.pageFrom - 1; i < this.pageTo; i++) {
            var item = data[i];
            var tr = this.initRow(item, i, data, trFragments);
            hasTr = hasTr || !!tr;
            if (tr && tr !== true) {
                trFragments.append(tr);
            }
        }

        // show no records
        if (!hasTr) {
            trFragments.append('<tr class="no-records-found">' +
                sprintf('<td colspan="%s">%s</td>',
                    this.$header.find("th").length,
                    this.options.formatNoMatches()) +
                "</tr>");
        }

        this.$body.html(trFragments);

        if (!fixedScroll) {
            this.scrollTo(0);
        }

        // click to select by column
        this.$body.find("> tr[data-index] > td").off("click dblclick").on("click dblclick",
            function(e) {
                var $td = $(this),
                    $tr = $td.parent(),
                    item = that.data[$tr.data("index")],
                    index = $td[0].cellIndex,
                    fields = that.getVisibleFields(),
                    field = fields[that.options.detailView && !that.options.cardView ? index - 1 : index],
                    column = that.columns[getFieldIndex(that.columns, field)],
                    value = getItemField(item, field, that.options.escape);

                if ($td.find(".detail-icon").length) {
                    return;
                }

                that.trigger(e.type === "click" ? "click-cell" : "dbl-click-cell", field, value, item, $td);
                that.trigger(e.type === "click" ? "click-row" : "dbl-click-row", item, $tr, field);

                // if click to select - then trigger the checkbox/radio click
                if (e.type === "click" && that.options.clickToSelect && column.clickToSelect) {
                    var $selectItem = $tr.find(sprintf('[name="%s"]', that.options.selectItemName));
                    if ($selectItem.length) {
                        $selectItem[0].click(); // #144: .trigger('click') bug
                    }
                }
            });

        this.$body.find("> tr[data-index] > td > .detail-icon").off("click").on("click",
            function() {
                var $this = $(this),
                    $tr = $this.parent().parent(),
                    index = $tr.data("index"),
                    row = data[index]; // Fix #980 Detail view, when searching, returns wrong row

                // remove and update
                if ($tr.next().is("tr.detail-view")) {
                    $this.find("i").attr("class",
                        sprintf("%s %s", that.options.iconsPrefix, that.options.icons.detailOpen));
                    that.trigger("collapse-row", index, row);
                    $tr.next().remove();
                } else {
                    $this.find("i").attr("class",
                        sprintf("%s %s", that.options.iconsPrefix, that.options.icons.detailClose));
                    $tr.after(sprintf('<tr class="detail-view"><td colspan="%s"></td></tr>', $tr.find("td").length));
                    var $element = $tr.next().find("td");
                    var content = calculateObjectValue(that.options,
                        that.options.detailFormatter,
                        [index, row, $element],
                        "");
                    if ($element.length === 1) {
                        $element.append(content);
                    }
                    that.trigger("expand-row", index, row, $element);
                }
                that.resetView();
                return false;
            });

        this.$selectItem = this.$body.find(sprintf('[name="%s"]', this.options.selectItemName));
        this.$selectItem.off("click").on("click",
            function(event) {
                event.stopImmediatePropagation();

                var $this = $(this),
                    checked = $this.prop("checked"),
                    row = that.data[$this.data("index")];

                if (that.options.maintainSelected && $(this).is(":radio")) {
                    $.each(that.options.data,
                        function(i, row) {
                            row[that.header.stateField] = false;
                        });
                }

                row[that.header.stateField] = checked;

                if (that.options.singleSelect) {
                    that.$selectItem.not(this).each(function() {
                        that.data[$(this).data("index")][that.header.stateField] = false;
                    });
                    that.$selectItem.filter(":checked").not(this).prop("checked", false);
                }

                that.updateSelected();
                that.trigger(checked ? "check" : "uncheck", row, $this);
            });

        $.each(this.header.events,
            function(i, events) {
                if (!events) {
                    return;
                }
                // fix bug, if events is defined with namespace
                if (typeof events === "string") {
                    events = calculateObjectValue(null, events);
                }

                var field = that.header.fields[i],
                    fieldIndex = $.inArray(field, that.getVisibleFields());

                if (that.options.detailView && !that.options.cardView) {
                    fieldIndex += 1;
                }

                for (var key in events) {
                    that.$body.find(">tr:not(.no-records-found)").each(function() {
                        var $tr = $(this),
                            $td = $tr.find(that.options.cardView ? ".card-view" : "td").eq(fieldIndex),
                            index = key.indexOf(" "),
                            name = key.substring(0, index),
                            el = key.substring(index + 1),
                            func = events[key];

                        $td.find(el).off(name).on(name,
                            function(e) {
                                var index = $tr.data("index"),
                                    row = that.data[index],
                                    value = row[field];

                                func.apply(this, [e, value, row, index]);
                            });
                    });
                }
            });

        this.updateSelected();
        this.resetView();

        this.trigger("post-body", data);
    };

    BootstrapTable.prototype.initServer = function(silent, query, url) {
        var that = this,
            data = {},
            params = {
                searchText: this.searchText,
                sortName: this.options.sortName,
                sortOrder: this.options.sortOrder
            },
            request;

        if (this.options.pagination) {
            params.pageSize = this.options.pageSize === this.options.formatAllRows()
                ? this.options.totalRows
                : this.options.pageSize;
            params.pageNumber = this.options.pageNumber;
        }

        if (!(url || this.options.url) && !this.options.ajax) {
            return;
        }

        if (this.options.queryParamsType === "limit") {
            params = {
                search: params.searchText,
                sort: params.sortName,
                order: params.sortOrder
            };

            if (this.options.pagination) {
                params.offset = this.options.pageSize === this.options.formatAllRows()
                    ? 0
                    : this.options.pageSize * (this.options.pageNumber - 1);
                params.limit = this.options.pageSize === this.options.formatAllRows()
                    ? this.options.totalRows
                    : this.options.pageSize;
            }
        }

        if (!($.isEmptyObject(this.filterColumnsPartial))) {
            params.filter = JSON.stringify(this.filterColumnsPartial, null);
        }

        data = calculateObjectValue(this.options, this.options.queryParams, [params], data);

        $.extend(data, query || {});

        // false to stop request
        if (data === false) {
            return;
        }

        if (!silent) {
            this.$tableLoading.show();
        }
        request = $.extend({},
            calculateObjectValue(null, this.options.ajaxOptions),
            {
                type: this.options.method,
                url: url || this.options.url,
                data: this.options.contentType === "application/json" && this.options.method === "post"
                    ? JSON.stringify(data)
                    : data,
                cache: this.options.cache,
                contentType: this.options.contentType,
                dataType: this.options.dataType,
                success: function(res) {
                    res = calculateObjectValue(that.options, that.options.responseHandler, [res], res);

                    that.load(res);
                    that.trigger("load-success", res);
                    if (!silent) that.$tableLoading.hide();
                },
                error: function(res) {
                    that.trigger("load-error", res.status, res);
                    if (!silent) that.$tableLoading.hide();
                }
            });

        if (this.options.ajax) {
            calculateObjectValue(this, this.options.ajax, [request], null);
        } else {
            if (this._xhr && this._xhr.readyState !== 4) {
                this._xhr.abort();
            }
            this._xhr = $.ajax(request);
        }
    };

    BootstrapTable.prototype.initSearchText = function() {
        if (this.options.search) {
            if (this.options.searchText !== "") {
                var $search = this.$toolbar.find(".search input");
                $search.val(this.options.searchText);
                this.onSearch({ currentTarget: $search });
            }
        }
    };

    BootstrapTable.prototype.getCaret = function() {
        var that = this;

        $.each(this.$header.find("th"),
            function(i, th) {
                $(th).find(".sortable").removeClass("desc asc")
                    .addClass($(th).data("field") === that.options.sortName ? that.options.sortOrder : "both");
            });
    };

    BootstrapTable.prototype.updateSelected = function() {
        var checkAll = this.$selectItem.filter(":enabled").length &&
            this.$selectItem.filter(":enabled").length ===
            this.$selectItem.filter(":enabled").filter(":checked").length;

        this.$selectAll.add(this.$selectAll_).prop("checked", checkAll);

        this.$selectItem.each(function() {
            $(this).closest("tr")[$(this).prop("checked") ? "addClass" : "removeClass"]("selected");
        });
    };

    BootstrapTable.prototype.updateRows = function() {
        var that = this;

        this.$selectItem.each(function() {
            that.data[$(this).data("index")][that.header.stateField] = $(this).prop("checked");
        });
    };

    BootstrapTable.prototype.resetRows = function() {
        var that = this;

        $.each(this.data,
            function(i, row) {
                that.$selectAll.prop("checked", false);
                that.$selectItem.prop("checked", false);
                if (that.header.stateField) {
                    row[that.header.stateField] = false;
                }
            });
        this.initHiddenRows();
    };

    BootstrapTable.prototype.trigger = function(name) {
        var args = Array.prototype.slice.call(arguments, 1);

        name += ".bs.table";
        this.options[BootstrapTable.EVENTS[name]].apply(this.options, args);
        this.$el.trigger($.Event(name), args);

        this.options.onAll(name, args);
        this.$el.trigger($.Event("all.bs.table"), [name, args]);
    };

    BootstrapTable.prototype.resetHeader = function() {
        // fix #61: the hidden table reset header bug.
        // fix bug: get $el.css('width') error sometime (height = 500)
        clearTimeout(this.timeoutId_);
        this.timeoutId_ = setTimeout($.proxy(this.fitHeader, this), this.$el.is(":hidden") ? 100 : 0);
    };

    BootstrapTable.prototype.fitHeader = function() {
        var that = this,
            fixedBody,
            scrollWidth,
            focused,
            focusedTemp;

        if (that.$el.is(":hidden")) {
            that.timeoutId_ = setTimeout($.proxy(that.fitHeader, that), 100);
            return;
        }
        fixedBody = this.$tableBody.get(0);

        scrollWidth = fixedBody.scrollWidth > fixedBody.clientWidth &&
            fixedBody.scrollHeight > fixedBody.clientHeight + this.$header.outerHeight()
            ? getScrollBarWidth()
            : 0;

        this.$el.css("margin-top", -this.$header.outerHeight());

        focused = $(":focus");
        if (focused.length > 0) {
            var $th = focused.parents("th");
            if ($th.length > 0) {
                var dataField = $th.attr("data-field");
                if (dataField !== undefined) {
                    var $headerTh = this.$header.find("[data-field='" + dataField + "']");
                    if ($headerTh.length > 0) {
                        $headerTh.find(":input").addClass("focus-temp");
                    }
                }
            }
        }

        this.$header_ = this.$header.clone(true, true);
        this.$selectAll_ = this.$header_.find('[name="btSelectAll"]');
        this.$tableHeader.css({
                'margin-right': scrollWidth
            }).find("table").css("width", this.$el.outerWidth())
            .html("").attr("class", this.$el.attr("class"))
            .append(this.$header_);


        focusedTemp = $(".focus-temp:visible:eq(0)");
        if (focusedTemp.length > 0) {
            focusedTemp.focus();
            this.$header.find(".focus-temp").removeClass("focus-temp");
        }

        // fix bug: $.data() is not working as expected after $.append()
        this.$header.find("th[data-field]").each(function(i) {
            that.$header_.find(sprintf('th[data-field="%s"]', $(this).data("field"))).data($(this).data());
        });

        var visibleFields = this.getVisibleFields(),
            $ths = this.$header_.find("th");

        this.$body.find(">tr:first-child:not(.no-records-found) > *").each(function(i) {
            var $this = $(this),
                index = i;

            if (that.options.detailView && !that.options.cardView) {
                if (i === 0) {
                    that.$header_.find("th.detail").find(".fht-cell").width($this.innerWidth());
                }
                index = i - 1;
            }

            var $th = that.$header_.find(sprintf('th[data-field="%s"]', visibleFields[index]));
            if ($th.length > 1) {
                $th = $($ths[$this[0].cellIndex]);
            }

            $th.find(".fht-cell").width($this.innerWidth());
        });
        // horizontal scroll event
        // TODO: it's probably better improving the layout than binding to scroll event
        this.$tableBody.off("scroll").on("scroll",
            function() {
                that.$tableHeader.scrollLeft($(this).scrollLeft());

                if (that.options.showFooter && !that.options.cardView) {
                    that.$tableFooter.scrollLeft($(this).scrollLeft());
                }
            });
        that.trigger("post-header");
    };

    BootstrapTable.prototype.resetFooter = function() {
        var that = this,
            data = that.getData(),
            html = [];

        if (!this.options.showFooter || this.options.cardView) { //do nothing
            return;
        }

        if (!this.options.cardView && this.options.detailView) {
            html.push('<td><div class="th-inner">&nbsp;</div><div class="fht-cell"></div></td>');
        }

        $.each(this.columns,
            function(i, column) {
                var key,
                    falign = "", // footer align style
                    valign = "",
                    csses = [],
                    style = {},
                    class_ = sprintf(' class="%s"', column["class"]);

                if (!column.visible) {
                    return;
                }

                if (that.options.cardView && (!column.cardVisible)) {
                    return;
                }

                falign = sprintf("text-align: %s; ", column.falign ? column.falign : column.align);
                valign = sprintf("vertical-align: %s; ", column.valign);

                style = calculateObjectValue(null, that.options.footerStyle);

                if (style && style.css) {
                    for (key in style.css) {
                        csses.push(key + ": " + style.css[key]);
                    }
                }

                html.push("<td", class_, sprintf(' style="%s"', falign + valign + csses.concat().join("; ")), ">");
                html.push('<div class="th-inner">');

                html.push(calculateObjectValue(column, column.footerFormatter, [data], "&nbsp;") || "&nbsp;");

                html.push("</div>");
                html.push('<div class="fht-cell"></div>');
                html.push("</div>");
                html.push("</td>");
            });

        this.$tableFooter.find("tr").html(html.join(""));
        this.$tableFooter.show();
        clearTimeout(this.timeoutFooter_);
        this.timeoutFooter_ = setTimeout($.proxy(this.fitFooter, this),
            this.$el.is(":hidden") ? 100 : 0);
    };

    BootstrapTable.prototype.fitFooter = function() {
        var that = this,
            $footerTd,
            elWidth,
            scrollWidth;

        clearTimeout(this.timeoutFooter_);
        if (this.$el.is(":hidden")) {
            this.timeoutFooter_ = setTimeout($.proxy(this.fitFooter, this), 100);
            return;
        }

        elWidth = this.$el.css("width");
        scrollWidth = elWidth > this.$tableBody.width() ? getScrollBarWidth() : 0;

        this.$tableFooter.css({
                'margin-right': scrollWidth
            }).find("table").css("width", elWidth)
            .attr("class", this.$el.attr("class"));

        $footerTd = this.$tableFooter.find("td");

        this.$body.find(">tr:first-child:not(.no-records-found) > *").each(function(i) {
            var $this = $(this);

            $footerTd.eq(i).find(".fht-cell").width($this.innerWidth());
        });
    };

    BootstrapTable.prototype.toggleColumn = function(index, checked, needUpdate) {
        if (index === -1) {
            return;
        }
        this.columns[index].visible = checked;
        this.initHeader();
        this.initSearch();
        this.initPagination();
        this.initBody();

        if (this.options.showColumns) {
            var $items = this.$toolbar.find(".keep-open input").prop("disabled", false);

            if (needUpdate) {
                $items.filter(sprintf('[value="%s"]', index)).prop("checked", checked);
            }

            if ($items.filter(":checked").length <= this.options.minimumCountColumns) {
                $items.filter(":checked").prop("disabled", true);
            }
        }
    };

    BootstrapTable.prototype.getVisibleFields = function() {
        var that = this,
            visibleFields = [];

        $.each(this.header.fields,
            function(j, field) {
                var column = that.columns[getFieldIndex(that.columns, field)];

                if (!column.visible) {
                    return;
                }
                visibleFields.push(field);
            });
        return visibleFields;
    };

    // PUBLIC FUNCTION DEFINITION
    // =======================

    BootstrapTable.prototype.resetView = function(params) {
        var padding = 0;

        if (params && params.height) {
            this.options.height = params.height;
        }

        this.$selectAll.prop("checked",
            this.$selectItem.length > 0 &&
            this.$selectItem.length === this.$selectItem.filter(":checked").length);

        if (this.options.height) {
            var toolbarHeight = this.$toolbar.outerHeight(true),
                paginationHeight = this.$pagination.outerHeight(true),
                height = this.options.height - toolbarHeight - paginationHeight;

            this.$tableContainer.css("height", height + "px");
        }

        if (this.options.cardView) {
            // remove the element css
            this.$el.css("margin-top", "0");
            this.$tableContainer.css("padding-bottom", "0");
            this.$tableFooter.hide();
            return;
        }

        if (this.options.showHeader && this.options.height) {
            this.$tableHeader.show();
            this.resetHeader();
            padding += this.$header.outerHeight();
        } else {
            this.$tableHeader.hide();
            this.trigger("post-header");
        }

        if (this.options.showFooter) {
            this.resetFooter();
            if (this.options.height) {
                padding += this.$tableFooter.outerHeight() + 1;
            }
        }

        // Assign the correct sortable arrow
        this.getCaret();
        this.$tableContainer.css("padding-bottom", padding + "px");
        this.trigger("reset-view");
    };

    BootstrapTable.prototype.getData = function(useCurrentPage) {
        return (this.searchText || !$.isEmptyObject(this.filterColumns) || !$.isEmptyObject(this.filterColumnsPartial))
            ? (useCurrentPage ? this.data.slice(this.pageFrom - 1, this.pageTo) : this.data)
            : (useCurrentPage ? this.options.data.slice(this.pageFrom - 1, this.pageTo) : this.options.data);
    };

    BootstrapTable.prototype.load = function(data) {
        var fixedScroll = false;

        // #431: support pagination
        if (this.options.sidePagination === "server") {
            this.options.totalRows = data[this.options.totalField];
            fixedScroll = data.fixedScroll;
            data = data[this.options.dataField];
        } else if (!$.isArray(data)) { // support fixedScroll
            fixedScroll = data.fixedScroll;
            data = data.data;
        }

        this.initData(data);
        this.initSearch();
        this.initPagination();
        this.initBody(fixedScroll);
    };

    BootstrapTable.prototype.append = function(data) {
        this.initData(data, "append");
        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.prepend = function(data) {
        this.initData(data, "prepend");
        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.remove = function(params) {
        var len = this.options.data.length,
            i,
            row;

        if (!params.hasOwnProperty("field") || !params.hasOwnProperty("values")) {
            return;
        }

        for (i = len - 1; i >= 0; i--) {
            row = this.options.data[i];

            if (!row.hasOwnProperty(params.field)) {
                continue;
            }
            if ($.inArray(row[params.field], params.values) !== -1) {
                this.options.data.splice(i, 1);
                if (this.options.sidePagination === "server") {
                    this.options.totalRows -= 1;
                }
            }
        }

        if (len === this.options.data.length) {
            return;
        }

        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.removeAll = function() {
        if (this.options.data.length > 0) {
            this.options.data.splice(0, this.options.data.length);
            this.initSearch();
            this.initPagination();
            this.initBody(true);
        }
    };

    BootstrapTable.prototype.getRowByUniqueId = function(id) {
        var uniqueId = this.options.uniqueId,
            len = this.options.data.length,
            dataRow = null,
            i,
            row,
            rowUniqueId;

        for (i = len - 1; i >= 0; i--) {
            row = this.options.data[i];

            if (row.hasOwnProperty(uniqueId)) { // uniqueId is a column
                rowUniqueId = row[uniqueId];
            } else if (row._data.hasOwnProperty(uniqueId)) { // uniqueId is a row data property
                rowUniqueId = row._data[uniqueId];
            } else {
                continue;
            }

            if (typeof rowUniqueId === "string") {
                id = id.toString();
            } else if (typeof rowUniqueId === "number") {
                if ((Number(rowUniqueId) === rowUniqueId) && (rowUniqueId % 1 === 0)) {
                    id = parseInt(id);
                } else if ((rowUniqueId === Number(rowUniqueId)) && (rowUniqueId !== 0)) {
                    id = parseFloat(id);
                }
            }

            if (rowUniqueId === id) {
                dataRow = row;
                break;
            }
        }

        return dataRow;
    };

    BootstrapTable.prototype.removeByUniqueId = function(id) {
        var len = this.options.data.length,
            row = this.getRowByUniqueId(id);

        if (row) {
            this.options.data.splice(this.options.data.indexOf(row), 1);
        }

        if (len === this.options.data.length) {
            return;
        }

        this.initSearch();
        this.initPagination();
        this.initBody(true);
    };

    BootstrapTable.prototype.updateByUniqueId = function(params) {
        var that = this;
        var allParams = $.isArray(params) ? params : [params];

        $.each(allParams,
            function(i, params) {
                var rowId;

                if (!params.hasOwnProperty("id") || !params.hasOwnProperty("row")) {
                    return;
                }

                rowId = $.inArray(that.getRowByUniqueId(params.id), that.options.data);

                if (rowId === -1) {
                    return;
                }
                $.extend(that.options.data[rowId], params.row);
            });

        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.insertRow = function(params) {
        if (!params.hasOwnProperty("index") || !params.hasOwnProperty("row")) {
            return;
        }
        this.data.splice(params.index, 0, params.row);
        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.updateRow = function(params) {
        var that = this;
        var allParams = $.isArray(params) ? params : [params];

        $.each(allParams,
            function(i, params) {
                if (!params.hasOwnProperty("index") || !params.hasOwnProperty("row")) {
                    return;
                }
                $.extend(that.options.data[params.index], params.row);
            });

        this.initSearch();
        this.initPagination();
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.initHiddenRows = function() {
        this.hiddenRows = [];
    };

    BootstrapTable.prototype.showRow = function(params) {
        this.toggleRow(params, true);
    };

    BootstrapTable.prototype.hideRow = function(params) {
        this.toggleRow(params, false);
    };

    BootstrapTable.prototype.toggleRow = function(params, visible) {
        var row, index;

        if (params.hasOwnProperty("index")) {
            row = this.getData()[params.index];
        } else if (params.hasOwnProperty("uniqueId")) {
            row = this.getRowByUniqueId(params.uniqueId);
        }

        if (!row) {
            return;
        }

        index = $.inArray(row, this.hiddenRows);

        if (!visible && index === -1) {
            this.hiddenRows.push(row);
        } else if (visible && index > -1) {
            this.hiddenRows.splice(index, 1);
        }
        this.initBody(true);
    };

    BootstrapTable.prototype.getHiddenRows = function(show) {
        var that = this,
            data = this.getData(),
            rows = [];

        $.each(data,
            function(i, row) {
                if ($.inArray(row, that.hiddenRows) > -1) {
                    rows.push(row);
                }
            });
        this.hiddenRows = rows;
        return rows;
    };

    BootstrapTable.prototype.mergeCells = function(options) {
        var row = options.index,
            col = $.inArray(options.field, this.getVisibleFields()),
            rowspan = options.rowspan || 1,
            colspan = options.colspan || 1,
            i,
            j,
            $tr = this.$body.find(">tr"),
            $td;

        if (this.options.detailView && !this.options.cardView) {
            col += 1;
        }

        $td = $tr.eq(row).find(">td").eq(col);

        if (row < 0 || col < 0 || row >= this.data.length) {
            return;
        }

        for (i = row; i < row + rowspan; i++) {
            for (j = col; j < col + colspan; j++) {
                $tr.eq(i).find(">td").eq(j).hide();
            }
        }

        $td.attr("rowspan", rowspan).attr("colspan", colspan).show();
    };

    BootstrapTable.prototype.updateCell = function(params) {
        if (!params.hasOwnProperty("index") ||
            !params.hasOwnProperty("field") ||
            !params.hasOwnProperty("value")) {
            return;
        }
        this.data[params.index][params.field] = params.value;

        if (params.reinit === false) {
            return;
        }
        this.initSort();
        this.initBody(true);
    };

    BootstrapTable.prototype.getOptions = function() {
        return this.options;
    };

    BootstrapTable.prototype.getSelections = function() {
        var that = this;

        return $.grep(this.options.data,
            function(row) {
                // fix #2424: from html with checkbox
                return row[that.header.stateField] === true;
            });
    };

    BootstrapTable.prototype.getAllSelections = function() {
        var that = this;

        return $.grep(this.options.data,
            function(row) {
                return row[that.header.stateField];
            });
    };

    BootstrapTable.prototype.checkAll = function() {
        this.checkAll_(true);
    };

    BootstrapTable.prototype.uncheckAll = function() {
        this.checkAll_(false);
    };

    BootstrapTable.prototype.checkInvert = function() {
        var that = this;
        var rows = that.$selectItem.filter(":enabled");
        var checked = rows.filter(":checked");
        rows.each(function() {
            $(this).prop("checked", !$(this).prop("checked"));
        });
        that.updateRows();
        that.updateSelected();
        that.trigger("uncheck-some", checked);
        checked = that.getSelections();
        that.trigger("check-some", checked);
    };

    BootstrapTable.prototype.checkAll_ = function(checked) {
        var rows;
        if (!checked) {
            rows = this.getSelections();
        }
        this.$selectAll.add(this.$selectAll_).prop("checked", checked);
        this.$selectItem.filter(":enabled").prop("checked", checked);
        this.updateRows();
        if (checked) {
            rows = this.getSelections();
        }
        this.trigger(checked ? "check-all" : "uncheck-all", rows);
    };

    BootstrapTable.prototype.check = function(index) {
        this.check_(true, index);
    };

    BootstrapTable.prototype.uncheck = function(index) {
        this.check_(false, index);
    };

    BootstrapTable.prototype.check_ = function(checked, index) {
        var $el = this.$selectItem.filter(sprintf('[data-index="%s"]', index)).prop("checked", checked);
        this.data[index][this.header.stateField] = checked;
        this.updateSelected();
        this.trigger(checked ? "check" : "uncheck", this.data[index], $el);
    };

    BootstrapTable.prototype.checkBy = function (obj) {
        this.checkBy_(true, obj);
    };

    BootstrapTable.prototype.uncheckBy = function(obj) {
        this.checkBy_(false, obj);
    };

    BootstrapTable.prototype.checkBy_ = function(checked, obj) {
        if (!obj.hasOwnProperty("field") || !obj.hasOwnProperty("values")) {
            return;
        }

        var that = this,
            rows = [];
        $.each(this.options.data,
            function(index, row) {
                if (!row.hasOwnProperty(obj.field)) {
                    console.log("Giremedi");
                    return false;
                }
                if ($.inArray(row[obj.field], obj.values) !== -1) {
                    var $el = that.$selectItem.filter(":enabled")
                        .filter(sprintf('[data-index="%s"]', index)).prop("checked", checked);
                    row[that.header.stateField] = checked;
                    rows.push(row);
                    that.trigger(checked ? "check" : "uncheck", row, $el);
                }
            });
       // this.updateSelected();
        this.trigger(checked ? "check-some" : "uncheck-some", rows);
    };

    BootstrapTable.prototype.destroy = function() {
        this.$el.insertBefore(this.$container);
        $(this.options.toolbar).insertBefore(this.$el);
        this.$container.next().remove();
        this.$container.remove();
        this.$el.html(this.$el_.html())
            .css("margin-top", "0")
            .attr("class", this.$el_.attr("class") || ""); // reset the class
    };

    BootstrapTable.prototype.showLoading = function() {
        this.$tableLoading.show();
    };

    BootstrapTable.prototype.hideLoading = function() {
        this.$tableLoading.hide();
    };

    BootstrapTable.prototype.togglePagination = function() {
        this.options.pagination = !this.options.pagination;
        var button = this.$toolbar.find('button[name="paginationSwitch"] i');
        if (this.options.pagination) {
            button.attr("class", this.options.iconsPrefix + " " + this.options.icons.paginationSwitchDown);
        } else {
            button.attr("class", this.options.iconsPrefix + " " + this.options.icons.paginationSwitchUp);
        }
        this.updatePagination();
    };

    BootstrapTable.prototype.refresh = function(params) {
        if (params && params.url) {
            this.options.url = params.url;
        }
        if (params && params.pageNumber) {
            this.options.pageNumber = params.pageNumber;
        }
        if (params && params.pageSize) {
            this.options.pageSize = params.pageSize;
        }
        this.initServer(params && params.silent,
            params && params.query,
            params && params.url);
        this.trigger("refresh", params);
    };

    BootstrapTable.prototype.resetWidth = function() {
        if (this.options.showHeader && this.options.height) {
            this.fitHeader();
        }
        if (this.options.showFooter) {
            this.fitFooter();
        }
    };

    BootstrapTable.prototype.showColumn = function(field) {
        this.toggleColumn(getFieldIndex(this.columns, field), true, true);
    };

    BootstrapTable.prototype.hideColumn = function(field) {
        this.toggleColumn(getFieldIndex(this.columns, field), false, true);
    };

    BootstrapTable.prototype.getHiddenColumns = function() {
        return $.grep(this.columns,
            function(column) {
                return !column.visible;
            });
    };

    BootstrapTable.prototype.getVisibleColumns = function() {
        return $.grep(this.columns,
            function(column) {
                return column.visible;
            });
    };

    BootstrapTable.prototype.toggleAllColumns = function(visible) {
        $.each(this.columns,
            function(i, column) {
                this.columns[i].visible = visible;
            });

        this.initHeader();
        this.initSearch();
        this.initPagination();
        this.initBody();
        if (this.options.showColumns) {
            var $items = this.$toolbar.find(".keep-open input").prop("disabled", false);

            if ($items.filter(":checked").length <= this.options.minimumCountColumns) {
                $items.filter(":checked").prop("disabled", true);
            }
        }
    };

    BootstrapTable.prototype.showAllColumns = function() {
        this.toggleAllColumns(true);
    };

    BootstrapTable.prototype.hideAllColumns = function() {
        this.toggleAllColumns(false);
    };

    BootstrapTable.prototype.filterBy = function(columns) {
        this.filterColumns = $.isEmptyObject(columns) ? {} : columns;
        this.options.pageNumber = 1;
        this.initSearch();
        this.updatePagination();
    };

    BootstrapTable.prototype.scrollTo = function(value) {
        if (typeof value === "string") {
            value = value === "bottom" ? this.$tableBody[0].scrollHeight : 0;
        }
        if (typeof value === "number") {
            this.$tableBody.scrollTop(value);
        }
        if (typeof value === "undefined") {
            return this.$tableBody.scrollTop();
        }
    };

    BootstrapTable.prototype.getScrollPosition = function() {
        return this.scrollTo();
    };

    BootstrapTable.prototype.selectPage = function(page) {
        if (page > 0 && page <= this.options.totalPages) {
            this.options.pageNumber = page;
            this.updatePagination();
        }
    };

    BootstrapTable.prototype.prevPage = function() {
        if (this.options.pageNumber > 1) {
            this.options.pageNumber--;
            this.updatePagination();
        }
    };

    BootstrapTable.prototype.nextPage = function() {
        if (this.options.pageNumber < this.options.totalPages) {
            this.options.pageNumber++;
            this.updatePagination();
        }
    };

    BootstrapTable.prototype.toggleView = function() {
        this.options.cardView = !this.options.cardView;
        this.initHeader();
        // Fixed remove toolbar when click cardView button.
        //that.initToolbar();
        this.initBody();
        this.trigger("toggle", this.options.cardView);
    };

    BootstrapTable.prototype.refreshOptions = function(options) {
        //If the objects are equivalent then avoid the call of destroy / init methods
        if (compareObjects(this.options, options, true)) {
            return;
        }
        this.options = $.extend(this.options, options);
        this.trigger("refresh-options", this.options);
        this.destroy();
        this.init();
    };

    BootstrapTable.prototype.resetSearch = function(text) {
        var $search = this.$toolbar.find(".search input");
        $search.val(text || "");
        this.onSearch({ currentTarget: $search });
    };

    BootstrapTable.prototype.expandRow_ = function(expand, index) {
        var $tr = this.$body.find(sprintf('> tr[data-index="%s"]', index));
        if ($tr.next().is("tr.detail-view") === (expand ? false : true)) {
            $tr.find("> td > .detail-icon").click();
        }
    };

    BootstrapTable.prototype.expandRow = function(index) {
        this.expandRow_(true, index);
    };

    BootstrapTable.prototype.collapseRow = function(index) {
        this.expandRow_(false, index);
    };

    BootstrapTable.prototype.expandAllRows = function(isSubTable) {
        if (isSubTable) {
            var $tr = this.$body.find(sprintf('> tr[data-index="%s"]', 0)),
                that = this,
                detailIcon = null,
                executeInterval = false,
                idInterval = -1;

            if (!$tr.next().is("tr.detail-view")) {
                $tr.find("> td > .detail-icon").click();
                executeInterval = true;
            } else if (!$tr.next().next().is("tr.detail-view")) {
                $tr.next().find(".detail-icon").click();
                executeInterval = true;
            }

            if (executeInterval) {
                try {
                    idInterval = setInterval(function() {
                            detailIcon = that.$body.find("tr.detail-view").last().find(".detail-icon");
                            if (detailIcon.length > 0) {
                                detailIcon.click();
                            } else {
                                clearInterval(idInterval);
                            }
                        },
                        1);
                } catch (ex) {
                    clearInterval(idInterval);
                }
            }
        } else {
            var trs = this.$body.children();
            for (var i = 0; i < trs.length; i++) {
                this.expandRow_(true, $(trs[i]).data("index"));
            }
        }
    };

    BootstrapTable.prototype.collapseAllRows = function(isSubTable) {
        if (isSubTable) {
            this.expandRow_(false, 0);
        } else {
            var trs = this.$body.children();
            for (var i = 0; i < trs.length; i++) {
                this.expandRow_(false, $(trs[i]).data("index"));
            }
        }
    };

    BootstrapTable.prototype.updateFormatText = function(name, text) {
        if (this.options[sprintf("format%s", name)]) {
            if (typeof text === "string") {
                this.options[sprintf("format%s", name)] = function() {
                    return text;
                };
            } else if (typeof text === "function") {
                this.options[sprintf("format%s", name)] = text;
            }
        }
        this.initToolbar();
        this.initPagination();
        this.initBody();
    };

    // BOOTSTRAP TABLE PLUGIN DEFINITION
    // =======================

    var allowedMethods = [
        "getOptions",
        "getSelections", "getAllSelections", "getData",
        "load", "append", "prepend", "remove", "removeAll",
        "insertRow", "updateRow", "updateCell", "updateByUniqueId", "removeByUniqueId",
        "getRowByUniqueId", "showRow", "hideRow", "getHiddenRows",
        "mergeCells",
        "checkAll", "uncheckAll", "checkInvert",
        "check", "uncheck",
        "checkBy", "uncheckBy",
        "refresh",
        "resetView",
        "resetWidth",
        "destroy",
        "showLoading", "hideLoading",
        "showColumn", "hideColumn", "getHiddenColumns", "getVisibleColumns",
        "showAllColumns", "hideAllColumns",
        "filterBy",
        "scrollTo",
        "getScrollPosition",
        "selectPage", "prevPage", "nextPage",
        "togglePagination",
        "toggleView",
        "refreshOptions",
        "resetSearch",
        "expandRow", "collapseRow", "expandAllRows", "collapseAllRows",
        "updateFormatText"
    ];

    $.fn.bootstrapTable = function(option) {
        var value,
            args = Array.prototype.slice.call(arguments, 1);

        this.each(function() {
            var $this = $(this),
                data = $this.data("bootstrap.table"),
                options = $.extend({},
                    BootstrapTable.DEFAULTS,
                    $this.data(),
                    typeof option === "object" && option);

            if (typeof option === "string") {
                if ($.inArray(option, allowedMethods) < 0) {
                    throw new Error("Unknown method: " + option);
                }

                if (!data) {
                    return;
                }

                value = data[option].apply(data, args);

                if (option === "destroy") {
                    $this.removeData("bootstrap.table");
                }
            }

            if (!data) {
                $this.data("bootstrap.table", (data = new BootstrapTable(this, options)));
            }
        });

        return typeof value === "undefined" ? this : value;
    };

    $.fn.bootstrapTable.Constructor = BootstrapTable;
    $.fn.bootstrapTable.defaults = BootstrapTable.DEFAULTS;
    $.fn.bootstrapTable.columnDefaults = BootstrapTable.COLUMN_DEFAULTS;
    $.fn.bootstrapTable.locales = BootstrapTable.LOCALES;
    $.fn.bootstrapTable.methods = allowedMethods;
    $.fn.bootstrapTable.utils = {
        sprintf: sprintf,
        getFieldIndex: getFieldIndex,
        compareObjects: compareObjects,
        calculateObjectValue: calculateObjectValue,
        getItemField: getItemField,
        objectKeys: objectKeys,
        isIEBrowser: isIEBrowser
    };

    // BOOTSTRAP TABLE INIT
    // =======================

    $(function() {
        $('[data-toggle="table"]').bootstrapTable();
    });
})(jQuery);
/**
 * @author: Dennis Hernández
 * @webSite: http://djhvscf.github.io/Blog
 * @version: v1.1.0
 */

!function($) {

    "use strict";

    var showHideColumns = function(that, checked) {
        if (that.options.columnsHidden.length > 0) {
            $.each(that.columns,
                function(i, column) {
                    if (that.options.columnsHidden.indexOf(column.field) !== -1) {
                        if (column.visible !== checked) {
                            that.toggleColumn($.fn.bootstrapTable.utils.getFieldIndex(that.columns, column.field),
                                checked,
                                true);
                        }
                    }
                });
        }
    };

    var resetView = function(that) {
        if (that.options.height || that.options.showFooter) {
            setTimeout(function() {
                    that.resetView.call(that);
                },
                1);
        }
    };

    var changeView = function(that, width, height) {
        if (that.options.minHeight) {
            if ((width <= that.options.minWidth) && (height <= that.options.minHeight)) {
                conditionCardView(that);
            } else if ((width > that.options.minWidth) && (height > that.options.minHeight)) {
                conditionFullView(that);
            }
        } else {
            if (width <= that.options.minWidth) {
                conditionCardView(that);
            } else if (width > that.options.minWidth) {
                conditionFullView(that);
            }
        }

        resetView(that);
    };

    var conditionCardView = function(that) {
        changeTableView(that, false);
        showHideColumns(that, false);
    };

    var conditionFullView = function(that) {
        changeTableView(that, true);
        showHideColumns(that, true);
    };

    var changeTableView = function(that, cardViewState) {
        that.options.cardView = cardViewState;
        that.toggleView();
    };

    var debounce = function(func, wait) {
        var timeout;
        return function() {
            var context = this,
                args = arguments;
            var later = function() {
                timeout = null;
                func.apply(context, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    $.extend($.fn.bootstrapTable.defaults,
        {
            mobileResponsive: false,
            minWidth: 562,
            minHeight: undefined,
            heightThreshold: 100, // just slightly larger than mobile chrome's auto-hiding toolbar
            checkOnInit: true,
            columnsHidden: []
        });

    var BootstrapTable = $.fn.bootstrapTable.Constructor,
        _init = BootstrapTable.prototype.init;

    BootstrapTable.prototype.init = function() {
        _init.apply(this, Array.prototype.slice.apply(arguments));

        if (!this.options.mobileResponsive) {
            return;
        }

        if (!this.options.minWidth) {
            return;
        }

        if (this.options.minWidth < 100 && this.options.resizable) {
            console.log("The minWidth when the resizable extension is active should be greater or equal than 100");
            this.options.minWidth = 100;
        }

        var that = this,
            old = {
                width: $(window).width(),
                height: $(window).height()
            };

        $(window).on("resize orientationchange",
            debounce(function(evt) {
                    // reset view if height has only changed by at least the threshold.
                    var height = $(this).height(),
                        width = $(this).width();

                    if (Math.abs(old.height - height) > that.options.heightThreshold || old.width != width) {
                        changeView(that, width, height);
                        old = {
                            width: width,
                            height: height
                        };
                    }
                },
                200));

        if (this.options.checkOnInit) {
            var height = $(window).height(),
                width = $(window).width();
            changeView(this, width, height);
            old = {
                width: width,
                height: height
            };
        }
    };
}(jQuery);
/**
 * @author: Dennis Hernández
 * @webSite: http://djhvscf.github.io/Blog
 * @version: v2.1.1
 */

(function($) {

    "use strict";

    var sprintf = $.fn.bootstrapTable.utils.sprintf,
        objectKeys = $.fn.bootstrapTable.utils.objectKeys;

    var getOptionsFromSelectControl = function(selectControl) {
        return selectControl.get(selectControl.length - 1).options;
    };

    var hideUnusedSelectOptions = function(selectControl, uniqueValues) {
        var options = getOptionsFromSelectControl(selectControl);

        for (var i = 0; i < options.length; i++) {
            if (options[i].value !== "") {
                if (!uniqueValues.hasOwnProperty(options[i].value)) {
                    selectControl.find(sprintf("option[value='%s']", options[i].value)).hide();
                } else {
                    selectControl.find(sprintf("option[value='%s']", options[i].value)).show();
                }
            }
        }
    };

    var addOptionToSelectControl = function(selectControl, value, text) {
        value = $.trim(value);
        selectControl = $(selectControl.get(selectControl.length - 1));
        if (!existOptionInSelectControl(selectControl, value)) {
            selectControl.append($("<option></option>")
                .attr("value", value)
                .text($("<div />").html(text).text()));
        }
    };

    var sortSelectControl = function(selectControl) {
        //var $opts = selectControl.find('option:gt(0)');
        //$opts.sort(function (a, b) {
        //    a = $(a).text().toLowerCase();
        //    b = $(b).text().toLowerCase();
        //    if ($.isNumeric(a) && $.isNumeric(b)) {
        //        // Convert numerical values from string to float.
        //        a = parseFloat(a);
        //        b = parseFloat(b);
        //    }
        //    return a > b ? 1 : a < b ? -1 : 0;
        //});

        //selectControl.find('option:gt(0)').remove();
        //selectControl.append($opts);
    };

    var existOptionInSelectControl = function(selectControl, value) {
        var options = getOptionsFromSelectControl(selectControl);
        for (var i = 0; i < options.length; i++) {
            if (options[i].value === value.toString()) {
                //The value is not valid to add
                return true;
            }
        }

        //If we get here, the value is valid to add
        return false;
    };

    var fixHeaderCSS = function(that) {
        that.$tableHeader.css("height", "77px");
    };

    var getCurrentHeader = function(that) {
        var header = that.$header;
        if (that.options.height) {
            header = that.$tableHeader;
        }

        return header;
    };

    var getCurrentSearchControls = function(that) {
        var searchControls = "select, input";
        if (that.options.height) {
            searchControls = "table select, table input";
        }

        return searchControls;
    };

    var getCursorPosition = function(el) {
        if ($.fn.bootstrapTable.utils.isIEBrowser()) {
            if ($(el).is("input")) {
                var pos = 0;
                if ("selectionStart" in el) {
                    pos = el.selectionStart;
                } else if ("selection" in document) {
                    el.focus();
                    var Sel = document.selection.createRange();
                    var SelLength = document.selection.createRange().text.length;
                    Sel.moveStart("character", -el.value.length);
                    pos = Sel.text.length - SelLength;
                }
                return pos;
            } else {
                return -1;
            }
        } else {
            return -1;
        }
    };

    var setCursorPosition = function(el, index) {
        if ($.fn.bootstrapTable.utils.isIEBrowser()) {
            if (el.setSelectionRange !== undefined) {
                el.setSelectionRange(index, index);
            } else {
                $(el).val(el.value);
            }
        }
    };

    var copyValues = function(that) {
        var header = getCurrentHeader(that),
            searchControls = getCurrentSearchControls(that);

        that.options.valuesFilterControl = [];

        header.find(searchControls).each(function() {
            that.options.valuesFilterControl.push(
                {
                    field: $(this).closest("[data-field]").data("field"),
                    value: $(this).val(),
                    position: getCursorPosition($(this).get(0))
                });
        });
    };

    var setValues = function(that) {
        var field = null,
            result = [],
            header = getCurrentHeader(that),
            searchControls = getCurrentSearchControls(that);

        if (that.options.valuesFilterControl.length > 0) {
            header.find(searchControls).each(function(index, ele) {
                field = $(this).closest("[data-field]").data("field");
                result = $.grep(that.options.valuesFilterControl,
                    function(valueObj) {
                        return valueObj.field === field;
                    });

                if (result.length > 0) {
                    $(this).val(result[0].value);
                    setCursorPosition($(this).get(0), result[0].position);
                }
            });
        }
    };

    var collectBootstrapCookies = function cookiesRegex() {
        var cookies = [],
            foundCookies = document.cookie.match(/(?:bs.table.)(\w*)/g);

        if (foundCookies) {
            $.each(foundCookies,
                function(i, cookie) {
                    if (/./.test(cookie)) {
                        cookie = cookie.split(".").pop();
                    }

                    if ($.inArray(cookie, cookies) === -1) {
                        cookies.push(cookie);
                    }
                });
            return cookies;
        }
    };

    var initFilterSelectControls = function(that) {
        var data = that.data,
            itemsPerPage = that.pageTo < that.options.data.length ? that.options.data.length : that.pageTo,

            isColumnSearchableViaSelect = function(column) {
                return column.filterControl && column.filterControl.toLowerCase() === "select" && column.searchable;
            },

            isFilterDataNotGiven = function(column) {
                return column.filterData === undefined || column.filterData.toLowerCase() === "column";
            },

            hasSelectControlElement = function(selectControl) {
                return selectControl && selectControl.length > 0;
            };

        var z = that.options.pagination
            ? (that.options.sidePagination === "server" ? that.pageTo : that.options.totalRows)
            : that.pageTo;

        $.each(that.header.fields,
            function(j, field) {
                var column = that.columns[$.fn.bootstrapTable.utils.getFieldIndex(that.columns, field)],
                    selectControl = $(".bootstrap-table-filter-control-" + escapeID(column.field));

                if (isColumnSearchableViaSelect(column) &&
                    isFilterDataNotGiven(column) &&
                    hasSelectControlElement(selectControl)) {
                    if (selectControl.get(selectControl.length - 1).options.length === 0) {
                        //Added the default option
                        addOptionToSelectControl(selectControl, "", "");
                    }

                    var uniqueValues = {};
                    for (var i = 0; i < z; i++) {
                        //Added a new value
                        var fieldValue = data[i][field],
                            formattedValue = $.fn.bootstrapTable.utils.calculateObjectValue(that.header,
                                that.header.formatters[j],
                                [fieldValue, data[i], i],
                                fieldValue);

                        uniqueValues[formattedValue] = fieldValue;
                    }

                    for (var key in uniqueValues) {
                        addOptionToSelectControl(selectControl, uniqueValues[key], key);
                    }

                    sortSelectControl(selectControl);

                    if (that.options.hideUnusedSelectOptions) {
                        hideUnusedSelectOptions(selectControl, uniqueValues);
                    }
                }
            });
    };

    var escapeID = function(id) {
        return String(id).replace(/(:|\.|\[|\]|,)/g, "\\$1");
    };

    var createControls = function(that, header) {
        var addedFilterControl = false,
            isVisible,
            html,
            timeoutId = 0;

        $.each(that.columns,
            function(i, column) {
                isVisible = "hidden";
                html = [];

                if (!column.visible) {
                    return;
                }
                if (!column.filterControl) {
                    html.push('<div class="no-filter-control"></div>');
                } else {
                    html.push('<div class="filter-control">');

                    var nameControl = column.filterControl.toLowerCase();
                    if (column.searchable && that.options.filterTemplate[nameControl]) {
                        addedFilterControl = true;
                        html.push(that.options.filterTemplate[nameControl](that,
                            column.field,
                            isVisible,
                            column.filterControlPlaceholder));
                    }
                }
                $.each(header.children().children(),
                    function(i, tr) {
                        tr = $(tr);
                        if (tr.data("field") === column.field) {
                            tr.find(".fht-cell").append(html.join(""));
                            return false;
                        }
                    });
                if (column.filterData !== undefined && column.filterData.toLowerCase() !== "column") {
                    var filterDataType = getFilterDataMethod(filterDataMethods,
                        column.filterData.substring(0, column.filterData.indexOf(":")));
                    var filterDataSource, selectControl;
                    if (filterDataType !== null) {
                        filterDataSource =
                            column.filterData.substring(column.filterData.indexOf(":") + 1, column.filterData.length);
                        selectControl = $(".bootstrap-table-filter-control-" + escapeID(column.field));

                        addOptionToSelectControl(selectControl, "", "");
                        filterDataType(filterDataSource, selectControl);
                    } else {
                        throw new SyntaxError(
                            "Error. You should use any of these allowed filter data methods: var, json, url." +
                            ' Use like this: var: {key: "value"}');
                    }

                    var variableValues, key;
                    switch (filterDataType) {
                    case "url":
                        $.ajax({
                            url: filterDataSource,
                            dataType: "json",
                            success: function(data) {
                                $.each(data,
                                    function (a, b) {
                                        console.log(a.Text);
                                        console.log(a.Value);
                                        addOptionToSelectControl(selectControl, a.Value, a.Text);
                                    });
                                sortSelectControl(selectControl);
                            }
                        });
                        break;
                    case "var":
                        variableValues = window[filterDataSource];
                        for (key in variableValues) {
                            addOptionToSelectControl(selectControl, key, variableValues[key]);
                        }
                        sortSelectControl(selectControl);
                        break;
                    case "jso":
                        variableValues = JSON.parse(filterDataSource);
                        for (key in variableValues) {
                            addOptionToSelectControl(selectControl, key, variableValues[key]);
                        }
                        sortSelectControl(selectControl);
                        break;
                    }
                }
            });

        if (addedFilterControl) {
            header.off("keyup", "input").on("keyup",
                "input",
                function(event) {
                    clearTimeout(timeoutId);
                    timeoutId = setTimeout(function() {
                            that.onColumnSearch(event);
                        },
                        that.options.searchTimeOut);
                });

            header.off("change", "select").on("change",
                "select",
                function(event) {
                    clearTimeout(timeoutId);
                    timeoutId = setTimeout(function() {
                            that.onColumnSearch(event);
                        },
                        that.options.searchTimeOut);
                });

            header.off("mouseup", "input").on("mouseup",
                "input",
                function(event) {
                    var $input = $(this),
                        oldValue = $input.val();

                    if (oldValue === "") {
                        return;
                    }

                    setTimeout(function() {
                            var newValue = $input.val();

                            if (newValue === "") {
                                clearTimeout(timeoutId);
                                timeoutId = setTimeout(function() {
                                        that.onColumnSearch(event);
                                    },
                                    that.options.searchTimeOut);
                            }
                        },
                        1);
                });

            if (header.find(".date-filter-control").length > 0 || header.find(".date-range-filter-control").length > 0) {
                $.each(that.columns,
                    function(i, column) {
                        if (column.filterControl !== undefined && column.filterControl.toLowerCase() === "datepicker") {
                            header.find(".date-filter-control.bootstrap-table-filter-control").datepicker({
                                autoclose: true,
                                language: "tr",
                                format: "dd.mm.yyyy"
                            })
                                .on("changeDate",
                                    function (e) {
                                        $(sprintf(".%s", e.currentTarget.classList.toString().split(" ").join(".")))
                                            .val(e.currentTarget.value);
                                        //Fired the keyup event
                                        $(e.currentTarget).keyup();
                                    });
                        } else if (column.filterControl !== undefined && column.filterControl.toLowerCase() === "daterangepicker") {
                            header.find(".date-range-filter-control.bootstrap-table-filter-control").daterangepicker({
                                "autoApply": true,
                                autoUpdateInput: false,
                                "locale": {
                                    "format": "DD.MM.YYYY",
                                    "separator": "-",
                                    "firstDay": 1
                                }
                            }).on('apply.daterangepicker', function (ev, picker) {
                                $(this).val(picker.startDate.format('DD.MM.YYYY')+'-'+picker.endDate.format('DD.MM.YYYY'));
                                $(picker.element).keyup();
                            });
                        }
                    });
            }
        } else {
            header.find(".filterControl").hide();
        }
    };

    var getDirectionOfSelectOptions = function(alignment) {
        alignment = alignment === undefined ? "left" : alignment.toLowerCase();

        switch (alignment) {
        case "left":
            return "ltr";
        case "right":
            return "rtl";
        case "auto":
            return "auto";
        default:
            return "ltr";
        }
    };

    var filterDataMethods =
    {
        'var': function(filterDataSource, selectControl) {
            var variableValues = window[filterDataSource];
            for (var key in variableValues) {
                addOptionToSelectControl(selectControl, key, variableValues[key]);
            }
            sortSelectControl(selectControl);
        },
        'url': function(filterDataSource, selectControl) {
            $.ajax({
                url: filterDataSource,
                dataType: "json",
                success: function(data) {
                    $.each(data,
                        function(a, b) {
                            addOptionToSelectControl(selectControl, b.Value, b.Text);
                        });
                    sortSelectControl(selectControl);
                }
            });
        },
        'json': function(filterDataSource, selectControl) {
            var variableValues = JSON.parse(filterDataSource);
            for (var key in variableValues) {
                addOptionToSelectControl(selectControl, key, variableValues[key]);
            }
            sortSelectControl(selectControl);
        }
    };

    var getFilterDataMethod = function(objFilterDataMethod, searchTerm) {
        var keys = Object.keys(objFilterDataMethod);
        for (var i = 0; i < keys.length; i++) {
            if (keys[i] === searchTerm) {
                return objFilterDataMethod[searchTerm];
            }
        }
        return null;
    };

    $.extend($.fn.bootstrapTable.defaults,
        {
            filterControl: false,
            onColumnSearch: function(field, text) {
                return false;
            },
            filterShowClear: false,
            alignmentSelectControlOptions: undefined,
            filterTemplate: {
                input: function(that, field, isVisible, placeholder) {
                    return '<input type="text" class="form-control bootstrap-table-filter-control-' +
                        field +
                        '" style="width: 100%;">';
                }, none: function (that, field, isVisible, placeholder) {
                    return '<input type="text" class="form-control bootstrap-table-filter-control-' +
                        field +
                        '" style="width: 100%;" disabled="disabled">';
                },
                number: function(that, field, isVisible, placeholder) {
                    return '<input type="number" class="form-control bootstrap-table-filter-control-' +
                        field +
                        '" style="width: 100%;" placeholder="" disabled="disabled" >';
                },
                select: function(that, field, isVisible) {
                    return '<select class="form-control bootstrap-table-filter-control-' +
                        field +
                        '" style="width: 100%;"></select>';
                },
                datepicker: function(that, field, isVisible) {
                    return '<input type="text" class="form-control date-filter-control bootstrap-table-filter-control datePicker' +
                        field +
                        '" style="width: 100%;">';
                },
                daterangepicker: function (that, field, isVisible) {
                    return '<input type="text" class="form-control date-range-filter-control bootstrap-table-filter-control dateRangePicker' +
                        field +
                        '" style="width: 100%;">';
                }
            },
            //internal variables
            valuesFilterControl: []
        });

    $.extend($.fn.bootstrapTable.COLUMN_DEFAULTS,
        {
            filterControl: undefined,
            filterData: undefined,
            filterDatepickerOptions: undefined,
            filterStrictSearch: false,
            filterStartsWithSearch: false,
            filterControlPlaceholder: ""
        });

    $.extend($.fn.bootstrapTable.Constructor.EVENTS,
        {
            'column-search.bs.table': "onColumnSearch"
        });

    $.extend($.fn.bootstrapTable.defaults.icons,
        {
            clear: "glyphicon-trash icon-clear"
        });

    $.extend($.fn.bootstrapTable.locales,
        {
            formatClearFilters: function() {
                return "Clear Filters";
            }
        });
    $.extend($.fn.bootstrapTable.defaults, $.fn.bootstrapTable.locales);

    var BootstrapTable = $.fn.bootstrapTable.Constructor,
        _init = BootstrapTable.prototype.init,
        _initToolbar = BootstrapTable.prototype.initToolbar,
        _initHeader = BootstrapTable.prototype.initHeader,
        _initBody = BootstrapTable.prototype.initBody,
        _initSearch = BootstrapTable.prototype.initSearch;

    BootstrapTable.prototype.init = function() {
        //Make sure that the filterControl option is set
        if (this.options.filterControl) {
            var that = this;

            // Compatibility: IE < 9 and old browsers
            if (!Object.keys) {
                objectKeys();
            }

            //Make sure that the internal variables are set correctly
            this.options.valuesFilterControl = [];

            this.$el.on("reset-view.bs.table",
                function() {
                    //Create controls on $tableHeader if the height is set
                    if (!that.options.height) {
                        return;
                    }

                    //Avoid recreate the controls
                    if (that.$tableHeader.find("select").length > 0 || that.$tableHeader.find("input").length > 0) {
                        return;
                    }

                    createControls(that, that.$tableHeader);
                }).on("post-header.bs.table",
                function() {
                    setValues(that);
                }).on("post-body.bs.table",
                function() {
                    if (that.options.height) {
                        fixHeaderCSS(that);
                    }
                }).on("column-switch.bs.table",
                function() {
                    setValues(that);
                });
        }
        _init.apply(this, Array.prototype.slice.apply(arguments));
    };

    BootstrapTable.prototype.initToolbar = function() {
        this.showToolbar = this.options.filterControl && this.options.filterShowClear;

        _initToolbar.apply(this, Array.prototype.slice.apply(arguments));

        if (this.options.filterControl && this.options.filterShowClear) {
            var $btnGroup = this.$toolbar.find(">.btn-group"),
                $btnClear = $btnGroup.find(".filter-show-clear");

            if (!$btnClear.length) {
                $btnClear = $([
                    '<button class="btn btn-default filter-show-clear" ',
                    sprintf('type="button" title="%s">', this.options.formatClearFilters()),
                    sprintf('<i class="%s %s"></i> ', this.options.iconsPrefix, this.options.icons.clear),
                    "</button>"
                ].join("")).appendTo($btnGroup);

                $btnClear.off("click").on("click", $.proxy(this.clearFilterControl, this));
            }
        }
    };

    BootstrapTable.prototype.initHeader = function() {
        _initHeader.apply(this, Array.prototype.slice.apply(arguments));

        if (!this.options.filterControl) {
            return;
        }
        createControls(this, this.$header);
    };

    BootstrapTable.prototype.initBody = function() {
        _initBody.apply(this, Array.prototype.slice.apply(arguments));

        initFilterSelectControls(this);
    };

    BootstrapTable.prototype.initSearch = function() {
        _initSearch.apply(this, Array.prototype.slice.apply(arguments));

        if (this.options.sidePagination === "server") {
            return;
        }

        var that = this;
        var fp = $.isEmptyObject(this.filterColumnsPartial) ? null : this.filterColumnsPartial;

        //Check partial column filter
        this.data = fp
            ? $.grep(this.data,
                function(item, i) {
                    for (var key in fp) {
                        var thisColumn = that.columns[$.fn.bootstrapTable.utils.getFieldIndex(that.columns, key)];
                        var fval = fp[key];
                        var value = item[key];

                        // Fix #142: search use formated data
                        if (thisColumn && thisColumn.searchFormatter) {
                            value = $.fn.bootstrapTable.utils.calculateObjectValue(that.header,
                                that.header.formatters[$.inArray(key, that.header.fields)],
                                [value, item, i],
                                value);
                        }

                        if (thisColumn.filterStrictSearch) {
                            if (!($.inArray(key, that.header.fields) !== -1 &&
                                (typeof value === "string" || typeof value === "number") &&
                                value.toString().toLowerCase() === fval.toString().toLowerCase())) {
                                return false;
                            }
                        } else if (thisColumn.filterStartsWithSearch) {
                            if (!($.inArray(key, that.header.fields) !== -1 &&
                                (typeof value === "string" || typeof value === "number") &&
                                (value + "").toLowerCase().indexOf(fval) === 0)) {
                                return false;
                            }
                        } else {
                            if (!($.inArray(key, that.header.fields) !== -1 &&
                                (typeof value === "string" || typeof value === "number") &&
                                (value + "").toLowerCase().indexOf(fval) !== -1)) {
                                return false;
                            }
                        }
                    }
                    return true;
                })
            : this.data;
    };

    BootstrapTable.prototype.initColumnSearch = function(filterColumnsDefaults) {
        copyValues(this);

        if (filterColumnsDefaults) {
            this.filterColumnsPartial = filterColumnsDefaults;
            this.updatePagination();

            for (var filter in filterColumnsDefaults) {
                this.trigger("column-search", filter, filterColumnsDefaults[filter]);
            }
        }
    };

    BootstrapTable.prototype.onColumnSearch = function(event) {
        if ($.inArray(event.keyCode, [37, 38, 39, 40]) > -1) {
            return;
        }

        copyValues(this);
        var text = $.trim($(event.currentTarget).val());
        var $field = $(event.currentTarget).closest("[data-field]").data("field");

        if ($.isEmptyObject(this.filterColumnsPartial)) {
            this.filterColumnsPartial = {};
        }
        if (text) {
            this.filterColumnsPartial[$field] = text;
        } else {
            delete this.filterColumnsPartial[$field];
        }

        // if the searchText is the same as the previously selected column value,
        // bootstrapTable will not try searching again (even though the selected column
        // may be different from the previous search).  As a work around
        // we're manually appending some text to bootrap's searchText field
        // to guarantee that it will perform a search again when we call this.onSearch(event)
        this.searchText += "randomText";

        this.options.pageNumber = 1;
        this.onSearch(event);
        this.trigger("column-search", $field, text);
    };

    BootstrapTable.prototype.clearFilterControl = function() {
        if (this.options.filterControl && this.options.filterShowClear) {
            var that = this,
                cookies = collectBootstrapCookies(),
                header = getCurrentHeader(that),
                table = header.closest("table"),
                controls = header.find(getCurrentSearchControls(that)),
                search = that.$toolbar.find(".search input"),
                timeoutId = 0;

            $.each(that.options.valuesFilterControl,
                function(i, item) {
                    item.value = "";
                });

            setValues(that);

            // Clear each type of filter if it exists.
            // Requires the body to reload each time a type of filter is found because we never know
            // which ones are going to be present.
            if (controls.length > 0) {
                this.filterColumnsPartial = {};
                $(controls[0]).trigger(controls[0].tagName === "INPUT" ? "keyup" : "change");
            } else {
                return;
            }

            if (search.length > 0) {
                that.resetSearch();
            }

            // use the default sort order if it exists. do nothing if it does not
            if (that.options.sortName !== table.data("sortName") ||
                that.options.sortOrder !== table.data("sortOrder")) {
                var sorter =
                    header.find(sprintf('[data-field="%s"]', $(controls[0]).closest("table").data("sortName")));
                if (sorter.length > 0) {
                    that.onSort(table.data("sortName"), table.data("sortName"));
                    $(sorter).find(".sortable").trigger("click");
                }
            }

            // clear cookies once the filters are clean
            clearTimeout(timeoutId);
            timeoutId = setTimeout(function() {
                    if (cookies && cookies.length > 0) {
                        $.each(cookies,
                            function(i, item) {
                                if (that.deleteCookie !== undefined) {
                                    that.deleteCookie(item);
                                }
                            });
                    }
                },
                that.options.searchTimeOut);
        }
    };
})(jQuery);
/**
 * @author: Dennis Hern�ndez
 * @webSite: http://djhvscf.github.io/Blog
 * @version: v1.2.2
 *
 * @update zhixin wen <wenzhixin2010@gmail.com>
 */

(function ($) {
    "use strict";

    var cookieIds = {
        sortOrder: "bs.table.sortOrder",
        sortName: "bs.table.sortName",
        pageNumber: "bs.table.pageNumber",
        pageList: "bs.table.pageList",
        columns: "bs.table.columns",
        searchText: "bs.table.searchText",
        filterControl: "bs.table.filterControl"
    };

    var getCurrentHeader = function (that) {
        var header = that.$header;
        if (that.options.height) {
            header = that.$tableHeader;
        }

        return header;
    };

    var getCurrentSearchControls = function (that) {
        var searchControls = "select, input";
        if (that.options.height) {
            searchControls = "table select, table input";
        }

        return searchControls;
    };

    var cookieEnabled = function () {
        return !!(navigator.cookieEnabled);
    };

    var inArrayCookiesEnabled = function (cookieName, cookiesEnabled) {
        var index = -1;

        for (var i = 0; i < cookiesEnabled.length; i++) {
            if (cookieName.toLowerCase() === cookiesEnabled[i].toLowerCase()) {
                index = i;
                break;
            }
        }

        return index;
    };

    var setCookie = function (that, cookieName, cookieValue) {
        if ((!that.options.cookie) || (!cookieEnabled()) || (that.options.cookieIdTable === "")) {
            return;
        }

        if (inArrayCookiesEnabled(cookieName, that.options.cookiesEnabled) === -1) {
            return;
        }

        cookieName = that.options.cookieIdTable + "." + cookieName;
        switch (that.options.cookieStorage) {
            case "cookieStorage":
                document.cookie = [
                    cookieName, "=", cookieValue,
                    "; expires=" + that.options.cookieExpire,
                    that.options.cookiePath ? "; path=" + that.options.cookiePath : "",
                    that.options.cookieDomain ? "; domain=" + that.options.cookieDomain : "",
                    that.options.cookieSecure ? "; secure" : ""
                ].join("");
                break;
            case "localStorage":
                localStorage.setItem(cookieName, cookieValue);
                break;
            case "sessionStorage":
                sessionStorage.setItem(cookieName, cookieValue);
                break;
            default:
                return false;
        }

        return true;
    };

    var getCookie = function (that, tableName, cookieName) {
        if (!cookieName) {
            return null;
        }

        if (inArrayCookiesEnabled(cookieName, that.options.cookiesEnabled) === -1) {
            return null;
        }

        cookieName = tableName + "." + cookieName;

        switch (that.options.cookieStorage) {
            case "cookieStorage":
                return decodeURIComponent(document.cookie.replace(new RegExp("(?:(?:^|.*;)\\s*" +
                    encodeURIComponent(cookieName).replace(/[\-\.\+\*]/g, "\\$&") +
                    "\\s*\\=\\s*([^;]*).*$)|^.*$"),
                    "$1")) ||
                    null;
            case "localStorage":
                return localStorage.getItem(cookieName);
            case "sessionStorage":
                return sessionStorage.getItem(cookieName);
            default:
                return null;
        }
    };

    var deleteCookie = function (that, tableName, cookieName) {
        cookieName = tableName + "." + cookieName;

        switch (that.options.cookieStorage) {
            case "cookieStorage":
                document.cookie = [
                    encodeURIComponent(cookieName), "=",
                    "; expires=Thu, 01 Jan 1970 00:00:00 GMT",
                    that.options.cookiePath ? "; path=" + that.options.cookiePath : "",
                    that.options.cookieDomain ? "; domain=" + that.options.cookieDomain : "",
                ].join("");
                break;
            case "localStorage":
                localStorage.removeItem(cookieName);
                break;
            case "sessionStorage":
                sessionStorage.removeItem(cookieName);
                break;

        }
        return true;
    };

    var calculateExpiration = function (cookieExpire) {
        var time = cookieExpire.replace(/[0-9]*/, ""); //s,mi,h,d,m,y
        cookieExpire = cookieExpire.replace(/[A-Za-z]{1,2}}/, ""); //number

        switch (time.toLowerCase()) {
            case "s":
                cookieExpire = +cookieExpire;
                break;
            case "mi":
                cookieExpire = cookieExpire * 60;
                break;
            case "h":
                cookieExpire = cookieExpire * 60 * 60;
                break;
            case "d":
                cookieExpire = cookieExpire * 24 * 60 * 60;
                break;
            case "m":
                cookieExpire = cookieExpire * 30 * 24 * 60 * 60;
                break;
            case "y":
                cookieExpire = cookieExpire * 365 * 24 * 60 * 60;
                break;
            default:
                cookieExpire = undefined;
                break;
        }

        return cookieExpire === undefined ? "" : "; max-age=" + cookieExpire;
    };

    var initCookieFilters = function (bootstrapTable) {
        setTimeout(function () {
            var parsedCookieFilters = JSON.parse(getCookie(bootstrapTable,
                bootstrapTable.options.cookieIdTable,
                cookieIds.filterControl));

            if (!bootstrapTable.options.filterControlValuesLoaded && parsedCookieFilters) {
                bootstrapTable.options.filterControlValuesLoaded = true;

                var cachedFilters = {},
                    header = getCurrentHeader(bootstrapTable),
                    searchControls = getCurrentSearchControls(bootstrapTable),

                    applyCookieFilters = function (element, filteredCookies) {
                        $(filteredCookies).each(function (i, cookie) {
                            $(element).val(cookie.text);
                            cachedFilters[cookie.field] = cookie.text;
                        });
                    };

                header.find(searchControls).each(function () {
                    var field = $(this).closest("[data-field]").data("field"),
                        filteredCookies = $.grep(parsedCookieFilters,
                            function (cookie) {
                                return cookie.field === field;
                            });

                    applyCookieFilters(this, filteredCookies);
                });

                bootstrapTable.initColumnSearch(cachedFilters);
            }
        },
            250);
    };

    $.extend($.fn.bootstrapTable.defaults,
        {
            cookie: false,
            cookieExpire: "2h",
            cookiePath: null,
            cookieDomain: null,
            cookieSecure: null,
            cookieIdTable: "",
            cookiesEnabled: [
                "bs.table.sortOrder", "bs.table.sortName",
                "bs.table.pageNumber", "bs.table.pageList",
                "bs.table.columns", "bs.table.searchText",
                "bs.table.filterControl"
            ],
            cookieStorage: "cookieStorage", //localStorage, sessionStorage
            //internal variable
            filterControls: [],
            filterControlValuesLoaded: false
        });

    $.fn.bootstrapTable.methods.push("getCookies");
    $.fn.bootstrapTable.methods.push("deleteCookie");

    $.extend($.fn.bootstrapTable.utils,
        {
            setCookie: setCookie,
            getCookie: getCookie
        });

    var BootstrapTable = $.fn.bootstrapTable.Constructor,
        _init = BootstrapTable.prototype.init,
        _initTable = BootstrapTable.prototype.initTable,
        _initServer = BootstrapTable.prototype.initServer,
        _onSort = BootstrapTable.prototype.onSort,
        _onPageNumber = BootstrapTable.prototype.onPageNumber,
        _onPageListChange = BootstrapTable.prototype.onPageListChange,
        _onPageFirst = BootstrapTable.prototype.onPageFirst,
        _onPagePre = BootstrapTable.prototype.onPagePre,
        _onPageNext = BootstrapTable.prototype.onPageNext,
        _onPageLast = BootstrapTable.prototype.onPageLast,
        _toggleColumn = BootstrapTable.prototype.toggleColumn,
        _selectPage = BootstrapTable.prototype.selectPage,
        _onSearch = BootstrapTable.prototype.onSearch;

    BootstrapTable.prototype.init = function () {
        var timeoutId = 0;
        this.options.filterControls = [];
        this.options.filterControlValuesLoaded = false;

        this.options.cookiesEnabled = typeof this.options.cookiesEnabled === "string"
            ? this.options.cookiesEnabled.replace("[", "").replace("]", "")
                .replace(/ /g, "").toLowerCase().split(",")
            : this.options.cookiesEnabled;

        if (this.options.filterControl) {
            var that = this;
            this.$el.on("column-search.bs.table",
                function (e, field, text) {
                    var isNewField = true;

                    for (var i = 0; i < that.options.filterControls.length; i++) {
                        if (that.options.filterControls[i].field === field) {
                            that.options.filterControls[i].text = text;
                            isNewField = false;
                            break;
                        }
                    }
                    if (isNewField) {
                        that.options.filterControls.push({
                            field: field,
                            text: text
                        });
                    }

                    setCookie(that, cookieIds.filterControl, JSON.stringify(that.options.filterControls));
                }).on("post-body.bs.table", initCookieFilters(that));
        }
        _init.apply(this, Array.prototype.slice.apply(arguments));
    };

    BootstrapTable.prototype.initServer = function () {
        var bootstrapTable = this,
            selectsWithoutDefaults = [],

            columnHasSelectControl = function (column) {
                return column.filterControl && column.filterControl === "select";
            },

            columnHasDefaultSelectValues = function (column) {
                return column.filterData && column.filterData !== "column";
            },

            cookiesPresent = function () {
                var cookie = JSON.parse(getCookie(bootstrapTable,
                    bootstrapTable.options.cookieIdTable,
                    cookieIds.filterControl));
                return bootstrapTable.options.cookie && cookie;
            };

        selectsWithoutDefaults = $.grep(bootstrapTable.columns,
            function (column) {
                return columnHasSelectControl(column) && !columnHasDefaultSelectValues(column);
            });

        // reset variable to original initServer function, so that future calls to initServer
        // use the original function from this point on.
        BootstrapTable.prototype.initServer = _initServer;

        // early return if we don't need to populate any select values with cookie values
        if (this.options.filterControl && cookiesPresent() && selectsWithoutDefaults.length === 0) {
            return;
        }

        // call BootstrapTable.prototype.initServer
        _initServer.apply(this, Array.prototype.slice.apply(arguments));
    };


    BootstrapTable.prototype.initTable = function () {
        _initTable.apply(this, Array.prototype.slice.apply(arguments));
        this.initCookie();
    };

    BootstrapTable.prototype.initCookie = function () {
        if (!this.options.cookie) {
            return;
        }

        if ((this.options.cookieIdTable === "") || (this.options.cookieExpire === "") || (!cookieEnabled())) {
            throw new Error(
                "Configuration error. Please review the cookieIdTable, cookieExpire properties, if those properties are ok, then this browser does not support the cookies");
        }

        var sortOrderCookie = getCookie(this, this.options.cookieIdTable, cookieIds.sortOrder),
            sortOrderNameCookie = getCookie(this, this.options.cookieIdTable, cookieIds.sortName),
            pageNumberCookie = getCookie(this, this.options.cookieIdTable, cookieIds.pageNumber),
            pageListCookie = getCookie(this, this.options.cookieIdTable, cookieIds.pageList),
            columnsCookie = JSON.parse(getCookie(this, this.options.cookieIdTable, cookieIds.columns)),
            searchTextCookie = getCookie(this, this.options.cookieIdTable, cookieIds.searchText);

        //sortOrder
        this.options.sortOrder = sortOrderCookie ? sortOrderCookie : this.options.sortOrder;
        //sortName
        this.options.sortName = sortOrderNameCookie ? sortOrderNameCookie : this.options.sortName;
        //pageNumber
        this.options.pageNumber = pageNumberCookie ? +pageNumberCookie : this.options.pageNumber;
        //pageSize
        this.options.pageSize = pageListCookie
            ? pageListCookie === this.options.formatAllRows()
                ? pageListCookie
                : +pageListCookie
            : this.options.pageSize;
        //searchText
        this.options.searchText = searchTextCookie ? searchTextCookie : "";

        if (columnsCookie) {
            $.each(this.columns,
                function (i, column) {
                    column.visible = $.inArray(column.field, columnsCookie) !== -1;
                });
        }
    };

    BootstrapTable.prototype.onSort = function () {
        _onSort.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.sortOrder, this.options.sortOrder);
        setCookie(this, cookieIds.sortName, this.options.sortName);
    };

    BootstrapTable.prototype.onPageNumber = function () {
        _onPageNumber.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, this.options.pageNumber);
    };

    BootstrapTable.prototype.onPageListChange = function () {
        _onPageListChange.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageList, this.options.pageSize);
    };

    BootstrapTable.prototype.onPageFirst = function () {
        _onPageFirst.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, this.options.pageNumber);
    };

    BootstrapTable.prototype.onPagePre = function () {
        _onPagePre.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, this.options.pageNumber);
    };

    BootstrapTable.prototype.onPageNext = function () {
        _onPageNext.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, this.options.pageNumber);
    };

    BootstrapTable.prototype.onPageLast = function () {
        _onPageLast.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, this.options.pageNumber);
    };

    BootstrapTable.prototype.toggleColumn = function () {
        _toggleColumn.apply(this, Array.prototype.slice.apply(arguments));

        var visibleColumns = [];

        $.each(this.columns,
            function (i, column) {
                if (column.visible) {
                    visibleColumns.push(column.field);
                }
            });

        setCookie(this, cookieIds.columns, JSON.stringify(visibleColumns));
    };

    BootstrapTable.prototype.selectPage = function (page) {
        _selectPage.apply(this, Array.prototype.slice.apply(arguments));
        setCookie(this, cookieIds.pageNumber, page);
    };

    BootstrapTable.prototype.onSearch = function () {
        var target = Array.prototype.slice.apply(arguments);
        _onSearch.apply(this, target);

        if ($(target[0].currentTarget).parent().hasClass("search")) {
            setCookie(this, cookieIds.searchText, this.searchText);
        }
    };

    BootstrapTable.prototype.getCookies = function () {
        var bootstrapTable = this;
        var cookies = {};
        $.each(cookieIds,
            function (key, value) {
                cookies[key] = getCookie(bootstrapTable, bootstrapTable.options.cookieIdTable, value);
                if (key === "columns") {
                    cookies[key] = JSON.parse(cookies[key]);
                }
            });
        return cookies;
    };

    BootstrapTable.prototype.deleteCookie = function (cookieName) {
        if ((cookieName === "") || (!cookieEnabled())) {
            return;
        }

        deleteCookie(this, this.options.cookieIdTable, cookieIds[cookieName]);
    };
})(jQuery);