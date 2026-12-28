document.addEventListener('DOMContentLoaded', () => {
    // Sync dropdowns to displays
    const syncDropdown = (id, displayClass) => {
        const dropdown = document.getElementById(id);
        if (!dropdown) return;

        const updateAll = () => {
            const val = dropdown.value;
            document.querySelectorAll(displayClass).forEach(disp => {
                if (disp.tagName === 'INPUT' || disp.tagName === 'TEXTAREA') {
                    disp.value = val;
                } else {
                    disp.textContent = val;
                }
            });
        };

        ['change', 'input'].forEach(evt => {
            dropdown.addEventListener(evt, updateAll);
        });
        // Initialize
        updateAll();
    };

    syncDropdown('course-dropdown', '.course-display');
    syncDropdown('part-dropdown', '.part-display');
    syncDropdown('month-dropdown', '.month-display');
    syncDropdown('year-dropdown', '.year-display');

    // Sync subject from text box to all pages
    const updateSubjectDisplays = (val) => {
        const textVal = (val !== undefined && val !== null) ? String(val) : '';
        document.querySelectorAll('.subject-display').forEach(display => {
            if (display.tagName === 'INPUT' || display.tagName === 'TEXTAREA') {
                display.value = textVal;
            } else {
                display.textContent = textVal;
            }
        });
        const subjectInput = document.getElementById('subject-input');
        if (subjectInput && subjectInput !== document.activeElement && subjectInput.value !== textVal && val !== undefined && val !== null) {
            subjectInput.value = textVal;
        }
        const p8SubjInput = document.getElementById('p8-subject-input');
        if (p8SubjInput && p8SubjInput !== document.activeElement && p8SubjInput.value !== textVal && val !== undefined && val !== null) {
            p8SubjInput.value = textVal;
        }
    };

    const mainSubjectInput = document.getElementById('subject-input');
    if (mainSubjectInput) {
        ['input', 'change', 'keyup', 'paste'].forEach(evt => {
            mainSubjectInput.addEventListener(evt, (e) => {
                updateSubjectDisplays(e.target.value);
            });
        });
        updateSubjectDisplays(mainSubjectInput.value);
    }

    const p8SubjectInput = document.getElementById('p8-subject-input');
    if (p8SubjectInput) {
        ['input', 'change', 'keyup', 'paste'].forEach(evt => {
            p8SubjectInput.addEventListener(evt, (e) => {
                updateSubjectDisplays(e.target.value);
            });
        });
    }

    const otherSubjectInputs = document.querySelectorAll('.subject-input');
    otherSubjectInputs.forEach(input => {
        if (input !== mainSubjectInput && input !== p8SubjectInput) {
            ['input', 'change', 'keyup', 'paste'].forEach(evt => {
                input.addEventListener(evt, (e) => {
                    updateSubjectDisplays(e.target.value);
                });
            });
        }
    });

    // Sync examiner from textbox to displays
    const examinerInputs = document.querySelectorAll('.examiner-input');
    const examinerDisplays = document.querySelectorAll('.examiner-display, .examiner-name-display');

    examinerInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const val = e.target.value;

            // Sync any other inputs if they exist
            examinerInputs.forEach(otherInput => {
                if (otherInput !== e.target) {
                    otherInput.value = val;
                }
            });

            // Sync text display spans
            examinerDisplays.forEach(display => {
                display.textContent = val || '';
            });
        });
    });

    // Sync examiner 2 from textbox to displays
    const examiner2Inputs = document.querySelectorAll('.examiner2-input');
    const examiner2Displays = document.querySelectorAll('.examiner2-display, .examiner2-name-display');

    examiner2Inputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const val = e.target.value;

            // Sync any other inputs if they exist
            examiner2Inputs.forEach(otherInput => {
                if (otherInput !== e.target) {
                    otherInput.value = val;
                }
            });

            // Sync text display spans
            examiner2Displays.forEach(display => {
                display.textContent = val || '';
            });
        });
    });

    // Sync college from textbox to displays
    const collegeInputs = document.querySelectorAll('.college-input');
    const collegeDisplays = document.querySelectorAll('.college-display');

    collegeInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const val = e.target.value;

            // Sync any other inputs if they exist
            collegeInputs.forEach(otherInput => {
                if (otherInput !== e.target) {
                    otherInput.value = val;
                }
            });

            // Sync text display spans
            collegeDisplays.forEach(display => {
                display.textContent = val || 'WILLINGDON COLLEGE SANGLI';
            });
        });
    });

    // Sync college 2 from textbox to displays
    const college2Inputs = document.querySelectorAll('.college2-input');
    const college2Displays = document.querySelectorAll('.college2-display');

    college2Inputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const val = e.target.value;

            // Sync any other inputs if they exist
            college2Inputs.forEach(otherInput => {
                if (otherInput !== e.target) {
                    otherInput.value = val;
                }
            });

            // Sync text display spans
            college2Displays.forEach(display => {
                display.textContent = val || 'WILLINGDON COLLEGE SANGLI';
            });
        });
    });

    // Sync date and calendar picker to all displays and pages
    const formatDateForDisplay = (val) => {
        if (!val) return 'DD/MM/YYYY';
        const str = String(val).trim();
        if (str.includes('-')) {
            const parts = str.split('-');
            if (parts.length === 3 && parts[0].length === 4) {
                // YYYY-MM-DD -> DD/MM/YYYY
                return `${parts[2]}/${parts[1]}/${parts[0]}`;
            }
        }
        return str;
    };

    let activeBillingDate = '2026-09-23';

    const getActiveBillingDate = () => {
        return activeBillingDate || '2026-09-23';
    };

    // Update single page's date independently (p3, p4, p5, p6)
    const updateSinglePageDate = (pagePrefix, val) => {
        if (!val) return;
        const displayVal = formatDateForDisplay(val);
        const displayEl = document.getElementById(`${pagePrefix}-date-display`);
        if (displayEl) {
            displayEl.textContent = displayVal;
        }
        const inputEl = document.getElementById(`${pagePrefix}-date-input`);
        if (inputEl && inputEl.value !== val) {
            inputEl.value = val;
        }

        if (!isLoading && typeof saveAllData === 'function') {
            saveAllData();
        }
    };

    // Generic fallback for any other date displays
    const updateAllDateDisplays = (val) => {
        if (!val) return;
        activeBillingDate = val;
        const displayVal = formatDateForDisplay(val);
        // Only update generic date displays that do not belong to pages 3-6
        const dateDisplays = document.querySelectorAll('.date-display:not(.p3-date-display):not(.p4-date-display):not(.p5-date-display):not(.p6-date-display)');
        dateDisplays.forEach(display => {
            display.textContent = displayVal;
        });

        const dateInputsToSync = document.querySelectorAll('#date-input, .tada-date-picker');
        dateInputsToSync.forEach(inp => {
            if (inp.value !== val) {
                inp.value = val;
            }
        });

        const mainDateInput = document.getElementById('date-input');
        if (mainDateInput && mainDateInput.value !== val) {
            mainDateInput.value = val;
        }

        if (!isLoading && typeof saveAllData === 'function') {
            saveAllData();
        }
    };

    // Setup independent calendar pickers for Page 3, 4, 5, and 6
    const setupPageDatePickers = () => {
        ['p3', 'p4', 'p5', 'p6'].forEach(prefix => {
            const inp = document.getElementById(`${prefix}-date-input`);
            const disp = document.getElementById(`${prefix}-date-display`);
            if (!inp) return;

            if (!inp.dataset.hasIndependentPicker) {
                inp.dataset.hasIndependentPicker = 'true';

                const onDateChange = (e) => {
                    updateSinglePageDate(prefix, e.target.value);
                };
                inp.addEventListener('input', onDateChange);
                inp.addEventListener('change', onDateChange);

                const triggerPicker = () => {
                    try {
                        if (typeof inp.showPicker === 'function') {
                            inp.showPicker();
                        } else {
                            inp.focus();
                        }
                    } catch (err) { }
                };
                inp.addEventListener('click', triggerPicker);

                const parent = inp.closest('.date-picker-trigger');
                if (parent && !parent.dataset.hasTriggerClick) {
                    parent.dataset.hasTriggerClick = 'true';
                    parent.addEventListener('click', (e) => {
                        if (e.target !== inp) {
                            triggerPicker();
                        }
                    });
                }

                if (disp && !disp.dataset.hasClickToPick) {
                    disp.dataset.hasClickToPick = 'true';
                    disp.title = `Click to change Sheet ${prefix.replace('p', '')} date via calendar`;
                    disp.addEventListener('click', () => {
                        triggerPicker();
                    });
                }
            }

            if (inp.value && disp) {
                disp.textContent = formatDateForDisplay(inp.value);
            }
        });
    };

    const mainDateInput = document.getElementById('date-input');
    if (mainDateInput) {
        const onDateInput = (e) => {
            updateAllDateDisplays(e.target.value);
        };
        mainDateInput.addEventListener('input', onDateInput);
        mainDateInput.addEventListener('change', onDateInput);
        mainDateInput.addEventListener('click', () => {
            try {
                mainDateInput.showPicker();
            } catch (err) { }
        });
        if (mainDateInput.value) {
            updateAllDateDisplays(mainDateInput.value);
        }
    }

    setupPageDatePickers();

    const otherDateInputs = document.querySelectorAll('.date-input:not(#date-input)');
    otherDateInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            updateAllDateDisplays(e.target.value);
        });
    });

    const updateTableTotals = () => {
        const calculateColumn = (inputClass, totalId, mode = 'sum') => {
            const inputs = document.querySelectorAll(inputClass);
            const totalDisplay = document.getElementById(totalId);
            if (!totalDisplay) {
                return 0;
            }

            let result = 0;
            inputs.forEach(input => {
                const rawVal = input.value.trim();
                if (!rawVal) return;

                if (mode === 'count') {
                    // For seat numbers, count items separated by commas or spaces
                    const items = rawVal.split(/[, \s]+/).filter(item => {
                        const s = item.toLowerCase();
                        return s.length > 0 && s !== 'nil' && s !== 'none' && s !== '-' && s !== '0' && s !== 'na' && s !== 'n/a';
                    });
                    result += items.length;
                } else {
                    // For numeric counts, sum them up
                    const val = parseFloat(rawVal.replace(/,/g, '')) || 0;
                    result += val;
                }
            });

            totalDisplay.textContent = result;

            return result;
        };

        const totalCalled = calculateColumn('.col-2-input', 'col-2-total', 'sum');
        const totalPresent = calculateColumn('.col-3-input', 'col-3-total', 'sum');
        const totalOutOfTurn = calculateColumn('.col-4-input', 'col-4-total', 'count');

        // Calculate Column 5: "Seat No. of Candidates who were absent Total"
        // Horizontal subtraction in each row: Called (Col 2) - Present (Col 3) - OutOfTurn (Col 4) = Absent Total (Col 5)
        // Total row display: Horizontal (Total Called - Total Present - Total OutOfTurn) and Vertical sum across batch rows
        const col5Display = document.getElementById('col-5-total');
        if (col5Display) {
            let totalOfBatchBoxes = 0;

            const allBatchRows = document.querySelectorAll('#p1-attendance-table tr.batch-row');
            allBatchRows.forEach((row, rowIdx) => {
                const calledEl = row.querySelector('.col-2-input');
                const presentEl = row.querySelector('.col-3-input');
                const outOfTurnEl = row.querySelector('.col-4-input');
                const absentEl = row.querySelector('.col-5-input');
                if (!absentEl) return;

                const cRaw = calledEl ? calledEl.value.trim() : '';
                const pRaw = presentEl ? presentEl.value.trim() : '';
                const oRaw = outOfTurnEl ? outOfTurnEl.value.trim() : '';
                const cVal = parseFloat(cRaw.replace(/,/g, '')) || 0;
                const pVal = parseFloat(pRaw.replace(/,/g, '')) || 0;

                // Parse out of turn count for this row (Column 4)
                let oVal = 0;
                if (oRaw) {
                    const lower = oRaw.toLowerCase();
                    if (lower !== 'nil' && lower !== 'none' && lower !== '-' && lower !== '0' && lower !== 'na' && lower !== 'n/a') {
                        const num = parseFloat(oRaw.replace(/,/g, ''));
                        if (!isNaN(num) && /^\d+$/.test(oRaw) && num < 100) {
                            oVal = num;
                        } else {
                            const items = oRaw.split(/[, \s]+/).filter(item => {
                                const s = item.toLowerCase();
                                return s.length > 0 && s !== 'nil' && s !== 'none' && s !== '-' && s !== '0' && s !== 'na' && s !== 'n/a';
                            });
                            oVal = items.length;
                        }
                    }
                }

                // Check if this row has any input across columns
                const hasInput = (cRaw !== '' || pRaw !== '' || (oRaw !== '' && oVal > 0));

                // Horizontal calculation: Called (Col 2) - Present (Col 3) - OutOfTurn (Col 4) = Absent (Col 5)
                const horizontalRowTotal = Math.max(0, cVal - pVal - oVal);

                // Auto-fill row absent/total box horizontally if user hasn't typed custom seat numbers / values
                const isCurrentlyActive = (typeof document !== 'undefined' && document.activeElement === absentEl);
                const isUserEdited = absentEl.dataset.userEdited === 'true';

                if (hasInput && cRaw !== '') {
                    if (!isUserEdited && !isCurrentlyActive) {
                        absentEl.value = horizontalRowTotal.toString();
                        absentEl.dataset.autoCalc = 'true';
                    }
                } else if (absentEl.dataset.autoCalc === 'true' && !isCurrentlyActive) {
                    absentEl.value = '';
                    absentEl.placeholder = '0';
                    delete absentEl.dataset.autoCalc;
                }

                // Determine count for this row's box
                const rawVal = absentEl.value.trim();
                let rowCount = 0;
                if (rawVal) {
                    const lower = rawVal.toLowerCase();
                    if (lower === 'nil' || lower === 'none' || lower === '-' || lower === '0' || lower === 'na' || lower === 'n/a') {
                        rowCount = 0;
                    } else {
                        // Check if it's an explicit count (e.g. 15, 30, etc.)
                        const num = parseFloat(rawVal.replace(/,/g, ''));
                        if (!isNaN(num) && /^\d+$/.test(rawVal)) {
                            rowCount = num;
                        } else {
                            // Seat numbers separated by comma or space (e.g. 101, 102)
                            const items = rawVal.split(/[, \s]+/).filter(item => {
                                const s = item.toLowerCase();
                                return s.length > 0 && s !== 'nil' && s !== 'none' && s !== '-' && s !== '0' && s !== 'na' && s !== 'n/a';
                            });
                            rowCount = items.length;
                        }
                    }
                } else if (hasInput) {
                    rowCount = horizontalRowTotal;
                }

                totalOfBatchBoxes += rowCount;
            });

            // Horizontal subtraction across total row: Total Called - Total Present - Total OutOfTurn
            const horizontalTotalAcross = Math.max(0, totalCalled - totalPresent - totalOutOfTurn);
            const finalTotalAbsent = Math.max(horizontalTotalAcross, totalOfBatchBoxes);

            col5Display.textContent = finalTotalAbsent;

        }

        // Sync totals to Page 4 and Page 5 displays
        const totalPresentText = document.getElementById('col-3-total')?.textContent || totalPresent.toString();
        const studentCount = parseInt(totalPresentText) || 0;

        // Extract individual batch present counts from Page 1
        const batchCounts = [];
        const presentInputs = document.querySelectorAll('#page1 .col-3-input');
        presentInputs.forEach(input => {
            const rawVal = input.value.trim();
            if (rawVal) {
                const val = parseFloat(rawVal.replace(/,/g, '')) || 0;
                if (val > 0) {
                    batchCounts.push(val);
                }
            }
        });

        // Helper to calculate remuneration table for Page 5 or Page 6
        const calculateRemunTable = (rowIds, totalElId) => {
            let pageVerticalTotal = 0;
            let pageStudentTotal = 0;

            rowIds.forEach((rowId, index) => {
                const row = document.getElementById(rowId);
                if (!row) return;

                const rateCol2Input = row.querySelector('.rate-input');
                const examinersInput = row.querySelector('.examiners-input');
                const perStudentInput = row.querySelector('.per-student-input');
                const calcEl = row.querySelector('.remun-calc');
                const totalRemunEl = row.querySelector('.total-remun');
                const studentInput = row.querySelector('.student-count');

                let count = 0;
                let hasValue = false;

                if (index === 0) {
                    // Row 1: Automatically copies total students from Page 1
                    if (studentInput) {
                        // Only auto-update from Page 1 if user is not actively typing in this exact input
                        if (document.activeElement !== studentInput) {
                            if (studentCount > 0) {
                                studentInput.value = studentCount;
                            } else if (!studentInput.dataset.userEdited) {
                                studentInput.value = '';
                            }
                        }

                        const rawVal = studentInput.value.trim();
                        if (rawVal !== '') {
                            const parsed = parseFloat(rawVal);
                            if (!isNaN(parsed) && parsed > 0) {
                                count = parsed;
                                hasValue = true;
                            }
                        } else if (studentCount > 0) {
                            count = studentCount;
                            hasValue = true;
                            studentInput.value = studentCount;
                        }
                    }
                } else {
                    // Rows 2, 3, 4: Should remain empty until user enters student count in the column
                    if (studentInput) {
                        const rawVal = studentInput.value.trim();
                        if (rawVal !== '') {
                            const parsed = parseFloat(rawVal);
                            if (!isNaN(parsed) && parsed > 0) {
                                count = parsed;
                                hasValue = true;
                            }
                        }
                    }
                }

                if (hasValue && count > 0) {
                    // Student number entered (> 0):
                    // Populate default rates and examiners if empty (and not active element)
                    if (rateCol2Input && rateCol2Input.value.trim() === '' && rateCol2Input !== document.activeElement) {
                        rateCol2Input.value = rateCol2Input.dataset.default || '';
                    }
                    if (examinersInput && examinersInput.value.trim() === '' && examinersInput !== document.activeElement) {
                        examinersInput.value = examinersInput.dataset.default || '2';
                    }
                    if (perStudentInput && perStudentInput.value.trim() === '' && perStudentInput !== document.activeElement) {
                        perStudentInput.value = perStudentInput.dataset.default || '';
                    }

                    const rate = parseFloat(perStudentInput?.value) || parseFloat(perStudentInput?.dataset.default) || 0;
                    const rateDisplay = (rate % 1 === 0) ? rate.toFixed(0) : rate.toString();

                    pageStudentTotal += count;
                    const totalRemun = (count * rate).toFixed(2);

                    if (calcEl) {
                        calcEl.textContent = `${count} × ${rateDisplay}`;
                        if (index === 0 && batchCounts.length > 1 && count === studentCount) {
                            calcEl.title = batchCounts.map((b, i) => `Batch ${i + 1}: ${b} × ₹${rateDisplay} = ₹${(b * rate).toFixed(2)}`).join(' | ');
                        } else {
                            calcEl.title = `${count} students × ₹${rateDisplay}`;
                        }
                    }

                    if (totalRemunEl) {
                        totalRemunEl.textContent = totalRemun;
                    }

                    pageVerticalTotal += (count * rate);
                    row.style.backgroundColor = 'transparent';
                } else {
                    // Student number NOT entered or 0:
                    // All other boxes (Rate, Examiners, Per-student rate, Calc, Total) must display EMPTY!
                    if (rateCol2Input && rateCol2Input !== document.activeElement) {
                        rateCol2Input.value = '';
                    }
                    if (examinersInput && examinersInput !== document.activeElement) {
                        examinersInput.value = '';
                    }
                    if (perStudentInput && perStudentInput !== document.activeElement) {
                        perStudentInput.value = '';
                    }
                    if (calcEl) {
                        calcEl.textContent = '';
                        calcEl.title = '';
                    }
                    if (totalRemunEl) {
                        totalRemunEl.textContent = '';
                    }
                    row.style.backgroundColor = 'transparent';
                }
            });

            // Set lower box: total amount
            const totalEl = document.getElementById(totalElId);
            if (totalEl) {
                totalEl.textContent = pageVerticalTotal.toFixed(2);
            }

            return { verticalTotal: pageVerticalTotal, studentTotal: pageStudentTotal };
        };

        // Calculate Remuneration for Page 5 (Examiner 1 - External)
        const res1 = calculateRemunTable(
            ['remun-row-part1', 'remun-row-part2', 'remun-row-part3', 'remun-row-ogt'],
            'remun-total-p5'
        );
        const verticalTotal1 = res1.verticalTotal;

        // Calculate Remuneration for Page 6 (Examiner 2 - Internal)
        const res2 = calculateRemunTable(
            ['remun2-row-part1', 'remun2-row-part2', 'remun2-row-part3', 'remun2-row-ogt'],
            'remun-total-p6'
        );
        const verticalTotal2 = res2.verticalTotal;

        // Sync totals to Page 4, Page 5, and Page 6 receipt displays
        const page4TotalDisplays = document.querySelectorAll('.page4-total-present');
        page4TotalDisplays.forEach(disp => {
            if (disp.closest('#page5')) {
                const p5Students = res1.studentTotal > 0 ? res1.studentTotal.toString() : (totalPresentText !== '0' ? totalPresentText : '0');
                disp.textContent = p5Students;
            } else if (disp.closest('#page6')) {
                const p6Students = res2.studentTotal > 0 ? res2.studentTotal.toString() : (totalPresentText !== '0' ? totalPresentText : '0');
                disp.textContent = p6Students;
            } else {
                disp.textContent = totalPresentText;
            }
        });

        // Update total remuneration display across all pages
        const totalRemunDisplays = document.querySelectorAll('.total-remun-display');
        totalRemunDisplays.forEach(disp => {
            if (disp.closest('#page5')) disp.textContent = verticalTotal1.toFixed(2);
            if (disp.closest('#page6')) disp.textContent = verticalTotal2.toFixed(2);
        });

        // --- Sync to Page 8 (Final Bill) ---
        const intAmtInput = document.getElementById('p7-int-amt');
        const extAmtInput = document.getElementById('p7-ext-amt');

        if (extAmtInput) extAmtInput.value = Math.round(verticalTotal1);
        if (intAmtInput) intAmtInput.value = Math.round(verticalTotal2);

        // Trigger Page 8 recalculation
        if (typeof updatePage7Totals === 'function') {
            updatePage7Totals();
        }
    };

    // Listen for remuneration input changes
    document.addEventListener('input', (e) => {
        if (e.target.classList.contains('remun-input')) {
            updateTableTotals();
        }
    });

    // Listen for Part and Course dropdown changes to update active remuneration
    document.getElementById('part-dropdown')?.addEventListener('change', updateTableTotals);
    document.getElementById('course-dropdown')?.addEventListener('change', updateTableTotals);

    // Listen for both input and change events
    ['input', 'change'].forEach(eventType => {
        document.addEventListener(eventType, (e) => {
            if (e.target.classList.contains('col-5-input')) {
                const val = e.target.value.trim();
                if (val === '') {
                    delete e.target.dataset.userEdited;
                    delete e.target.dataset.autoCalc;
                } else {
                    e.target.dataset.userEdited = 'true';
                    delete e.target.dataset.autoCalc;
                }
            }
            if (e.target.classList.contains('table-input')) {
                updateTableTotals();
            }
        });
    });

    // Helper to convert numbers to words (Basic implementation for billing)
    const numberToWords = (num) => {
        if (num === 0) return 'Zero Only';
        const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

        const convert = (n) => {
            if (n < 20) return ones[n];
            if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
            if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' and ' + convert(n % 100) : '');
            if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + convert(n % 1000) : '');
            return n.toString();
        };

        return convert(Math.floor(num)) + ' Only';
    };

    // Global Staff Detail Synchronization
    const syncPage7To8 = () => {
        const mappings = {
            'p6-name-1': 'p7-exp-name',
            'p6-name-2': 'p7-lab-name-1',
            'p6-name-3': 'p7-lab-name-2',
            'p6-desig-1': 'p7-exp-desig',
            'p6-amt-1': 'p7-exp-amt',
            'p6-desig-2': 'p7-lab-desig-1',
            'p6-amt-2': 'p7-lab-amt-1',
            'p6-desig-3': 'p7-lab-desig-2',
            'p6-amt-3': 'p7-lab-amt-2'
        };

        Object.keys(mappings).forEach(sourceId => {
            const sourceEl = document.getElementById(sourceId);
            const targetEl = document.getElementById(mappings[sourceId]);

            if (sourceEl && targetEl) {
                let val = sourceEl.value;
                if (sourceId.includes('amt')) {
                    // Extract only numbers from the amount string (e.g. "224/-" becomes "224")
                    val = val.split('/')[0].replace(/[^0-9]/g, '');
                }
                targetEl.value = val;
            }
        });

        // After syncing to Page 8, recalculate the Page 8 totals
        if (typeof updatePage7Totals === 'function') {
            updatePage7Totals();
        }
    };
    window.syncPage7To8 = syncPage7To8;

    const updateStaffTotals = () => {
        const staffPage = document.getElementById('page7');
        if (!staffPage) return;

        let grandTotalSum = 0;
        let anyRowCalculated = false;
        const rows = staffPage.querySelectorAll('table tr');

        rows.forEach(row => {
            const dayInputs = row.querySelectorAll('.day-input');
            const totalBox = row.querySelector('.total-days-input');

            if (dayInputs.length > 0 && totalBox) {
                let rowSum = 0;
                let hasDayEntered = false;
                dayInputs.forEach(input => {
                    const v = parseFloat(input.value);
                    if (!isNaN(v) && v > 0) {
                        rowSum += v;
                        hasDayEntered = true;
                    }
                });

                if (hasDayEntered) {
                    totalBox.value = rowSum;
                } else if (totalBox.value) {
                    const tbVal = parseFloat(totalBox.value);
                    if (!isNaN(tbVal) && tbVal > 0) {
                        rowSum = tbVal;
                        hasDayEntered = true;
                    }
                }

                // Rate Multiplication
                const rateInput = row.querySelector('.rate-input');
                const amountInput = row.querySelector('.amount-input');

                if (rateInput && amountInput) {
                    const rateVal = parseFloat(rateInput.value.replace(/[^\d.]/g, '')) || 0;
                    if (rowSum > 0 && rateVal > 0) {
                        const amount = Math.round(rowSum * rateVal);
                        amountInput.value = amount + '/-';
                        grandTotalSum += amount;
                        anyRowCalculated = true;
                    } else {
                        // Check if an amount was entered directly into amountInput
                        const directAmt = parseFloat(amountInput.value.replace(/[^\d.]/g, '')) || 0;
                        if (directAmt > 0) {
                            grandTotalSum += directAmt;
                            anyRowCalculated = true;
                            if (!amountInput.value.includes('/-')) {
                                amountInput.value = directAmt + '/-';
                            }
                        }
                    }
                }
            }
        });

        // Update Final Totals
        const finalTotalInput = staffPage.querySelector('.staff-grand-total');
        const totalWordsInput = staffPage.querySelector('.staff-total-words');

        if (grandTotalSum > 0) {
            if (finalTotalInput) finalTotalInput.value = grandTotalSum + '/-';
            if (totalWordsInput) totalWordsInput.value = numberToWords(grandTotalSum);
        } else if (finalTotalInput && finalTotalInput.value) {
            // Preserve manually entered grand total if user typed directly into total box
            const manualTotal = parseFloat(finalTotalInput.value.replace(/[^\d.]/g, '')) || 0;
            if (manualTotal > 0) {
                if (!finalTotalInput.value.includes('/-')) finalTotalInput.value = manualTotal + '/-';
                if (totalWordsInput && !totalWordsInput.value) totalWordsInput.value = numberToWords(manualTotal);
            }
        }

        // Sync these amounts to Page 8 immediately after calculation
        syncPage7To8();
    };
    window.updateStaffTotals = updateStaffTotals;

    // Page 7 "Date of Examination on which worked" calendar picker & row copy logic
    const setupStaffExamDatePicker = () => {
        const syncRow1ToOtherStaffRows = (dateVal) => {
            const valToSync = (dateVal !== undefined && dateVal !== null) ? dateVal : '';
            const otherExamDates = document.querySelectorAll('#page7 tr:nth-child(n+3) .staff-exam-date');
            otherExamDates.forEach(ta => {
                ta.value = valToSync;
            });
        };

        const row1ExamDate = document.querySelector('#page7 tr:nth-child(2) .staff-exam-date');
        if (row1ExamDate) {
            ['input', 'change', 'keyup', 'paste'].forEach(evt => {
                row1ExamDate.addEventListener(evt, (e) => {
                    syncRow1ToOtherStaffRows(e.target.value);
                });
            });
        }

        const pickers = document.querySelectorAll('#page7 .staff-exam-date-picker');
        pickers.forEach(picker => {
            const onPick = (e) => {
                const val = e.target.value;
                if (!val) return;
                const parts = val.split('-');
                if (parts.length !== 3) return;
                const formatted = `${parts[2]}/${parts[1]}/${parts[0]}`;
                const cell = e.target.closest('td');
                const textarea = cell ? cell.querySelector('.staff-exam-date') : null;
                if (textarea) {
                    const current = textarea.value.trim();
                    if (!current) {
                        textarea.value = formatted;
                    } else if (!current.includes('To') && !current.includes('to') && current !== formatted) {
                        textarea.value = `${current} To ${formatted}`;
                    } else {
                        textarea.value = formatted;
                    }

                    // Copy selected date to rows 2, 3, 4 only on Page 7
                    syncRow1ToOtherStaffRows(textarea.value);
                }
            };
            picker.addEventListener('change', onPick);
            picker.addEventListener('input', onPick);
            picker.addEventListener('click', () => {
                try {
                    picker.showPicker();
                } catch (err) { }
            });
        });

        // Sync prep date from row 1 to rows 2, 3, 4 on Page 7
        const prepDates = document.querySelectorAll('#page7 .staff-prep-date');
        if (prepDates.length > 0) {
            prepDates[0].addEventListener('change', (e) => {
                prepDates.forEach((inp, idx) => {
                    if (idx > 0) inp.value = e.target.value;
                });
            });
        }

        // Sync clean date from row 1 to rows 2, 3, 4 on Page 7
        const cleanDates = document.querySelectorAll('#page7 .staff-clean-date');
        if (cleanDates.length > 0) {
            cleanDates[0].addEventListener('change', (e) => {
                cleanDates.forEach((inp, idx) => {
                    if (idx > 0) inp.value = e.target.value;
                });
            });
        }
    };
    setupStaffExamDatePicker();

    // Page 7 Dynamic Assistants & Servants Rows Setup
    const setupDynamicStaffRows = () => {
        const table = document.getElementById('p7-staff-table');
        const totalRow = document.getElementById('p7-total-row');
        const addBtn = document.getElementById('p7-add-row-btn');
        const topAddBtn = document.getElementById('p7-top-add-row-btn');
        if (!table || !totalRow) return;

        const reindexStaffRows = () => {
            const rows = table.querySelectorAll('tr.staff-row');
            rows.forEach((row, idx) => {
                const srCell = row.querySelector('.staff-sr-no');
                if (srCell) srCell.textContent = `${idx + 1}.`;
            });
            if (typeof updateStaffTotals === 'function') {
                updateStaffTotals();
            }
        };

        const bindStaffRowEvents = (row) => {
            // Attach oninput for days and rates
            row.querySelectorAll('.day-input, .total-days-input, .rate-input, .amount-input').forEach(inp => {
                inp.addEventListener('input', () => {
                    if (typeof updateStaffTotals === 'function') updateStaffTotals();
                });
            });

            // Date picker listener
            const picker = row.querySelector('.staff-exam-date-picker');
            if (picker && !picker.dataset.hasPickerListener) {
                picker.dataset.hasPickerListener = 'true';
                const onPick = (e) => {
                    const val = e.target.value;
                    if (!val) return;
                    const parts = val.split('-');
                    if (parts.length !== 3) return;
                    const formatted = `${parts[2]}/${parts[1]}/${parts[0]}`;
                    const cell = e.target.closest('td');
                    const textarea = cell ? cell.querySelector('.staff-exam-date') : null;
                    if (textarea) {
                        const current = textarea.value.trim();
                        if (!current) {
                            textarea.value = formatted;
                        } else if (!current.includes('To') && !current.includes('to') && current !== formatted) {
                            textarea.value = `${current} To ${formatted}`;
                        } else {
                            textarea.value = formatted;
                        }
                    }
                };
                picker.addEventListener('change', onPick);
                picker.addEventListener('input', onPick);
                picker.addEventListener('click', () => {
                    try { picker.showPicker(); } catch (err) { }
                });
            }

            // Sync prep / clean dates if row 1 changes
            const prepInp = row.querySelector('.staff-prep-date');
            if (prepInp) {
                prepInp.addEventListener('change', () => {
                    const allPrep = table.querySelectorAll('.staff-prep-date');
                    if (allPrep[0] === prepInp) {
                        allPrep.forEach((p, i) => { if (i > 0) p.value = prepInp.value; });
                    }
                });
            }

            const cleanInp = row.querySelector('.staff-clean-date');
            if (cleanInp) {
                cleanInp.addEventListener('change', () => {
                    const allClean = table.querySelectorAll('.staff-clean-date');
                    if (allClean[0] === cleanInp) {
                        allClean.forEach((c, i) => { if (i > 0) c.value = cleanInp.value; });
                    }
                });
            }
        };

        // Bind existing rows
        table.querySelectorAll('tr.staff-row').forEach(row => bindStaffRowEvents(row));

        const addStaffRow = () => {
            const currentRows = table.querySelectorAll('tr.staff-row');
            const newIndex = currentRows.length + 1;

            // Default dates copy from row 1 if filled
            const row1ExamDate = document.querySelector('#page7 tr.staff-row .staff-exam-date');
            const defaultExamDate = row1ExamDate ? row1ExamDate.value : '';

            const row1PrepDate = document.querySelector('#page7 tr.staff-row .staff-prep-date');
            const defaultPrepDate = row1PrepDate ? row1PrepDate.value : '';

            const row1CleanDate = document.querySelector('#page7 tr.staff-row .staff-clean-date');
            const defaultCleanDate = row1CleanDate ? row1CleanDate.value : '';

            const tr = document.createElement('tr');
            tr.className = 'staff-row dynamic-staff-row';
            tr.innerHTML = `
                <td style="text-align: center;" class="staff-sr-no">${newIndex}.</td>
                <td style="padding: 1px;"><textarea id="p6-name-${newIndex}" class="staff-input staff-name-input"
                        style="width: 100%; border: none; padding: 2px; font-weight: bold; font-size: 10pt; resize: none; overflow: hidden; font-family: inherit; min-height: 28px;"
                        rows="1" placeholder=""></textarea></td>
                <td style="padding: 1px;"><input type="text" id="p6-desig-${newIndex}" value="Lab. Attendant"
                        class="staff-input" style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="padding: 1px;">
                    <div style="display: flex; align-items: center; justify-content: center; gap: 2px; position: relative; width: 100%; min-height: 28px;">
                        <textarea id="p7-exam-date-${newIndex}" class="staff-input staff-exam-date" placeholder="DD/MM/YYYY"
                            style="width: calc(100% - 24px); border: none; padding: 2px; text-align: center; resize: none; overflow: hidden; font-family: inherit; font-size: 9pt; min-height: 26px; line-height: 1.2;"
                            rows="1">${defaultExamDate}</textarea>
                        <div class="no-print"
                            style="position: relative; width: 20px; height: 20px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;">
                            <input type="date" class="staff-exam-date-picker" title="Select Date from Calendar"
                                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; z-index: 2;">
                            <svg width="15" height="15" fill="none" stroke="#2563eb" stroke-width="2" viewBox="0 0 24 24" style="pointer-events: none; z-index: 1;">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                        </div>
                    </div>
                </td>
                <td style="padding: 1px;"><input type="date" id="p7-prep-date-${newIndex}" value="${defaultPrepDate}"
                        class="staff-input staff-prep-date" title="Date of Preparation"
                        style="width: 100%; border: none; padding: 2px; text-align: center; cursor: pointer; font-size: 9.5pt; font-family: inherit; font-weight: bold; white-space: nowrap;">
                </td>
                <td style="padding: 1px;"><input type="date" id="p7-clean-date-${newIndex}" value="${defaultCleanDate}"
                        class="staff-input staff-clean-date" title="Date of Cleaning"
                        style="width: 100%; border: none; padding: 2px; text-align: center; cursor: pointer; font-size: 9.5pt; font-family: inherit; font-weight: bold; white-space: nowrap;">
                </td>
                <td style="padding: 1px;"><input type="number" id="p7-exam-days-${newIndex}" value=""
                        class="staff-input day-input" oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="padding: 1px;"><input type="number" id="p7-prep-days-${newIndex}" value=""
                        class="staff-input day-input" oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="padding: 1px;"><input type="number" id="p7-clean-days-${newIndex}" value=""
                        class="staff-input day-input" oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="padding: 1px;"><input type="number" id="p7-total-days-${newIndex}" value=""
                        class="staff-input total-days-input" oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center; font-weight: bold;">
                </td>
                <td style="padding: 1px;"><input type="text" id="p7-rate-${newIndex}" value="21/-"
                        class="staff-input rate-input" oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="padding: 1px;"><input type="text" id="p6-amt-${newIndex}" value="" class="staff-input amount-input"
                        oninput="updateStaffTotals()"
                        style="width: 100%; border: none; padding: 2px; text-align: center;"></td>
                <td style="text-align: center; vertical-align: middle;">
                    <button type="button" class="remove-staff-row-btn no-print" title="Delete this row"
                        style="background: #fff; border: 1px solid #fca5a5; border-radius: 3px; color: #ef4444; font-size: 10px; font-weight: bold; cursor: pointer; padding: 1px 5px; line-height: 1.2; display: inline-flex; align-items: center; justify-content: center; transition: all 0.15s;">✕</button>
                </td>
            `;

            totalRow.parentNode.insertBefore(tr, totalRow);
            bindStaffRowEvents(tr);
            reindexStaffRows();
        };

        window.addStaffRow = addStaffRow;

        if (addBtn) {
            addBtn.addEventListener('click', addStaffRow);
        }

        if (topAddBtn) {
            topAddBtn.addEventListener('click', addStaffRow);
        }

        // Delegate row removal
        table.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-staff-row-btn')) {
                const row = e.target.closest('tr.staff-row');
                if (row) {
                    row.remove();
                    reindexStaffRows();
                }
            }
        });
    };
    setupDynamicStaffRows();

    // Page 1 "Batch No. Date and time of the Practical examination" calendar picker logic
    const setupBatchDatePicker = () => {
        const pickers = document.querySelectorAll('.batch-date-picker');
        pickers.forEach(picker => {
            if (picker.dataset.hasPickerListener === 'true') return;
            picker.dataset.hasPickerListener = 'true';
            const onPick = (e) => {
                const val = e.target.value;
                if (!val) return;
                const parts = val.split('-');
                if (parts.length !== 3) return;
                const formatted = `${parts[2]}/${parts[1]}/${parts[0]}`;
                const container = e.target.closest('td');
                const dateInput = container ? container.querySelector('.batch-date-input') : null;
                if (dateInput) {
                    dateInput.value = formatted;
                }
            };
            picker.addEventListener('change', onPick);
            picker.addEventListener('input', onPick);
            picker.addEventListener('click', () => {
                try {
                    picker.showPicker();
                } catch (err) { }
            });
        });
    };
    setupBatchDatePicker();

    // Page 1 Dynamic Batch Rows Setup
    const setupDynamicBatchRows = () => {
        const table = document.getElementById('p1-attendance-table');
        const totalRow = document.getElementById('p1-total-row');
        const addBtn = document.getElementById('add-batch-row-btn');
        if (!table || !totalRow || !addBtn) return;

        const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];

        const moveAddButtonToLastRow = () => {
            const btnContainer = document.getElementById('batch-add-btn-container');
            if (!btnContainer) return;
            const allBatchRows = table.querySelectorAll('tr.batch-row');
            if (allBatchRows.length > 0) {
                const lastRow = allBatchRows[allBatchRows.length - 1];
                const firstTd = lastRow.querySelector('td');
                if (firstTd) {
                    firstTd.appendChild(btnContainer);
                }
            }
        };

        addBtn.addEventListener('click', () => {
            const currentRows = table.querySelectorAll('tr.batch-row');
            const newIndex = currentRows.length + 1;
            const roman = (newIndex <= romanNumerals.length) ? romanNumerals[newIndex - 1] : String(newIndex);
            const defaultBatchName = `Batch ${roman}`;

            // Build select options
            let optionsHtml = '';
            const maxOptions = Math.max(8, newIndex + 2);
            for (let i = 1; i <= maxOptions; i++) {
                const r = (i <= romanNumerals.length) ? romanNumerals[i - 1] : String(i);
                const bName = `Batch ${r}`;
                const isSelected = (bName === defaultBatchName) ? 'selected' : '';
                optionsHtml += `<option value="${bName}" ${isSelected}>${bName}</option>`;
            }

            const tr = document.createElement('tr');
            tr.className = 'batch-row dynamic-batch-row';
            tr.style.height = '47.15pt';
            tr.innerHTML = `
                <td width=131 valign=top style='width:97.95pt;border:1px solid #000000;padding:0cm 5.4pt 0cm 5.4pt;height:47.15pt'>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px;">
                        <p class=MsoNormal style='margin: 0; flex: 1;'><b><span lang=EN-US>
                            <select id="p1-batch-dropdown-${newIndex}" class="batch-dropdown" style="font-size: 13px; font-weight: bold; font-family: inherit; margin: 0; padding: 2px 4px; border: 1px solid #ccc; border-radius: 4px; background: white; cursor: pointer; width: 100%;">
                                ${optionsHtml}
                            </select>
                        </span></b></p>
                        <button type="button" class="remove-batch-row-btn no-print" title="Delete this batch row" style="background: none; border: 1px solid #fca5a5; border-radius: 4px; color: #ef4444; font-size: 11px; font-weight: bold; cursor: pointer; padding: 1px 5px; margin-left: 4px; line-height: 1.2; display: inline-flex; align-items: center; justify-content: center;">✕</button>
                    </div>
                    <div class="batch-datetime-container" style="display: flex; align-items: center; justify-content: center; gap: 2px; position: relative; width: 100%; margin-top: 4px;">
                        <input type="text" class="batch-date-input" placeholder="DD/MM/YYYY" id="p1-batch-date-${newIndex}"
                            style="width: calc(100% - 22px); border: 1px solid #ccc; border-radius: 3px; padding: 2px 3px; font-size: 11px; text-align: center; font-family: inherit; background: white;">
                        <div class="no-print" style="position: relative; width: 18px; height: 18px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center;">
                            <input type="date" class="batch-date-picker" title="Select Date from Calendar"
                                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; z-index: 2;">
                            <svg width="15" height="15" fill="none" stroke="#2563eb" stroke-width="2" viewBox="0 0 24 24" style="pointer-events: none; z-index: 1;">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                        </div>
                    </div>
                </td>
                <td width=131 valign=top style='width:97.95pt;border:1px solid #000000;padding:0cm 5.4pt 0cm 5.4pt;height:47.15pt'>
                    <p class=MsoNormal align=center style='text-align:center'><span lang=EN-US><input type="text"
                                class="table-input col-2-input" placeholder="0" id="p1-r${newIndex}-c2"></span></p>
                </td>
                <td width=131 valign=top style='width:97.95pt;border:1px solid #000000;padding:0cm 5.4pt 0cm 5.4pt;height:47.15pt'>
                    <p class=MsoNormal align=center style='text-align:center'><span lang=EN-US><input type="text"
                                class="table-input col-3-input" placeholder="0" id="p1-r${newIndex}-c3"></span></p>
                </td>
                <td width=131 valign=top style='width:97.95pt;border:1px solid #000000;padding:0cm 5.4pt 0cm 5.4pt;height:47.15pt'>
                    <p class=MsoNormal align=center style='text-align:center'><span lang=EN-US><input type="text"
                                class="table-input col-4-input" placeholder="0" id="p1-r${newIndex}-c4"></span></p>
                </td>
                <td width=131 valign=top style='width:98.0pt;border:1px solid #000000;padding:0cm 5.4pt 0cm 5.4pt;height:47.15pt'>
                    <p class=MsoNormal align=center style='text-align:center'><span lang=EN-US><input type="text"
                                class="table-input col-5-input" placeholder="0" id="p1-r${newIndex}-c5"></span></p>
                </td>
            `;

            // Insert before total row
            totalRow.parentNode.insertBefore(tr, totalRow);

            // Move the Add Batch button container to the new last row
            moveAddButtonToLastRow();

            // Bind remove event
            const removeBtn = tr.querySelector('.remove-batch-row-btn');
            if (removeBtn) {
                removeBtn.addEventListener('click', () => {
                    tr.remove();
                    moveAddButtonToLastRow();
                    updateTableTotals();
                });
            }

            // Initialize calendar picker for the new row
            setupBatchDatePicker();

            // Update field keys and recalculate table totals
            assignPermanentFieldKeys();
            updateTableTotals();
        });
    };
    setupDynamicBatchRows();

    // Autonomous Practical Bill (Page 8) Logic
    const recalculateFinalSummary = () => {
        const getVal = (id) => {
            const el = document.getElementById(id);
            if (!el) return 0;
            const raw = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? el.value : el.textContent;
            return parseFloat(raw) || 0;
        };
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (!el) return;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.value = val;
            } else {
                el.textContent = val;
            }
        };

        const exp = getVal('sum-exp');
        const int = getVal('sum-int');
        const ext = getVal('sum-ext');
        const lab = getVal('sum-lab');
        const paper = parseFloat(document.querySelector('.sum-manual-input')?.value) || 0;
        const ta = getVal('sum-ta');
        const da = getVal('sum-da');
        const local = getVal('sum-local');

        const total = exp + int + ext + lab + paper + ta + da + local;
        setVal('final-grand-total', total);
        setVal('bill-grand-total', total);
    };

    const updateFinalSummary = () => {
        const getVal = (id) => {
            const el = document.getElementById(id);
            if (!el) return 0;
            const raw = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? el.value : el.textContent;
            return parseFloat(raw) || 0;
        };

        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (!el) return;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.value = val;
            } else {
                el.textContent = val;
            }
        };

        const exp = getVal('exp-bill-total');
        const ext = getVal('ext-bill-total');
        const int = getVal('int-bill-total');
        const lab = getVal('lab-bill-total');
        const taSum = getVal('tada-ta-sum');
        const autoSum = getVal('tada-auto-sum');
        const daSum = getVal('tada-da-sum');
        const localSum = getVal('tada-local-sum');
        const tadaUpperSum = getVal('tada-bill-total');

        // TA is TA + Auto from the lower TA/DA table, or falls back to upper TA/DA amount if entered there
        const taVal = (taSum + autoSum) > 0 ? (taSum + autoSum) : (daSum === 0 && localSum === 0 ? tadaUpperSum : 0);
        const daVal = daSum;
        const localVal = localSum;
        const paper = parseFloat(document.querySelector('.sum-manual-input')?.value) || 0;

        setVal('sum-exp', exp);
        setVal('sum-ext', ext);
        setVal('sum-int', int);
        setVal('sum-lab', lab);
        setVal('sum-ta', taVal);
        setVal('sum-da', daVal);
        setVal('sum-local', localVal);

        const total = exp + ext + int + lab + taVal + daVal + localVal + paper;
        setVal('final-grand-total', total);
        setVal('bill-grand-total', total);
    };

    const updatePage7Totals = () => {
        const sumSection = (inputClass, totalId) => {
            const inputs = document.querySelectorAll(inputClass);
            let total = 0;
            inputs.forEach(input => total += parseFloat(input.value) || 0);
            const totalEl = document.getElementById(totalId);
            if (totalEl) {
                if (totalEl.tagName === 'INPUT' || totalEl.tagName === 'TEXTAREA') {
                    totalEl.value = total;
                } else {
                    totalEl.textContent = total;
                }
            }
            return total;
        };

        sumSection('.exp-amt-input', 'exp-bill-total');
        sumSection('.ext-amt-input', 'ext-bill-total');
        sumSection('.int-amt-input', 'int-bill-total');
        sumSection('.lab-amt-input', 'lab-bill-total');
        sumSection('.tada-amt-input', 'tada-bill-total');

        updateFinalSummary();
    };

    // Attach listeners for Page 8 inputs
    document.addEventListener('input', (e) => {
        if (!e.target) return;

        // Section totals on Page 8 that can be manually edited by the user
        const p8SectionTotals = ['exp-bill-total', 'ext-bill-total', 'int-bill-total', 'lab-bill-total', 'tada-bill-total'];
        if (p8SectionTotals.includes(e.target.id)) {
            updateFinalSummary();
            return;
        }

        // Row item amount inputs trigger section calculation
        if (e.target.classList.contains('exp-amt-input') ||
            e.target.classList.contains('ext-amt-input') ||
            e.target.classList.contains('int-amt-input') ||
            e.target.classList.contains('lab-amt-input') ||
            e.target.classList.contains('tada-amt-input')) {
            updatePage7Totals();
            return;
        }

        // If user is editing a summary list item directly
        if (e.target.id && (e.target.id.startsWith('sum-') || e.target.classList.contains('sum-manual-input'))) {
            recalculateFinalSummary();
            return;
        }

        // If user edited a TA/DA row total, column sum, or grand total directly
        if (e.target.id === 'tada-grand-total' || e.target.id === 'tada-total-1' || e.target.id === 'tada-total-2' ||
            e.target.id === 'tada-ta-sum' || e.target.id === 'tada-auto-sum' || e.target.id === 'tada-da-sum' || e.target.id === 'tada-local-sum') {
            const upperTadaInput = document.querySelector('.tada-amt-input');
            if (e.target.id === 'tada-grand-total' && upperTadaInput) {
                upperTadaInput.value = e.target.value;
                const upperTotal = document.getElementById('tada-bill-total');
                if (upperTotal) upperTotal.value = e.target.value;
            }
            updateFinalSummary();
            return;
        }

        if (e.target.id === 'final-grand-total') {
            const bgt = document.getElementById('bill-grand-total');
            if (bgt) bgt.value = e.target.value;
            return;
        }
        if (e.target.id === 'bill-grand-total') {
            const fgt = document.getElementById('final-grand-total');
            if (fgt) fgt.value = e.target.value;
            return;
        }

        // Bi-directional Month & Year sync
        if (e.target.id === 'p8-month-input') {
            const mVal = e.target.value;
            const mDrop = document.getElementById('month-dropdown');
            if (mDrop && mDrop.value !== mVal) mDrop.value = mVal;
            document.querySelectorAll('.month-display').forEach(d => {
                if (d !== e.target) {
                    if (d.tagName === 'INPUT' || d.tagName === 'TEXTAREA') d.value = mVal;
                    else d.textContent = mVal;
                }
            });
            return;
        }
        if (e.target.id === 'p8-year-input') {
            const yVal = e.target.value;
            const yDrop = document.getElementById('year-dropdown');
            if (yDrop && yDrop.value !== yVal) yDrop.value = yVal;
            document.querySelectorAll('.year-display').forEach(d => {
                if (d !== e.target) {
                    if (d.tagName === 'INPUT' || d.tagName === 'TEXTAREA') d.value = yVal;
                    else d.textContent = yVal;
                }
            });
            return;
        }
    });

    // TA/DA Bill (Page 8) Logic
    const updateTadaTotals = () => {
        let taSum = 0, autoSum = 0, daSum = 0, localSum = 0, grandSum = 0;

        [1, 2].forEach(rowNum => {
            const ta = parseFloat(document.querySelector(`.tada-val-input[data-row="${rowNum}"][data-type="ta"]`)?.value) || 0;
            const auto = parseFloat(document.querySelector(`.tada-val-input[data-row="${rowNum}"][data-type="auto"]`)?.value) || 0;
            const da = parseFloat(document.querySelector(`.tada-val-input[data-row="${rowNum}"][data-type="da"]`)?.value) || 0;
            const local = parseFloat(document.querySelector(`.tada-val-input[data-row="${rowNum}"][data-type="local"]`)?.value) || 0;

            const rowTotal = ta + auto + da + local;
            const totalEl = document.getElementById(`tada-total-${rowNum}`);
            if (totalEl) {
                if (totalEl.tagName === 'INPUT' || totalEl.tagName === 'TEXTAREA') {
                    totalEl.value = rowTotal;
                } else {
                    totalEl.textContent = rowTotal;
                }
            }

            taSum += ta;
            autoSum += auto;
            daSum += da;
            localSum += local;
            grandSum += rowTotal;
        });

        const setTotal = (id, val) => {
            const el = document.getElementById(id);
            if (el) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.value = val;
                } else {
                    el.textContent = val;
                }
            }
        };

        setTotal('tada-ta-sum', taSum);
        setTotal('tada-auto-sum', autoSum);
        setTotal('tada-da-sum', daSum);
        setTotal('tada-local-sum', localSum);
        setTotal('tada-grand-total', grandSum);

        // Also sync grandSum to upper TA/DA table input if tada-amt-input is empty or auto-synced
        const upperTadaInput = document.querySelector('.tada-amt-input');
        if (upperTadaInput && (grandSum > 0 || upperTadaInput.dataset.autoSynced === 'true')) {
            upperTadaInput.value = grandSum > 0 ? grandSum : '';
            upperTadaInput.dataset.autoSynced = 'true';
            const upperTotal = document.getElementById('tada-bill-total');
            if (upperTotal) {
                if (upperTotal.tagName === 'INPUT' || upperTotal.tagName === 'TEXTAREA') {
                    upperTotal.value = grandSum;
                } else {
                    upperTotal.textContent = grandSum;
                }
            }
        }

        updateFinalSummary();
    };

    document.addEventListener('input', (e) => {
        if (e.target.classList.contains('tada-val-input')) {
            updateTadaTotals();
        }
    });

    // Global Synchronization Listener
    document.addEventListener('input', (e) => {
        // If anything on Page 7 changes, update staff totals and sync to Page 8
        if (e.target.closest('#page7')) {
            updateStaffTotals();
            syncPage7To8();
        }

        const id = e.target.id;
        if (!id) return;

        // Global Examiner & Remuneration Sync
        const examinerMappings = {
            'p1-ext-name': ['p7-ext-name', 'p8-ext-name', 'p8-tada-ext-name'],
            'p7-ext-name': ['p1-ext-name', 'p8-ext-name', 'p8-tada-ext-name'],
            'p8-ext-name': ['p1-ext-name', 'p7-ext-name', 'p8-tada-ext-name'],
            'p8-tada-ext-name': ['p1-ext-name', 'p7-ext-name', 'p8-ext-name'],
            'p1-int-name': ['p7-int-name'],
            'p7-int-name': ['p1-int-name'],
            'p1-ext-college': ['p8-ext-college'],
            'p8-ext-college': ['p1-ext-college'],
            'p1-ext-desig': ['p7-ext-desig', 'p8-tada-desig-1', 'p8-tada-upper-desig'],
            'p1-int-desig': ['p7-int-desig'],
            'p8-ext-bank': ['p8-tada-bank'],
            'p8-tada-bank': ['p8-ext-bank'],
            'p8-ext-acc': ['p8-tada-acc'],
            'p8-tada-acc': ['p8-ext-acc'],
            'p8-ext-ifsc': ['p8-tada-ifsc'],
            'p8-tada-ifsc': ['p8-ext-ifsc'],
            'p5-exam-title-1': ['p6-exam-title-1'],
            'p6-exam-title-1': ['p5-exam-title-1'],
            'p5-exam-title-2': ['p6-exam-title-2'],
            'p6-exam-title-2': ['p5-exam-title-2'],
            'p5-exam-title-3': ['p6-exam-title-3'],
            'p6-exam-title-3': ['p5-exam-title-3'],
            'p5-exam-title-ogt': ['p6-exam-title-ogt'],
            'p6-exam-title-ogt': ['p5-exam-title-ogt'],
            'p5-student-count-1': ['p6-student-count-1'],
            'p6-student-count-1': ['p5-student-count-1'],
            'p5-student-count-2': ['p6-student-count-2'],
            'p6-student-count-2': ['p5-student-count-2'],
            'p5-student-count-3': ['p6-student-count-3'],
            'p6-student-count-3': ['p5-student-count-3'],
            'p5-student-count-ogt': ['p6-student-count-ogt'],
            'p6-student-count-ogt': ['p5-student-count-ogt'],

            'p5-rate-1': ['p6-rate-1'],
            'p6-rate-1': ['p5-rate-1'],
            'p5-examiners-1': ['p6-examiners-1'],
            'p6-examiners-1': ['p5-examiners-1'],
            'p5-per-student-1': ['p6-per-student-1'],
            'p6-per-student-1': ['p5-per-student-1'],

            'p5-rate-2': ['p6-rate-2'],
            'p6-rate-2': ['p5-rate-2'],
            'p5-examiners-2': ['p6-examiners-2'],
            'p6-examiners-2': ['p5-examiners-2'],
            'p5-per-student-2': ['p6-per-student-2'],
            'p6-per-student-2': ['p5-per-student-2'],

            'p5-rate-3': ['p6-rate-3'],
            'p6-rate-3': ['p5-rate-3'],
            'p5-examiners-3': ['p6-examiners-3'],
            'p6-examiners-3': ['p5-examiners-3'],
            'p5-per-student-3': ['p6-per-student-3'],
            'p6-per-student-3': ['p5-per-student-3'],

            'p5-rate-ogt': ['p6-rate-ogt'],
            'p6-rate-ogt': ['p5-rate-ogt'],
            'p5-examiners-ogt': ['p6-examiners-ogt'],
            'p6-examiners-ogt': ['p5-examiners-ogt'],
            'p5-per-student-ogt': ['p6-per-student-ogt'],
            'p6-per-student-ogt': ['p5-per-student-ogt']
        };

        if (e.target.classList.contains('student-count-input')) {
            if (e.target.value.trim() !== '') {
                e.target.dataset.userEdited = 'true';
            } else {
                delete e.target.dataset.userEdited;
            }
        }

        if (examinerMappings[id]) {
            examinerMappings[id].forEach(targetId => {
                const tel = document.getElementById(targetId);
                if (tel) {
                    tel.value = e.target.value;
                    if (id.includes('student-count')) {
                        if (e.target.value.trim() !== '') {
                            tel.dataset.userEdited = 'true';
                        } else {
                            delete tel.dataset.userEdited;
                        }
                    }
                }
            });
            if (id.includes('student-count') || id.includes('rate-') || id.includes('per-student-') || id.includes('examiners-')) {
                updateTableTotals();
            }
        }
    });

    // Page 8 TA/DA Date Picker click handler
    document.querySelectorAll('.tada-date-picker').forEach(picker => {
        picker.addEventListener('click', () => {
            try { picker.showPicker(); } catch (err) { }
        });
    });

    // --- Auto-Save and Auto-Load Persistence ---
    // --- Status Indicator ---
    const statusDiv = document.createElement('div');
    statusDiv.id = 'persistence-status';
    statusDiv.style.cssText = 'position: fixed; bottom: 10px; right: 10px; padding: 5px 15px; border-radius: 20px; font-size: 13px; font-weight: 500; font-family: sans-serif; z-index: 10000; background: rgba(0,0,0,0.8); color: white; display: none; transition: all 0.3s ease; box-shadow: 0 2px 10px rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1);';
    document.body.appendChild(statusDiv);

    let statusTimeout;
    const showStatus = (text, type = 'info') => {
        clearTimeout(statusTimeout);
        statusDiv.textContent = text;
        statusDiv.style.display = 'block';
        statusDiv.style.opacity = '1';

        if (type === 'success') {
            statusDiv.style.background = 'rgba(40, 167, 69, 0.9)'; // Green
        } else if (type === 'error') {
            statusDiv.style.background = 'rgba(220, 53, 69, 0.9)'; // Red
        } else {
            statusDiv.style.background = 'rgba(0, 0, 0, 0.8)'; // Default Black
        }

        statusTimeout = setTimeout(() => {
            statusDiv.style.opacity = '0';
            setTimeout(() => { statusDiv.style.display = 'none'; }, 300);
        }, 2000);
    };

    let isClearing = false;
    let isLoading = false;

    // Assign permanent, deterministic data-bill-key to every input/select/textarea
    const assignPermanentFieldKeys = () => {
        const container = document.getElementById('app-container') || document.body;
        const fields = container.querySelectorAll('input, textarea, select');
        fields.forEach((field) => {
            if (field.classList.contains('page-date-sync-input') ||
                field.classList.contains('batch-date-picker') ||
                field.classList.contains('staff-exam-date-picker') ||
                field.id === 'login-username' ||
                field.id === 'login-password') {
                return;
            }
            if (field.id) {
                field.dataset.billKey = field.id;
            }
        });
    };

    const saveAllData = (isManual = false) => {
        if (isClearing || isLoading) return;
        try {
            assignPermanentFieldKeys();
            const data = {
                version: 3,
                savedAt: new Date().toISOString(),
                billing_date: getActiveBillingDate(),
                by_id: {},
                by_key: {}
            };

            const container = document.getElementById('app-container') || document.body;
            const inputs = container.querySelectorAll('input, textarea, select');
            inputs.forEach((el) => {
                // Don't save login credentials or picker widgets
                if (el.id === 'login-username' || el.id === 'login-password') return;
                if (el.classList.contains('page-date-sync-input') ||
                    el.classList.contains('batch-date-picker') ||
                    el.classList.contains('staff-exam-date-picker')) return;

                const val = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;

                if (el.id) {
                    data.by_id[el.id] = val;
                }
                if (el.dataset.billKey) {
                    data.by_key[el.dataset.billKey] = val;
                }
            });

            localStorage.setItem('exam_bill_data', JSON.stringify(data));

            if (isManual) {
                showStatus('✓ All Bill Data Saved Permanently!', 'success');
                const saveBtns = document.querySelectorAll('button[onclick*="saveAllBillDataManually"]');
                saveBtns.forEach(btn => {
                    btn.style.transition = 'all 0.2s ease';
                    btn.style.transform = 'scale(1.05)';
                    btn.style.backgroundColor = '#219653';
                    setTimeout(() => {
                        btn.style.transform = 'scale(1)';
                        btn.style.backgroundColor = '#27ae60';
                    }, 400);
                });
            } else {
                showStatus('Auto-saved', 'success');
            }
        } catch (e) {
            console.error('Save failed:', e);
            showStatus('Save Error', 'error');
        }
    };

    const saveAllBillDataManually = () => {
        saveAllData(true);
    };

    // Self-healing sanitizer: cleans up corrupted values caused by legacy index shifts
    const sanitizeAndRepairCorruptedData = () => {
        // 1. Repair candidate count inputs on Page 1 (must be numeric/seats, never date strings)
        const countInputs = document.querySelectorAll('.col-2-input, .col-3-input, .col-4-input, .col-5-input');
        countInputs.forEach(inp => {
            const v = (inp.value || '').trim();
            if (/^\d{4}-\d{2}-\d{2}$/.test(v) || /^\d{2}\/\d{2}\/\d{4}$/.test(v) || /^\d{4}\/\d{2}\/\d{2}$/.test(v)) {
                inp.value = '';
            }
        });

        // 2. Repair Page 7 designations: defaults if numbers or amounts like "224/-" were accidentally saved
        const desigDefaults = {
            'p6-desig-1': 'Expert',
            'p6-desig-2': 'Lab. Attendant',
            'p6-desig-3': 'Lab. Attendant',
            'p6-desig-4': 'Peon / Servant'
        };
        Object.keys(desigDefaults).forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const v = (el.value || '').trim();
                if (/^\d+/.test(v) || v.includes('/-') || !v) {
                    el.value = desigDefaults[id];
                }
            }
        });

        // 3. Repair Page 7 footer fields
        const durationEl = document.getElementById('p7-duration-days');
        if (durationEl) {
            const v = (durationEl.value || '').trim();
            if (v.includes('/') || isNaN(parseInt(v)) || parseInt(v) > 30) {
                durationEl.value = '06';
            }
        }

        const overHoursEl = document.getElementById('p7-over-hours');
        if (overHoursEl) {
            const v = (overHoursEl.value || '').trim();
            if (v.includes('/') || isNaN(parseInt(v)) || parseInt(v) > 24) {
                overHoursEl.value = '08';
            }
        }

        const startEl = document.getElementById('p7-daily-start');
        if (startEl) {
            const v = (startEl.value || '').trim();
            if (v.includes('/') || v.includes('dred') || !v) {
                startEl.value = '10.30 am';
            }
        }

        const endEl = document.getElementById('p7-daily-end');
        if (endEl) {
            const v = (endEl.value || '').trim();
            if (v.includes('/') || !v) {
                endEl.value = '6.00 pm';
            }
        }
    };

    // Debounce function to prevent excessive saving
    let saveTimeout;
    const debouncedSave = () => {
        if (isClearing || isLoading) return;
        clearTimeout(saveTimeout);
        statusDiv.textContent = 'Saving...';
        statusDiv.style.display = 'block';
        statusDiv.style.opacity = '1';
        statusDiv.style.background = 'rgba(0, 123, 255, 0.8)'; // Blue for saving

        saveTimeout = setTimeout(() => {
            saveAllData(false);
        }, 800);
    };

    const loadAllData = () => {
        let savedData = null;

        // Check if there is data in the URL query params
        try {
            if (typeof window !== 'undefined' && window.location && window.location.search) {
                const urlParams = new URLSearchParams(window.location.search);
                const sharedBase64 = urlParams.get('bill_data');
                if (sharedBase64) {
                    const decodedJson = decodeURIComponent(escape(atob(sharedBase64)));
                    savedData = decodedJson;
                    localStorage.setItem('exam_bill_data', decodedJson);

                    // Clean the URL search params without refreshing the page
                    const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                    window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
                }
            }
        } catch (e) {
            console.error('Failed to parse query param data:', e);
        }

        if (!savedData) {
            try {
                savedData = localStorage.getItem('exam_bill_data');
            } catch (e) {
                console.error('Failed to read localStorage:', e);
            }
        }

        if (!savedData) return false;

        isLoading = true;
        try {
            const data = JSON.parse(savedData);
            assignPermanentFieldKeys();
            const container = document.getElementById('app-container') || document.body;
            const allFields = container.querySelectorAll('input, textarea, select');

            // 1. Restore by deterministic key
            if (data.by_key && typeof data.by_key === 'object') {
                allFields.forEach(el => {
                    if (el.id === 'login-username' || el.id === 'login-password') return;
                    const key = el.dataset.billKey;
                    if (key && data.by_key[key] !== undefined) {
                        if (el.type === 'checkbox' || el.type === 'radio') {
                            el.checked = Boolean(data.by_key[key]);
                        } else {
                            el.value = data.by_key[key];
                        }
                    }
                });
            }

            // 2. Restore by ID
            if (data.by_id && typeof data.by_id === 'object') {
                Object.keys(data.by_id).forEach(id => {
                    if (id === 'login-username' || id === 'login-password') return;
                    const el = document.getElementById(id);
                    if (el) {
                        if (el.type === 'checkbox' || el.type === 'radio') {
                            el.checked = Boolean(data.by_id[id]);
                        } else {
                            el.value = data.by_id[id];
                        }
                    }
                });
            }

            // Run self-healing sanitizer to fix any previously corrupted fields
            sanitizeAndRepairCorruptedData();

            // Ensure subject text box is properly restored
            const savedSubject = data.by_id ? (data.by_id['subject-input'] || data.by_id['subject-dropdown']) : null;
            const subjInputEl = document.getElementById('subject-input');
            if (savedSubject !== null && savedSubject !== undefined) {
                if (subjInputEl) {
                    subjInputEl.value = savedSubject;
                }
                updateSubjectDisplays(savedSubject);
            } else {
                const fallbackSubject = subjInputEl ? subjInputEl.value : '';
                updateSubjectDisplays(fallbackSubject);
            }

            // Restore saved examination date across pages
            const savedDate = data.billing_date || (data.by_id ? data.by_id['date-input'] : null);
            if (savedDate) {
                updateAllDateDisplays(savedDate);
            }

            // Restore saved independent dates for Sheet 3, 4, 5, 6
            ['p3', 'p4', 'p5', 'p6'].forEach(prefix => {
                const savedVal = (data.by_id && data.by_id[`${prefix}-date-input`]) || 
                                 (data.by_key && data.by_key[`${prefix}-date-input`]);
                if (savedVal) {
                    updateSinglePageDate(prefix, savedVal);
                }
            });

            // Sync and recalculate all derived values
            syncAllDisplays();
            updateTableTotals();
            updateStaffTotals();
            updatePage7Totals();
            updateTadaTotals();

            showStatus('✓ Saved Data Restored', 'success');
            return true;
        } catch (e) {
            console.error('Load failed:', e);
            return false;
        } finally {
            isLoading = false;
        }
    };

    const clearAllBillData = () => {
        if (!confirm('Are you sure you want to clear all data? This will clear all filled form fields.')) {
            return;
        }

        isClearing = true;
        clearTimeout(saveTimeout);

        try {
            // Remove persisted data from localStorage
            localStorage.removeItem('exam_bill_data');

            // Clean query params if loaded from shared link
            if (typeof window !== 'undefined' && window.location && window.location.search) {
                const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
            }

            // Clear all user inputs & textareas
            const container = document.getElementById('app-container') || document.body;
            const inputs = container.querySelectorAll('input, textarea');
            inputs.forEach(el => {
                // Keep fixed staff rates (Page 7)
                if (el.classList.contains('staff-input') && el.classList.contains('rate-input')) {
                    return;
                }
                // Don't touch login inputs
                if (el.id === 'login-username' || el.id === 'login-password') {
                    return;
                }
                if (el.type === 'checkbox' || el.type === 'radio') {
                    el.checked = false;
                } else {
                    el.value = '';
                }
            });

            // Reset all selects to first option
            const selects = container.querySelectorAll('select');
            selects.forEach(sel => {
                sel.selectedIndex = 0;
            });

            // Reset subject text box to empty
            const subjInputEl = document.getElementById('subject-input');
            if (subjInputEl) {
                subjInputEl.value = '';
            }
            updateSubjectDisplays('');

            // Reset exam title text boxes to default (Page 5 & 6)
            const defaultExamTitles = {
                'p5-exam-title-1': 'B.Sc./B.C.S. Part I',
                'p5-exam-title-2': 'B.Sc./B.C.S. Part II',
                'p5-exam-title-3': 'B.Sc./B.C.S. Part III',
                'p5-exam-title-ogt': 'OGT/Projects',
                'p6-exam-title-1': 'B.Sc./B.C.S. Part I',
                'p6-exam-title-2': 'B.Sc./B.C.S. Part II',
                'p6-exam-title-3': 'B.Sc./B.C.S. Part III',
                'p6-exam-title-ogt': 'OGT/Projects'
            };
            Object.keys(defaultExamTitles).forEach(titleId => {
                const tel = document.getElementById(titleId);
                if (tel) tel.value = defaultExamTitles[titleId];
            });

            document.querySelectorAll('.examiner-display, .examiner-name-display').forEach(d => d.textContent = '');
            document.querySelectorAll('.examiner2-display, .examiner2-name-display').forEach(d => d.textContent = '');
            document.querySelectorAll('.college-display').forEach(d => d.textContent = 'WILLINGDON COLLEGE SANGLI');
            document.querySelectorAll('.college2-display').forEach(d => d.textContent = 'WILLINGDON COLLEGE SANGLI');

            activeBillingDate = '2026-09-23';
            const mainDate = document.getElementById('date-input');
            if (mainDate) mainDate.value = '2026-09-23';
            updateAllDateDisplays('2026-09-23');
            ['p3', 'p4', 'p5', 'p6'].forEach(prefix => {
                updateSinglePageDate(prefix, '2026-09-23');
            });

            // Reset attendance table totals
            ['col-2-total', 'col-3-total', 'col-4-total', 'col-5-total'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.textContent = '0';
            });
            document.querySelectorAll('.col-5-input').forEach(el => {
                el.value = '';
                el.placeholder = '0';
                delete el.dataset.userEdited;
                delete el.dataset.autoCalc;
            });
            document.querySelectorAll('.page4-total-present').forEach(d => d.textContent = '0');

            // Reset remuneration rows (Page 5 & 6)
            document.querySelectorAll('.student-count').forEach(el => {
                if (el.tagName === 'INPUT') {
                    el.value = '';
                    delete el.dataset.userEdited;
                } else {
                    el.textContent = '';
                }
            });
            document.querySelectorAll('.rate-input:not(.staff-input)').forEach(el => {
                el.value = '';
                delete el.dataset.userEdited;
            });
            document.querySelectorAll('.examiners-input').forEach(el => {
                el.value = '';
                delete el.dataset.userEdited;
            });
            document.querySelectorAll('.per-student-input').forEach(el => {
                el.value = '';
                delete el.dataset.userEdited;
            });
            document.querySelectorAll('.remun-calc').forEach(el => el.textContent = '');
            document.querySelectorAll('.total-remun').forEach(el => el.textContent = '');
            document.querySelectorAll('.total-remun-display').forEach(el => el.textContent = '0');
            document.querySelectorAll('.remun-extra-input').forEach(el => el.value = '');
            document.querySelectorAll('.remun-vertical-total').forEach(el => el.textContent = '0');
            document.querySelectorAll('#page5 tr, #page6 tr').forEach(row => {
                if (row.id && (row.id.startsWith('remun-row') || row.id.startsWith('remun2-row'))) {
                    row.style.backgroundColor = 'transparent';
                }
            });

            // Reset staff amounts and totals (Page 7)
            document.querySelectorAll('.total-days-input, .amount-input, .staff-grand-total, .staff-total-words').forEach(el => el.value = '');

            // Reset bill summary totals (Page 8)
            ['exp-bill-total', 'ext-bill-total', 'int-bill-total', 'lab-bill-total', 'tada-bill-total', 'bill-grand-total'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.value = '0';
                    else el.textContent = '0';
                }
            });

            // Reset TA/DA totals
            ['tada-total-1', 'tada-total-2', 'tada-ta-sum', 'tada-auto-sum', 'tada-da-sum', 'tada-local-sum', 'tada-grand-total'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.value = '0';
                    else el.textContent = '0';
                }
            });

            // Reset final summary list
            ['sum-exp', 'sum-int', 'sum-ext', 'sum-lab', 'sum-ta', 'sum-da', 'sum-local', 'final-grand-total'].forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.value = '0';
                    else el.textContent = '0';
                }
            });

            // Run full sync & recalculation
            syncAllDisplays();
            updateTableTotals();
            updateStaffTotals();
            updatePage7Totals();
            updateTadaTotals();

            // Save the blank state to localStorage so it stays empty on reload
            assignPermanentFieldKeys();
            const data = { version: 2, savedAt: new Date().toISOString(), by_id: {}, by_key: {}, by_index: [] };
            const allInputs = container.querySelectorAll('input, textarea, select');
            allInputs.forEach((el, index) => {
                if (el.id === 'login-username' || el.id === 'login-password') return;
                const val = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
                if (el.id) data.by_id[el.id] = val;
                if (el.dataset.billKey) data.by_key[el.dataset.billKey] = val;
                data.by_index.push({ index: index, key: el.dataset.billKey || el.id || '', type: el.type, value: val });
            });
            localStorage.setItem('exam_bill_data', JSON.stringify(data));

            showStatus('All data cleared', 'success');
        } catch (err) {
            console.error('Clear failed:', err);
            showStatus('Clear failed', 'error');
        } finally {
            isClearing = false;
        }
    };

    const syncAllDisplays = () => {
        const getVal = (id) => document.getElementById(id)?.value || '';

        // Subject sync from text box to all pages
        const subjInput = document.getElementById('subject-input');
        const currentSubject = subjInput ? subjInput.value : '';
        updateSubjectDisplays(currentSubject);

        const extName = getVal('p1-ext-name');
        document.querySelectorAll('.examiner-display').forEach(d => d.textContent = extName || '');
        ['p7-ext-name', 'p8-ext-name', 'p8-tada-ext-name'].forEach(tid => {
            const tel = document.getElementById(tid);
            if (tel && tel !== document.activeElement && extName) tel.value = extName;
        });

        const intName = getVal('p1-int-name');
        document.querySelectorAll('.examiner2-display').forEach(d => d.textContent = intName || '');
        ['p7-int-name', 'p8-int-name'].forEach(tid => {
            const tel = document.getElementById(tid);
            if (tel && tel !== document.activeElement && intName) tel.value = intName;
        });

        const extCollege = getVal('p1-ext-college');
        document.querySelectorAll('.college-display').forEach(d => d.textContent = extCollege || 'WILLINGDON COLLEGE SANGLI');
        const extCollegeInput = document.getElementById('p8-ext-college');
        if (extCollegeInput && extCollegeInput !== document.activeElement && extCollege) extCollegeInput.value = extCollege;

        const intCollege = getVal('p1-int-college');
        document.querySelectorAll('.college2-display').forEach(d => d.textContent = intCollege || 'WILLINGDON COLLEGE SANGLI');

        // External Examiner Bank details sync
        const extBank = getVal('p8-ext-bank') || getVal('p8-tada-bank');
        if (extBank) {
            const eb = document.getElementById('p8-ext-bank');
            const tb = document.getElementById('p8-tada-bank');
            if (eb && !eb.value && eb !== document.activeElement) eb.value = extBank;
            if (tb && !tb.value && tb !== document.activeElement) tb.value = extBank;
        }
        const extAcc = getVal('p8-ext-acc') || getVal('p8-tada-acc');
        if (extAcc) {
            const ea = document.getElementById('p8-ext-acc');
            const ta = document.getElementById('p8-tada-acc');
            if (ea && !ea.value && ea !== document.activeElement) ea.value = extAcc;
            if (ta && !ta.value && ta !== document.activeElement) ta.value = extAcc;
        }
        const extIfsc = getVal('p8-ext-ifsc') || getVal('p8-tada-ifsc');
        if (extIfsc) {
            const ei = document.getElementById('p8-ext-ifsc');
            const ti = document.getElementById('p8-tada-ifsc');
            if (ei && !ei.value && ei !== document.activeElement) ei.value = extIfsc;
            if (ti && !ti.value && ti !== document.activeElement) ti.value = extIfsc;
        }

        // Maintain independent dates for Page 3, 4, 5, 6 without overwriting each other
        ['p3', 'p4', 'p5', 'p6'].forEach(prefix => {
            const inp = document.getElementById(`${prefix}-date-input`);
            const disp = document.getElementById(`${prefix}-date-display`);
            if (inp && disp && inp.value) {
                disp.textContent = formatDateForDisplay(inp.value);
            }
        });

        const dateVal = getActiveBillingDate();
        updateAllDateDisplays(dateVal || '2026-09-23');

        const courseVal = document.getElementById('course-dropdown')?.value || '';
        document.querySelectorAll('.course-display').forEach(disp => {
            if (disp === document.activeElement) return;
            if (disp.tagName === 'INPUT' || disp.tagName === 'TEXTAREA') disp.value = courseVal;
            else disp.textContent = courseVal;
        });

        const partVal = document.getElementById('part-dropdown')?.value || '';
        document.querySelectorAll('.part-display').forEach(disp => {
            if (disp === document.activeElement) return;
            if (disp.tagName === 'INPUT' || disp.tagName === 'TEXTAREA') disp.value = partVal;
            else disp.textContent = partVal;
        });

        const monthVal = document.getElementById('month-dropdown')?.value || '';
        document.querySelectorAll('.month-display').forEach(disp => {
            if (disp === document.activeElement) return;
            if (disp.tagName === 'INPUT' || disp.tagName === 'TEXTAREA') {
                if (monthVal) disp.value = monthVal;
            } else {
                disp.textContent = monthVal;
            }
        });

        const yearVal = document.getElementById('year-dropdown')?.value || '';
        document.querySelectorAll('.year-display').forEach(disp => {
            if (disp === document.activeElement) return;
            if (disp.tagName === 'INPUT' || disp.tagName === 'TEXTAREA') {
                if (yearVal) disp.value = yearVal;
            } else {
                disp.textContent = yearVal;
            }
        });
    };

    // Global input and change listeners
    document.addEventListener('input', (e) => {
        if (e.target.closest('#login-screen')) return;
        debouncedSave();
        syncAllDisplays();
    });

    document.addEventListener('change', (e) => {
        if (e.target.closest('#login-screen')) return;
        debouncedSave();
        syncAllDisplays();
    });

    // Keyboard shortcut: Ctrl+S or Cmd+S to save permanently
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
            e.preventDefault();
            saveAllBillDataManually();
        }
    });

    // Final save on close / navigate away
    window.addEventListener('beforeunload', () => {
        if (!isClearing && !isLoading) {
            saveAllData(false);
        }
    });

    // --- Sharing Logic ---
    const getShareableLink = () => {
        try {
            assignPermanentFieldKeys();
            const data = {
                version: 2,
                savedAt: new Date().toISOString(),
                by_id: {},
                by_key: {},
                by_index: []
            };
            const container = document.getElementById('app-container') || document.body;
            const inputs = container.querySelectorAll('input, textarea, select');
            inputs.forEach((el, index) => {
                if (el.id === 'login-username' || el.id === 'login-password') return;
                const val = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
                if (el.id) data.by_id[el.id] = val;
                if (el.dataset.billKey) data.by_key[el.dataset.billKey] = val;
                data.by_index.push({ index: index, key: el.dataset.billKey || el.id || '', type: el.type, value: val });
            });

            const jsonStr = JSON.stringify(data);
            const base64 = btoa(unescape(encodeURIComponent(jsonStr)));

            let baseLoc = "http://localhost:8000/";
            if (typeof window !== 'undefined' && window.location) {
                baseLoc = window.location.protocol + "//" + window.location.host + window.location.pathname;
            }
            const url = new URL(baseLoc);
            url.searchParams.set('bill_data', base64);
            return url.toString();
        } catch (e) {
            console.error('Failed to generate share link:', e);
            if (typeof window !== 'undefined' && window.location) {
                return window.location.origin + window.location.pathname;
            }
            return "http://localhost:8000/";
        }
    };

    const openShareModal = () => {
        const backdrop = document.getElementById('share-modal-backdrop');
        const urlInput = document.getElementById('share-url-input');
        if (backdrop && urlInput) {
            const shareableUrl = getShareableLink();
            urlInput.value = shareableUrl;

            // Configure sharing links
            const shareText = encodeURIComponent("Here is the filled Willingdon College Exam Remuneration Bill form data:");
            const shareUrl = encodeURIComponent(shareableUrl);

            const whatsapp = document.getElementById('share-whatsapp');
            if (whatsapp) whatsapp.href = `https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`;

            const telegram = document.getElementById('share-telegram');
            if (telegram) telegram.href = `https://t.me/share/url?url=${shareUrl}&text=${shareText}`;

            const email = document.getElementById('share-email');
            if (email) email.href = `mailto:?subject=Willingdon%20College%20Exam%20Bill%20Data&body=${shareText}%0A%0A${shareUrl}`;

            // Check native sharing support
            const nativeBtn = document.getElementById('share-native');
            if (nativeBtn) {
                if (navigator.share) {
                    nativeBtn.style.display = 'flex';
                } else {
                    nativeBtn.style.display = 'none';
                }
            }

            backdrop.style.display = 'flex';
        }
    };

    const closeShareModal = () => {
        const backdrop = document.getElementById('share-modal-backdrop');
        if (backdrop) backdrop.style.display = 'none';
    };

    const copyShareUrl = () => {
        const urlInput = document.getElementById('share-url-input');
        if (urlInput) {
            urlInput.select();
            urlInput.setSelectionRange(0, 99999); // For mobile devices
            navigator.clipboard.writeText(urlInput.value).then(() => {
                showToastNotification("Link copied to clipboard!");
            }).catch(err => {
                console.error("Failed to copy link:", err);
            });
        }
    };

    const shareNative = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Willingdon College Exam Billing Portal',
                text: 'Here is my filled exam remuneration bill details.',
                url: getShareableLink()
            }).catch(console.error);
        }
    };

    const showToastNotification = (msg) => {
        const toast = document.getElementById('toast-notification');
        const text = document.getElementById('toast-text');
        if (toast && text) {
            text.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2500);
        }
    };

    // --- Authentication & Access Control ---
    const checkAuth = () => {
        // Clear any old persisted authentication so the login screen always shows first
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem('authenticated');
            }
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.removeItem('authenticated');
            }
        } catch (e) { }

        const loginScreen = document.getElementById('login-screen');
        const appContainer = document.getElementById('app-container');

        // Always show login screen first
        if (loginScreen) {
            loginScreen.style.display = 'flex';
            loginScreen.style.opacity = '1';
            document.body.classList.remove('logged-in');
            if (window.enableCursorTrail) window.enableCursorTrail();
        }
        if (appContainer) {
            appContainer.style.display = 'none';
        }
        const mainNav = document.getElementById('main-nav');
        if (mainNav) {
            mainNav.classList.remove('nav-animate-in');
        }
        return false;
    };

    const checkCredentialsValid = () => {
        const userEl = document.getElementById('login-username');
        const passEl = document.getElementById('login-password');
        if (!userEl || !passEl) return false;
        return userEl.value.trim().toLowerCase() === 'admin' && passEl.value === 'willingdon123';
    };

    // -------------------------------------------------------------
    // Interactive Willingdon College Logo & Emblem Animation Engine
    // -------------------------------------------------------------
    const setEmblemState = (state) => {
        const showcase = document.getElementById('login-emblem-showcase');
        if (!showcase) return;
        showcase.classList.remove('state-username', 'state-password', 'state-error', 'state-success');
        if (state && state !== 'idle') {
            showcase.classList.add(`state-${state}`);
        }
        if (state === 'error') {
            setTimeout(() => {
                showcase.classList.remove('state-error');
            }, 1800);
        }
    };

    const updateLoginButtonState = () => {
        const userEl = document.getElementById('login-username');
        const passEl = document.getElementById('login-password');
        const errorEl = document.getElementById('login-error-msg');
        if (!userEl || !passEl) return;

        if (errorEl && errorEl.style.display !== 'none') {
            errorEl.style.display = 'none';
        }

        if (document.activeElement === passEl) {
            setEmblemState('password');
        } else if (document.activeElement === userEl) {
            setEmblemState('username');
        } else {
            setEmblemState('idle');
        }
    };

    const attemptLogin = () => {
        const userEl = document.getElementById('login-username');
        const passEl = document.getElementById('login-password');
        const errorEl = document.getElementById('login-error-msg');
        const cardEl = document.getElementById('login-card-element');
        const btnEl = document.getElementById('login-btn');

        if (!userEl || !passEl) return;

        const username = userEl.value.trim();
        const password = passEl.value;

        // Accept admin / willingdon123 (case-insensitive for username)
        if (checkCredentialsValid()) {
            if (errorEl) errorEl.style.display = 'none';
            setEmblemState('success');
            if (btnEl) {
                btnEl.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 6px;"><polyline points="20 6 9 17 4 12"></polyline></svg> Access Granted';
                btnEl.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            }

            document.body.classList.add('logged-in');
            if (window.stopLoginAnimation) window.stopLoginAnimation();

            // Smooth fade-out transition
            const loginScreen = document.getElementById('login-screen');
            const appContainer = document.getElementById('app-container');
            if (loginScreen) {
                loginScreen.style.opacity = '0';
                setTimeout(() => {
                    loginScreen.style.display = 'none';
                    if (window.stopLoginAnimation) window.stopLoginAnimation();
                    if (appContainer) {
                        appContainer.style.display = 'block';
                        const mainNav = document.getElementById('main-nav');
                        if (mainNav) {
                            mainNav.classList.remove('nav-animate-in');
                            void mainNav.offsetWidth;
                            requestAnimationFrame(() => {
                                requestAnimationFrame(() => {
                                    mainNav.classList.add('nav-animate-in');
                                });
                            });
                        }
                    }
                    userEl.value = '';
                    passEl.value = '';
                    updateLoginButtonState();

                    // Load saved bill data immediately upon login!
                    loadAllData();
                    updateStaffDatalist();
                    setupStaffAutofillListeners();
                    syncAllDisplays();
                    updateTableTotals();
                    updateStaffTotals();
                    updatePage7Totals();
                    updateTadaTotals();
                }, 400);
            } else {
                if (window.stopLoginAnimation) window.stopLoginAnimation();
                if (appContainer) {
                    appContainer.style.display = 'block';
                    const mainNav = document.getElementById('main-nav');
                    if (mainNav) {
                        mainNav.classList.remove('nav-animate-in');
                        void mainNav.offsetWidth;
                        requestAnimationFrame(() => {
                            requestAnimationFrame(() => {
                                mainNav.classList.add('nav-animate-in');
                            });
                        });
                    }
                }
                loadAllData();
                updateStaffDatalist();
                setupStaffAutofillListeners();
                syncAllDisplays();
                updateTableTotals();
                updateStaffTotals();
                updatePage7Totals();
                updateTadaTotals();
            }
        } else {
            if (errorEl) errorEl.style.display = 'flex';
            setEmblemState('error');
            if (cardEl) {
                cardEl.classList.remove('shake');
                void cardEl.offsetWidth; // Trigger layout reflow to restart animation
                cardEl.classList.add('shake');
            }
        }
    };

    const toggleLoginPassword = () => {
        const passEl = document.getElementById('login-password');
        const iconEl = document.getElementById('eye-icon');
        if (passEl) {
            if (passEl.type === 'password') {
                passEl.type = 'text';
                if (iconEl) {
                    iconEl.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
                }
            } else {
                passEl.type = 'password';
                if (iconEl) {
                    iconEl.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
                }
            }
        }
    };

    const logout = () => {
        if (confirm('Are you sure you want to logout?')) {
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('authenticated');
                }
                if (typeof sessionStorage !== 'undefined') {
                    sessionStorage.removeItem('authenticated');
                }
            } catch (e) { }
            location.reload();
        }
    };

    const printPage = (pageId, orientation = 'landscape') => {
        const page = document.getElementById(pageId);
        if (!page) {
            window.print();
            return;
        }

        const prevStyle = document.getElementById('dynamic-single-print-style');
        if (prevStyle) prevStyle.remove();

        const printStyle = document.createElement('style');
        printStyle.id = 'dynamic-single-print-style';
        printStyle.innerHTML = `
            @media print {
                @page { 
                    size: A4 ${orientation}; 
                    margin: 10mm; 
                }
                body { 
                    background: white !important; 
                    padding: 0 !important; 
                    margin: 0 !important; 
                }
                #login-screen, 
                #persistence-status, 
                .no-print, 
                .print-btn, 
                nav, 
                .share-backdrop { 
                    display: none !important; 
                }
                #app-container > .page:not(#${pageId}) { 
                    display: none !important; 
                }
                #app-container > #${pageId} { 
                    display: block !important; 
                    width: 297mm !important; 
                    max-width: 297mm !important; 
                    min-height: 210mm !important; 
                    margin: 0 !important; 
                    box-shadow: none !important; 
                    padding: 8mm 12mm !important; 
                    page-break-after: avoid !important;
                    break-after: avoid !important;
                }
            }
        `;
        document.head.appendChild(printStyle);

        window.print();

        setTimeout(() => {
            if (printStyle && printStyle.parentNode) {
                printStyle.remove();
            }
        }, 1500);
    };

    // -------------------------------------------------------------
    // Comprehensive Bill Completeness Verification
    // -------------------------------------------------------------
    const checkFormFilledStatus = () => {
        const requiredChecks = [
            { id: 'subject-input', label: 'Subject / Paper Name', pageId: 'page1' },
            { id: 'p1-ext-name', label: 'External Examiner Name', pageId: 'page1' },
            { id: 'p1-int-name', label: 'Internal Examiner Name', pageId: 'page1' },
            { id: 'p1-ext-college', label: 'External College / Institute', pageId: 'page1' },
            { id: 'p1-int-college', label: 'Internal College / Institute', pageId: 'page1' },
            { id: 'course-dropdown', label: 'Course / Class (e.g. B.SC.IT)', pageId: 'page1' },
            { id: 'part-dropdown', label: 'Part / Semester (e.g. Part - I)', pageId: 'page1' },
            { id: 'month-dropdown', label: 'Examination Month', pageId: 'page1' },
            { id: 'year-dropdown', label: 'Examination Year', pageId: 'page1' }
        ];

        const missing = [];
        requiredChecks.forEach(item => {
            const el = document.getElementById(item.id);
            const val = el ? (el.value ? el.value.trim() : '') : '';
            if (!val || val === '__________________________________') {
                missing.push(item);
            }
        });

        return {
            isFull: missing.length === 0,
            missingFields: missing,
            totalFields: requiredChecks.length,
            filledCount: requiredChecks.length - missing.length
        };
    };

    // Store current missing fields for modal focus action
    let currentMissingFields = [];

    const openDownloadConfirmModal = (status) => {
        currentMissingFields = status.missingFields;
        const modal = document.getElementById('download-confirm-modal-backdrop');
        const listContainer = document.getElementById('missing-fields-list');
        if (!modal || !listContainer) return;

        listContainer.innerHTML = '';
        currentMissingFields.forEach(item => {
            const row = document.createElement('div');
            row.className = 'missing-field-item';
            row.innerHTML = `<span class="missing-field-bullet"></span><span>${item.label}</span>`;
            listContainer.appendChild(row);
        });

        modal.style.display = 'flex';
    };

    const closeDownloadConfirmModal = () => {
        const modal = document.getElementById('download-confirm-modal-backdrop');
        if (modal) modal.style.display = 'none';
    };

    const focusFirstMissingField = () => {
        closeDownloadConfirmModal();
        if (currentMissingFields.length > 0) {
            const firstItem = currentMissingFields[0];
            const targetEl = document.getElementById(firstItem.id);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(() => {
                    targetEl.focus();
                    targetEl.classList.remove('field-highlight');
                    void targetEl.offsetWidth; // trigger reflow
                    targetEl.classList.add('field-highlight');
                    setTimeout(() => targetEl.classList.remove('field-highlight'), 3500);
                }, 400);
            }
        }
    };

    // -------------------------------------------------------------
    // Filename Customization Modal Handling
    // -------------------------------------------------------------
    const getDefaultPdfFileName = () => {
        const examinerVal = (document.getElementById('p1-ext-name')?.value || document.getElementById('p1-int-name')?.value || '').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
        const subjectVal = (document.getElementById('subject-input')?.value || 'BSc_IT').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
        const dateVal = (getActiveBillingDate() || new Date().toISOString().slice(0, 10)).trim().replace(/[^a-zA-Z0-9_-]/g, '_');
        if (examinerVal) {
            return `Willingdon_College_${examinerVal}_${subjectVal}_Exam_Bill_${dateVal}`;
        }
        return `Willingdon_College_${subjectVal}_Exam_Bill_${dateVal}`;
    };

    const openDownloadFilenameModal = () => {
        closeDownloadConfirmModal();
        const modal = document.getElementById('download-filename-modal-backdrop');
        const input = document.getElementById('pdf-custom-filename-input');
        if (input) {
            input.value = getDefaultPdfFileName();
        }
        if (modal) {
            modal.style.display = 'flex';
            setTimeout(() => {
                if (input) {
                    input.focus();
                    input.select();
                }
            }, 80);
        }
    };

    const closeDownloadFilenameModal = () => {
        const modal = document.getElementById('download-filename-modal-backdrop');
        if (modal) modal.style.display = 'none';
    };

    const resetDefaultPdfFilename = () => {
        const input = document.getElementById('pdf-custom-filename-input');
        if (input) {
            input.value = getDefaultPdfFileName();
            input.focus();
            input.select();
        }
    };

    const confirmAndStartPdfDownload = () => {
        const input = document.getElementById('pdf-custom-filename-input');
        let chosenName = (input?.value || '').trim();
        if (!chosenName) {
            chosenName = getDefaultPdfFileName();
        }
        // Sanitize invalid filename characters
        chosenName = chosenName.replace(/[\\/:*?"<>|]/g, '_').trim();
        if (chosenName.toLowerCase().endsWith('.pdf')) {
            chosenName = chosenName.slice(0, -4).trim();
        }
        if (!chosenName) {
            chosenName = getDefaultPdfFileName();
        }
        const finalFileName = `${chosenName}.pdf`;
        closeDownloadFilenameModal();
        startPdfDownload(finalFileName);
    };

    // -------------------------------------------------------------
    // Main Download PDF Trigger
    // -------------------------------------------------------------
    const handleDownloadPdf = () => {
        // Open file name prompt so user can enter custom filename or press Enter immediately
        openDownloadFilenameModal();
    };

    // -------------------------------------------------------------
    // Multi-Page A4 PDF Generation & Direct Download
    // -------------------------------------------------------------
    let isGeneratingPdf = false;

    const startPdfDownload = async (customFileNameParam = null) => {
        if (isGeneratingPdf) return;
        closeDownloadConfirmModal();
        closeDownloadFilenameModal();

        // Check if html2canvas and jsPDF are loaded
        const hasJsPdf = (typeof window.jspdf !== 'undefined' && window.jspdf.jsPDF) || (typeof window.jsPDF !== 'undefined');
        if (typeof html2canvas === 'undefined' || !hasJsPdf) {
            alert('PDF generation engine is still loading. Please wait a moment and try again.');
            return;
        }

        isGeneratingPdf = true;

        const progressModal = document.getElementById('download-progress-modal-backdrop');
        const progressBar = document.getElementById('download-progress-bar-fill');
        const progressStepText = document.getElementById('pdf-progress-step-text');
        const progressPercentText = document.getElementById('pdf-progress-percent-text');

        const updateProgress = (percent, text) => {
            if (progressBar) progressBar.style.width = percent + '%';
            if (progressPercentText) progressPercentText.textContent = percent + '%';
            if (progressStepText) progressStepText.textContent = text;
        };

        if (progressModal) progressModal.style.display = 'flex';
        updateProgress(5, 'Preparing bill pages and syncing form fields...');

        // Synchronize all live displays, totals, and dates before PDF capture
        if (typeof syncAllDisplays === 'function') syncAllDisplays();
        if (typeof updateTableTotals === 'function') updateTableTotals();
        if (typeof updateStaffTotals === 'function') updateStaffTotals();
        if (typeof updatePage7Totals === 'function') updatePage7Totals();
        if (typeof updateTadaTotals === 'function') updateTadaTotals();
        const mainDateInput = document.getElementById('date-input');
        if (mainDateInput && mainDateInput.value && typeof updateAllDateDisplays === 'function') {
            updateAllDateDisplays(mainDateInput.value);
        }

        // Synchronize all input values to DOM value attributes for canvas fidelity
        document.querySelectorAll('input, select, textarea').forEach(el => {
            if (el.tagName === 'SELECT') {
                for (let i = 0; i < el.options.length; i++) {
                    if (i === el.selectedIndex) {
                        el.options[i].setAttribute('selected', 'selected');
                        el.options[i].selected = true;
                    } else {
                        el.options[i].removeAttribute('selected');
                        el.options[i].selected = false;
                    }
                }
            } else if (el.tagName === 'TEXTAREA') {
                el.textContent = el.value;
                el.setAttribute('value', el.value);
                el.setAttribute('data-live-val', el.value);
            } else if (el.type === 'checkbox' || el.type === 'radio') {
                if (el.checked) el.setAttribute('checked', 'checked');
                else el.removeAttribute('checked');
            } else {
                el.setAttribute('value', el.value);
                el.setAttribute('data-live-val', el.value);
            }
        });

        // Add clean export mode to body
        document.body.classList.add('pdf-export-mode');

        // Only export up to Page 7 (7-page official bill document)
        const pageConfigs = [
            { id: 'page1', name: 'Attendance Sheet', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page2', name: 'Laboratory Certificate', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page3', name: 'Laboratory Arrangement', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page4', name: 'Verification Certificate', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page5', name: 'Remuneration Bill (External)', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page6', name: 'Remuneration Bill (Internal)', orientation: 'portrait', widthMm: 210, heightMm: 297 },
            { id: 'page7', name: 'Assistants & Staff Bill (Landscape)', orientation: 'landscape', widthMm: 297, heightMm: 210 }
        ];

        try {
            const jsPDFConstructor = window.jspdf?.jsPDF || window.jsPDF;
            const pdf = new jsPDFConstructor({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
                compress: true
            });

            const totalPages = pageConfigs.length;

            for (let i = 0; i < totalPages; i++) {
                const config = pageConfigs[i];
                const pageNum = i + 1;
                const pageEl = document.getElementById(config.id);

                if (!pageEl) {
                    console.warn(`Page element #${config.id} not found.`);
                    continue;
                }

                const currentPercent = Math.round(10 + (i / totalPages) * 75);
                updateProgress(currentPercent, `Rendering Page ${pageNum} of ${totalPages}: ${config.name}...`);
                await new Promise(r => setTimeout(r, 0));

                // Assign unique tracking ID to each form element in pageEl before html2canvas clones it
                let trackCounter = 0;
                pageEl.querySelectorAll('input, select, textarea').forEach(el => {
                    el.setAttribute('data-pdf-track-id', `track-${trackCounter++}`);
                    const liveVal = el.value || '';
                    el.setAttribute('value', liveVal);
                    el.setAttribute('data-live-val', liveVal);
                    if (el.tagName === 'TEXTAREA') {
                        el.textContent = liveVal;
                    }
                });

                try {
                    const canvas = await html2canvas(pageEl, {
                        scale: 2, // Fast, crisp high-definition rendering (200 DPI) for perfect readability
                        useCORS: true,
                        logging: false,
                        backgroundColor: '#ffffff',
                        imageTimeout: 0,
                        scrollX: 0,
                        scrollY: 0,
                        windowWidth: pageEl.scrollWidth,
                        windowHeight: pageEl.scrollHeight,
                        onclone: (clonedDoc) => {
                            const clonedPage = clonedDoc.getElementById(config.id);
                            if (!clonedPage) return;

                            // Ensure high-fidelity font smoothing, high contrast, and crisp text rendering
                            clonedDoc.body.style.webkitFontSmoothing = 'antialiased';
                            clonedDoc.body.style.mozOsxFontSmoothing = 'grayscale';
                            clonedDoc.body.style.textRendering = 'geometricPrecision';
                            clonedDoc.body.style.color = '#000000';

                            clonedPage.style.webkitFontSmoothing = 'antialiased';
                            clonedPage.style.mozOsxFontSmoothing = 'grayscale';
                            clonedPage.style.textRendering = 'geometricPrecision';
                            clonedPage.style.color = '#000000';

                            // Helper to reliably find matching original element from live pageEl
                            const getOriginalElement = (clonedEl) => {
                                if (!clonedEl) return null;
                                const trackId = clonedEl.getAttribute('data-pdf-track-id');
                                if (trackId) {
                                    const found = pageEl.querySelector(`[data-pdf-track-id="${trackId}"]`);
                                    if (found) return found;
                                }
                                if (clonedEl.id) {
                                    const found = pageEl.querySelector(`#${clonedEl.id}`) || document.getElementById(clonedEl.id);
                                    if (found) return found;
                                }
                                return null;
                            };

                            // 1. Ensure date display on Page 1 is visible with proper formatted text
                            const mainDateVal = formatDateForDisplay(getActiveBillingDate());
                            clonedPage.querySelectorAll('.print-date-display').forEach(el => {
                                el.style.display = 'inline';
                                el.style.color = '#000000';
                                el.style.fontWeight = 'bold';
                                if (mainDateVal) el.textContent = mainDateVal;
                            });

                            // 2. Remove all non-printing / picker / widget elements from clonedPage
                            const removeSelectors = [
                                '.no-print',
                                '.no-print-date',
                                '.date-picker-trigger',
                                '.page-date-input',
                                '.page-date-sync-input',
                                '.batch-date-picker',
                                '.staff-exam-date-picker',
                                '.remove-batch-row-btn',
                                '#batch-add-btn-container'
                            ];
                            clonedPage.querySelectorAll(removeSelectors.join(',')).forEach(el => el.remove());

                            // 3. Remove all placeholder attributes so no placeholder text ever renders in PDF
                            clonedPage.querySelectorAll('[placeholder]').forEach(el => el.removeAttribute('placeholder'));

                            // 4. Transform <select> elements into bold text spans matching web display
                            const clonedSelects = clonedPage.querySelectorAll('select');
                            clonedSelects.forEach((sel) => {
                                const orig = getOriginalElement(sel);
                                let text = '';
                                if (orig && orig.selectedIndex >= 0 && orig.options[orig.selectedIndex]) {
                                    text = orig.options[orig.selectedIndex].text;
                                } else if (sel.selectedIndex >= 0 && sel.options[sel.selectedIndex]) {
                                    text = sel.options[sel.selectedIndex].text;
                                } else {
                                    text = sel.value || '';
                                }

                                const span = clonedDoc.createElement('span');
                                span.className = sel.className;
                                span.style.cssText = sel.style.cssText;
                                span.style.border = 'none';
                                span.style.background = 'transparent';
                                span.style.boxShadow = 'none';
                                span.style.fontFamily = 'inherit';
                                span.style.fontWeight = 'bold';
                                span.style.color = '#000000';
                                span.style.webkitFontSmoothing = 'antialiased';
                                span.style.textRendering = 'geometricPrecision';

                                if (sel.classList.contains('batch-dropdown')) {
                                    span.style.display = 'block';
                                    span.style.textAlign = 'center';
                                    span.style.width = '100%';
                                } else {
                                    span.style.display = 'inline-block';
                                    span.style.textAlign = 'left';
                                    span.style.width = 'auto';
                                    span.style.margin = '0 4px';
                                    span.style.padding = '0';
                                    span.style.verticalAlign = 'baseline';
                                }
                                span.textContent = text;
                                if (sel.parentNode) {
                                    sel.parentNode.replaceChild(span, sel);
                                }
                            });

                            // 5. Transform .remun-title-input into full-width wrapping divs (prevents left/right clipping)
                            const clonedRemunTitles = clonedPage.querySelectorAll('.remun-title-input');
                            clonedRemunTitles.forEach((inp) => {
                                const orig = getOriginalElement(inp);
                                const val = (orig ? orig.value : inp.value) || inp.getAttribute('value') || '';
                                const div = clonedDoc.createElement('div');
                                div.className = 'remun-title-display';
                                div.style.display = 'block';
                                div.style.width = '100%';
                                div.style.textAlign = 'center';
                                div.style.fontSize = '10pt';
                                div.style.lineHeight = '1.25';
                                div.style.fontWeight = 'bold';
                                div.style.fontFamily = 'inherit';
                                div.style.wordBreak = 'normal';
                                div.style.whiteSpace = 'nowrap';
                                div.style.padding = '2px 0';
                                div.style.boxSizing = 'border-box';
                                div.style.color = '#000000';
                                div.style.webkitFontSmoothing = 'antialiased';
                                div.style.textRendering = 'geometricPrecision';
                                div.textContent = val;
                                if (inp.parentNode) {
                                    inp.parentNode.replaceChild(div, inp);
                                }
                            });

                            // 6. Transform <textarea> into wrapping divs
                            const clonedTextareas = clonedPage.querySelectorAll('textarea');
                            clonedTextareas.forEach((ta) => {
                                const orig = getOriginalElement(ta);
                                let val = '';
                                if (orig && orig.value !== undefined && orig.value !== null && String(orig.value).trim() !== '') {
                                    val = String(orig.value);
                                } else if (orig && orig.getAttribute('data-live-val')) {
                                    val = orig.getAttribute('data-live-val');
                                } else if (orig && orig.getAttribute('value')) {
                                    val = orig.getAttribute('value');
                                } else if (ta.value !== undefined && ta.value !== null && String(ta.value).trim() !== '') {
                                    val = String(ta.value);
                                } else if (ta.textContent) {
                                    val = ta.textContent;
                                }
                                val = (val || '').trim();

                                const div = clonedDoc.createElement('div');
                                div.className = ta.className;
                                div.style.cssText = ta.style.cssText;
                                div.style.border = 'none';
                                div.style.background = 'transparent';
                                div.style.boxShadow = 'none';
                                div.style.whiteSpace = 'pre-wrap';
                                div.style.wordBreak = 'break-word';
                                div.style.fontFamily = 'inherit';
                                div.style.minHeight = '1.2em';
                                div.style.color = '#000000';
                                div.style.webkitFontSmoothing = 'antialiased';
                                div.style.textRendering = 'geometricPrecision';

                                if (ta.classList.contains('staff-exam-date')) {
                                    div.style.width = '100%';
                                    div.style.textAlign = 'center';
                                    div.style.fontSize = '9pt';
                                    div.style.lineHeight = '1.2';
                                    div.style.fontWeight = 'bold';
                                } else if (ta.classList.contains('staff-input')) {
                                    div.style.fontSize = '9.5pt';
                                    div.style.fontWeight = 'bold';
                                    div.style.textAlign = 'left';
                                }

                                if (!val) {
                                    div.innerHTML = '&nbsp;';
                                } else {
                                    div.textContent = val;
                                }

                                if (ta.parentNode) {
                                    ta.parentNode.replaceChild(div, ta);
                                }
                            });

                            // 7. Transform remaining <input> elements into clean spans
                            const clonedInputs = clonedPage.querySelectorAll('input');
                            clonedInputs.forEach((inp) => {
                                const orig = getOriginalElement(inp);
                                if (inp.type === 'checkbox' || inp.type === 'radio') {
                                    if (orig) inp.checked = orig.checked;
                                    return;
                                }

                                let val = '';
                                if (orig && orig.value !== undefined && orig.value !== null && String(orig.value).trim() !== '') {
                                    val = String(orig.value);
                                } else if (orig && orig.getAttribute('data-live-val')) {
                                    val = orig.getAttribute('data-live-val');
                                } else if (orig && orig.getAttribute('value')) {
                                    val = orig.getAttribute('value');
                                } else if (inp.value !== undefined && inp.value !== null && String(inp.value).trim() !== '') {
                                    val = String(inp.value);
                                } else if (inp.getAttribute('data-live-val')) {
                                    val = inp.getAttribute('data-live-val');
                                } else if (inp.getAttribute('value')) {
                                    val = inp.getAttribute('value');
                                }
                                val = (val || '').trim();

                                // Format type="date" inputs into DD/MM/YYYY
                                if ((inp.type === 'date' || (orig && orig.type === 'date')) && val) {
                                    const parts = val.split('-');
                                    if (parts.length === 3 && parts[0].length === 4) {
                                        val = `${parts[2]}/${parts[1]}/${parts[0]}`;
                                    }
                                }

                                const span = clonedDoc.createElement('span');
                                span.className = inp.className;
                                span.style.cssText = inp.style.cssText;
                                span.style.border = 'none';
                                span.style.background = 'transparent';
                                span.style.boxShadow = 'none';
                                span.style.outline = 'none';
                                span.style.fontFamily = 'inherit';
                                span.style.wordBreak = 'break-word';
                                span.style.color = '#000000';
                                span.style.webkitFontSmoothing = 'antialiased';
                                span.style.textRendering = 'geometricPrecision';

                                if (inp.classList.contains('batch-date-input')) {
                                    span.style.display = 'block';
                                    span.style.width = '100%';
                                    span.style.textAlign = 'center';
                                    span.style.fontSize = '11px';
                                    span.style.whiteSpace = 'nowrap';
                                    span.style.wordBreak = 'normal';
                                } else if (inp.classList.contains('staff-prep-date') || inp.classList.contains('staff-clean-date')) {
                                    span.style.display = 'block';
                                    span.style.width = '100%';
                                    span.style.textAlign = 'center';
                                    span.style.fontWeight = 'bold';
                                    span.style.fontSize = '9pt';
                                    span.style.lineHeight = '1.2';
                                    span.style.whiteSpace = 'nowrap';
                                    span.style.wordBreak = 'normal';
                                } else if (inp.classList.contains('table-input') || inp.classList.contains('remun-input') || inp.classList.contains('day-input') || inp.classList.contains('rate-input') || inp.classList.contains('amount-input') || inp.classList.contains('total-days-input') || inp.classList.contains('staff-grand-total')) {
                                    span.style.display = 'block';
                                    span.style.width = '100%';
                                    span.style.textAlign = 'center';
                                    span.style.fontWeight = 'bold';
                                    span.style.fontSize = '9.5pt';
                                    span.style.lineHeight = '1.2';
                                    span.style.whiteSpace = 'nowrap';
                                    span.style.wordBreak = 'normal';
                                } else if (inp.classList.contains('p4-center-input')) {
                                    span.style.display = 'inline-block';
                                    span.style.width = 'auto';
                                    span.style.textAlign = 'left';
                                    span.style.fontWeight = 'bold';
                                    span.style.fontSize = '9.5pt';
                                    span.style.lineHeight = '1.2';
                                } else if (inp.classList.contains('staff-total-words')) {
                                    span.style.display = 'inline-block';
                                    span.style.width = '100%';
                                    span.style.textAlign = 'left';
                                    span.style.fontWeight = 'bold';
                                    span.style.fontSize = '9.5pt';
                                } else if (inp.classList.contains('examiner-input') || inp.classList.contains('examiner2-input')) {
                                    span.style.display = 'inline-block';
                                    span.style.minWidth = '200px';
                                    span.style.width = 'auto';
                                    span.style.marginRight = '10px';
                                    span.style.fontWeight = 'bold';
                                } else if (inp.classList.contains('college-input') || inp.classList.contains('college2-input')) {
                                    span.style.display = 'inline-block';
                                    span.style.minWidth = '220px';
                                    span.style.width = 'auto';
                                    span.style.fontWeight = 'bold';
                                } else {
                                    span.style.display = 'inline-block';
                                }

                                if (!val) {
                                    span.innerHTML = '&nbsp;';
                                } else {
                                    span.textContent = val;
                                }

                                if (inp.parentNode) {
                                    inp.parentNode.replaceChild(span, inp);
                                }
                            });

                            // 8. Ensure Page 1 attendance table and all document tables render solid, crisp black borders
                            const p1Table = clonedPage.querySelector('#p1-attendance-table');
                            if (p1Table) {
                                p1Table.style.borderCollapse = 'collapse';
                                p1Table.style.border = '1px solid #000000';
                                p1Table.querySelectorAll('td, th').forEach(cell => {
                                    cell.style.border = '1px solid #000000';
                                    cell.style.borderColor = '#000000';
                                });
                            }
                        },
                        ignoreElements: (el) => {
                            return el.classList && (
                                el.classList.contains('no-print') ||
                                el.classList.contains('no-print-date') ||
                                el.classList.contains('date-picker-trigger') ||
                                el.classList.contains('page-date-input') ||
                                el.classList.contains('page-date-sync-input') ||
                                el.classList.contains('batch-date-picker') ||
                                el.classList.contains('staff-exam-date-picker') ||
                                el.classList.contains('remove-batch-row-btn') ||
                                el.id === 'batch-add-btn-container' ||
                                el.id === 'login-screen' ||
                                el.id === 'main-nav' ||
                                el.id === 'download-confirm-modal-backdrop' ||
                                el.id === 'download-filename-modal-backdrop' ||
                                el.id === 'download-progress-modal-backdrop' ||
                                el.id === 'share-modal-backdrop'
                            );
                        }
                    });

                    // High-quality JPEG data URL: fast encoding and compact size with clear text
                    const imgData = canvas.toDataURL('image/jpeg', 0.95);

                    // Calculate proportional dimensions to preserve true aspect ratio
                    const canvasRatio = canvas.height / canvas.width;
                    const pageRatio = config.heightMm / config.widthMm;
                    let renderWidth = config.widthMm;
                    let renderHeight = config.heightMm;
                    let posX = 0;
                    let posY = 0;

                    if (canvasRatio > pageRatio) {
                        // Element is slightly taller than A4: scale down to fit height without clipping
                        renderHeight = config.heightMm;
                        renderWidth = renderHeight / canvasRatio;
                        posX = (config.widthMm - renderWidth) / 2;
                        posY = 0;
                    } else {
                        // Fit width cleanly from top
                        renderWidth = config.widthMm;
                        renderHeight = renderWidth * canvasRatio;
                        posX = 0;
                        posY = 0;
                    }

                    if (i === 0) {
                        // First page: portrait A4
                        pdf.addImage(imgData, 'JPEG', posX, posY, renderWidth, renderHeight, undefined, 'FAST');
                    } else {
                        // Subsequent pages with correct orientation (Page 7: Landscape [297, 210])
                        if (config.orientation === 'landscape') {
                            pdf.addPage([297, 210], 'landscape');
                        } else {
                            pdf.addPage([210, 297], 'portrait');
                        }
                        pdf.addImage(imgData, 'JPEG', posX, posY, renderWidth, renderHeight, undefined, 'FAST');
                    }
                } finally {
                    pageEl.querySelectorAll('[data-pdf-track-id]').forEach(el => {
                        el.removeAttribute('data-pdf-track-id');
                    });
                }
            }

            updateProgress(95, 'Finalizing document...');

            // Determine filename: use custom provided name or compute intelligent default
            let fileName = typeof customFileNameParam === 'string' && customFileNameParam.trim()
                ? customFileNameParam.trim()
                : `${getDefaultPdfFileName()}.pdf`;
            if (!fileName.toLowerCase().endsWith('.pdf')) {
                fileName += '.pdf';
            }

            // Save PDF directly to user's machine automatically
            pdf.save(fileName);

            updateProgress(100, 'Downloaded!');

            // Show Toast
            showToastNotification(`✓ PDF downloaded successfully: "${fileName}"!`);
        } catch (err) {
            console.error('Error generating PDF:', err);
            alert('An error occurred while creating the PDF: ' + err.message);
        } finally {
            document.querySelectorAll('[data-pdf-track-id]').forEach(el => el.removeAttribute('data-pdf-track-id'));
            document.body.classList.remove('pdf-export-mode');
            if (progressModal) {
                setTimeout(() => {
                    progressModal.style.display = 'none';
                }, 300);
            }
            isGeneratingPdf = false;
        }
    };

    // -------------------------------------------------------------
    // Page 8 (Final Bill & TA/DA) Excel Soft Copy Generation (.xlsx)
    // -------------------------------------------------------------
    const downloadPage8Excel = () => {
        if (typeof XLSX === 'undefined') {
            alert('Excel export engine (SheetJS) is not ready. Please refresh the page and try again.');
            return;
        }

        try {
            // Helper to get string value from input or text element
            const getStr = (id, fallback = '') => {
                const el = typeof id === 'string' ? document.getElementById(id) : id;
                if (!el) return fallback;
                const v = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') ? el.value : el.textContent;
                return (v !== null && v !== undefined && v !== '') ? v.trim() : fallback;
            };

            // Helper to get numeric value
            const getNum = (id, fallback = 0) => {
                const s = getStr(id);
                const n = parseFloat(s);
                return isNaN(n) ? fallback : n;
            };

            // College & Exam Details
            const collegeName = "D.E.Society's, Willingdon College, Sangli";
            const examTitle = "Autonomous College Practical Examination";
            const month = getStr('p8-month-input') || getStr('month-dropdown') || document.querySelector('.month-display')?.textContent?.trim() || 'March';
            const year = getStr('p8-year-input') || getStr('year-input') || document.querySelector('.year-display')?.textContent?.trim() || '2025';
            const classesTitle = "(B.A., B.Sc.., BCS, B.Sc. IT Part I, M.A., M.Sc. Part I)";
            const billTitle = "Practical Examiners Rem. Bill (Viva) (A.3.P.25)";
            const subject = getStr('subject-input') || document.querySelector('.subject-display')?.textContent?.trim() || getStr('subject-dropdown') || 'Autonomous Practical Exam';

            // Remuneration Bill Data
            const expName = getStr('p7-exp-name');
            const expClass = getStr('p8-exp-class');
            const expDesig = getStr('p7-exp-desig', 'Expert');
            const expAmt = getNum('p7-exp-amt');
            const expBank = getStr('p8-exp-bank');
            const expAcc = getStr('p8-exp-acc');
            const expIfsc = getStr('p8-exp-ifsc');
            const expTotal = getNum('exp-bill-total') || expAmt;

            const extName = getStr('p7-ext-name');
            const extClass = getStr('p8-ext-class');
            const extDesig = getStr('p7-ext-desig', 'External Examiner');
            const extAmt = getNum('p7-ext-amt');
            const extBank = getStr('p8-ext-bank');
            const extAcc = getStr('p8-ext-acc');
            const extIfsc = getStr('p8-ext-ifsc');
            const extTotal = getNum('ext-bill-total') || extAmt;

            const intName = getStr('p7-int-name');
            const intClass = getStr('p8-int-class');
            const intDesig = getStr('p7-int-desig', 'Internal Examiner');
            const intAmt = getNum('p7-int-amt');
            const intBank = getStr('p8-int-bank');
            const intAcc = getStr('p8-int-acc');
            const intIfsc = getStr('p8-int-ifsc');
            const intTotal = getNum('int-bill-total') || intAmt;

            const lab1Name = getStr('p7-lab-name-1');
            const lab1Class = getStr('p8-lab1-class');
            const lab1Desig = getStr('p7-lab-desig-1', 'Lab. Attendent');
            const lab1Amt = getNum('p7-lab-amt-1');
            const lab1Bank = getStr('p8-lab1-bank');
            const lab1Acc = getStr('p8-lab1-acc');
            const lab1Ifsc = getStr('p8-lab1-ifsc');

            const lab2Name = getStr('p7-lab-name-2');
            const lab2Class = getStr('p8-lab2-class');
            const lab2Desig = getStr('p7-lab-desig-2', 'Lab. Attendent');
            const lab2Amt = getNum('p7-lab-amt-2');
            const lab2Bank = getStr('p8-lab2-bank');
            const lab2Acc = getStr('p8-lab2-acc');
            const lab2Ifsc = getStr('p8-lab2-ifsc');
            const labTotal = getNum('lab-bill-total') || (lab1Amt + lab2Amt);

            const tadaUpperName = getStr('p8-tada-ext-name') || extName;
            const tadaUpperClass = getStr('p8-tada-upper-class') || extClass;
            const tadaUpperDesig = getStr('p8-tada-upper-desig', 'External Examiner');
            const tadaUpperAmt = getNum('p8-tada-upper-amt');
            const tadaUpperBank = getStr('p8-tada-bank') || extBank;
            const tadaUpperAcc = getStr('p8-tada-acc') || extAcc;
            const tadaUpperIfsc = getStr('p8-tada-ifsc') || extIfsc;
            const tadaUpperTotal = getNum('tada-bill-total') || tadaUpperAmt;

            const billGrandTotal = getNum('bill-grand-total');

            // TA/DA Details Section
            const tada1Name = getStr('p8-ext-name') || extName;
            const tada1Desig = getStr('p8-tada-desig-1', 'External Examiner');
            const tada1College = getStr('p8-ext-college');
            const tadaDates = document.querySelectorAll('.tada-date-picker');
            const tada1Date = tadaDates[0]?.value ? tadaDates[0].value.trim() : '';
            const tada1Class = getStr('p8-tada-class-1') || extClass;
            const tada1Details = getStr('p8-tada-details-1');
            const tada1TA = getNum(document.querySelector('.tada-val-input[data-row="1"][data-type="ta"]'));
            const tada1Auto = getNum(document.querySelector('.tada-val-input[data-row="1"][data-type="auto"]'));
            const tada1DA = getNum(document.querySelector('.tada-val-input[data-row="1"][data-type="da"]'));
            const tada1Local = getNum(document.querySelector('.tada-val-input[data-row="1"][data-type="local"]'));
            const tada1Total = getNum('tada-total-1') || (tada1TA + tada1Auto + tada1DA + tada1Local);

            const tada2Name = getStr('p8-ext-name-2');
            const tada2Desig = getStr('p8-tada-desig-2', 'External Examiner');
            const tada2College = getStr('p8-ext-college-2');
            const tada2Date = tadaDates[1]?.value ? tadaDates[1].value.trim() : '';
            const tada2Class = getStr('p8-tada-class-2');
            const tada2Details = getStr('p8-tada-details-2');
            const tada2TA = getNum(document.querySelector('.tada-val-input[data-row="2"][data-type="ta"]'));
            const tada2Auto = getNum(document.querySelector('.tada-val-input[data-row="2"][data-type="auto"]'));
            const tada2DA = getNum(document.querySelector('.tada-val-input[data-row="2"][data-type="da"]'));
            const tada2Local = getNum(document.querySelector('.tada-val-input[data-row="2"][data-type="local"]'));
            const tada2Total = getNum('tada-total-2') || (tada2TA + tada2Auto + tada2DA + tada2Local);

            const tadaTASum = getNum('tada-ta-sum') || (tada1TA + tada2TA);
            const tadaAutoSum = getNum('tada-auto-sum') || (tada1Auto + tada2Auto);
            const tadaDASum = getNum('tada-da-sum') || (tada1DA + tada2DA);
            const tadaLocalSum = getNum('tada-local-sum') || (tada1Local + tada2Local);
            const tadaGrandTotal = getNum('tada-grand-total') || (tada1Total + tada2Total);

            // Final Summary List
            const sumExp = getNum('sum-exp') || expTotal;
            const sumInt = getNum('sum-int') || intTotal;
            const sumExt = getNum('sum-ext') || extTotal;
            const sumLab = getNum('sum-lab') || labTotal;
            const sumPaper = getNum(document.querySelector('.sum-manual-input'));
            const sumTA = getNum('sum-ta') || (tadaTASum + tadaAutoSum);
            const sumDA = getNum('sum-da') || tadaDASum;
            const sumLocal = getNum('sum-local') || tadaLocalSum;
            const finalGrandTotal = getNum('final-grand-total') || billGrandTotal;

            // Build Workbook
            const wb = XLSX.utils.book_new();

            // ==========================================
            // SHEET 1: Complete Page 8 (Final Bill & TA-DA)
            // ==========================================
            const p8Aoa = [
                [collegeName],
                [`${examTitle} ${month} ${year}`],
                [classesTitle],
                [billTitle],
                [`Subject : ${subject}`],
                [],
                ["PRACTICAL EXAMINERS REMUNERATION BILL (VIVA)"],
                ["NO.", "Name of Staff", "Class", "Designation", "Amount (Rs.)", "Bank Name", "Account No.", "IFSC Code"],
                ["Expert"],
                [1, expName, expClass, expDesig, expAmt, expBank, expAcc, expIfsc],
                ["", "", "", "Total Expert:", expTotal, "", "", ""],
                ["External Examiner"],
                [1, extName, extClass, extDesig, extAmt, extBank, extAcc, extIfsc],
                ["", "", "", "Total External:", extTotal, "", "", ""],
                ["Internal Examiner"],
                [1, intName, intClass, intDesig, intAmt, intBank, intAcc, intIfsc],
                ["", "", "", "Total Internal:", intTotal, "", "", ""],
                ["Lab Staff"],
                [1, lab1Name, lab1Class, lab1Desig, lab1Amt, lab1Bank, lab1Acc, lab1Ifsc],
                [2, lab2Name, lab2Class, lab2Desig, lab2Amt, lab2Bank, lab2Acc, lab2Ifsc],
                ["", "", "", "Total Lab Staff:", labTotal, "", "", ""],
                ["TA /DA External Examination"],
                [1, tadaUpperName, tadaUpperClass, tadaUpperDesig, tadaUpperAmt, tadaUpperBank, tadaUpperAcc, tadaUpperIfsc],
                ["", "", "", "Total TA/DA (Combined):", tadaUpperTotal, "", "", ""],
                ["", "", "", "BILL GRAND TOTAL:", billGrandTotal, "", "", ""],
                [],
                ["PRACTICAL EXAMINERS TA/DA DETAILS (A.3.P.29)"],
                ["NO.", "Name of External Examiner", "Designation", "Name of the College", "Practical/ Viva Date", "Class", "Details of TA", "TA (Rs.)", "Auto (Rs.)", "DA (Rs.)", "Local (Rs.)", "Total Bill Amt Rs."],
                [1, tada1Name, tada1Desig, tada1College, tada1Date, tada1Class, tada1Details, tada1TA, tada1Auto, tada1DA, tada1Local, tada1Total],
                [2, tada2Name, tada2Desig, tada2College, tada2Date, tada2Class, tada2Details, tada2TA, tada2Auto, tada2DA, tada2Local, tada2Total],
                ["", "", "", "", "", "", "Total TA/DA Details:", tadaTASum, tadaAutoSum, tadaDASum, tadaLocalSum, tadaGrandTotal],
                [],
                ["FINAL SUMMARY LIST", "Amount (Rs.)"],
                ["Expert", sumExp],
                ["Internal Examiner", sumInt],
                ["External Examiner", sumExt],
                ["Lab. Staff", sumLab],
                ["Practical Paper Setting", sumPaper],
                ["External Examiner TA", sumTA],
                ["External Examiner DA", sumDA],
                ["Local Allowance", sumLocal],
                ["GRAND TOTAL (ALL)", finalGrandTotal],
                [],
                ["EXAMINATION BILL CERTIFICATION & APPROVAL"],
                ["Certified that the above examiners, experts, and lab staff have performed their examination duties and the amounts claimed are verified, calculated, and passed in accordance with autonomous college regulations."],
                [],
                ["Clerk: ____________________", "", "Head of Department: ____________________", "", "", "Principal: ____________________"]
            ];

            const ws1 = XLSX.utils.aoa_to_sheet(p8Aoa);
            ws1['!cols'] = [
                { wch: 6 },
                { wch: 30 },
                { wch: 14 },
                { wch: 22 },
                { wch: 16 },
                { wch: 24 },
                { wch: 22 },
                { wch: 16 },
                { wch: 12 },
                { wch: 12 },
                { wch: 12 },
                { wch: 16 }
            ];
            XLSX.utils.book_append_sheet(wb, ws1, "Final Bill & TA-DA");

            // ==========================================
            // SHEET 2: Bank Payment Details (Accounts NEFT/RTGS)
            // ==========================================
            const bankAoa = [
                [collegeName],
                [`Autonomous College Practical Examination - Bank Payment Advice (${month} ${year})`],
                [`Subject: ${subject}`],
                [],
                ["Sr.", "Beneficiary Name", "Class", "Role / Designation", "Amount (Rs.)", "Bank Name", "Account Number", "IFSC Code"]
            ];

            let bIndex = 1;
            const addBankRow = (name, cls, desig, amt, bank, acc, ifsc) => {
                if (name || amt > 0 || acc) {
                    bankAoa.push([bIndex++, name, cls, desig, amt, bank, acc, ifsc]);
                }
            };

            addBankRow(expName, expClass, expDesig, expAmt, expBank, expAcc, expIfsc);
            addBankRow(extName, extClass, extDesig, extAmt, extBank, extAcc, extIfsc);
            addBankRow(intName, intClass, intDesig, intAmt, intBank, intAcc, intIfsc);
            addBankRow(lab1Name, lab1Class, lab1Desig, lab1Amt, lab1Bank, lab1Acc, lab1Ifsc);
            addBankRow(lab2Name, lab2Class, lab2Desig, lab2Amt, lab2Bank, lab2Acc, lab2Ifsc);
            if (tadaUpperAmt > 0 && (tadaUpperName !== extName || tadaUpperAcc !== extAcc)) {
                addBankRow(tadaUpperName, tadaUpperClass, tadaUpperDesig, tadaUpperAmt, tadaUpperBank, tadaUpperAcc, tadaUpperIfsc);
            }

            const totalBankAmt = expAmt + extAmt + intAmt + lab1Amt + lab2Amt + ((tadaUpperAmt > 0 && (tadaUpperName !== extName || tadaUpperAcc !== extAcc)) ? tadaUpperAmt : 0);
            bankAoa.push([]);
            bankAoa.push(["", "TOTAL DISBURSEMENT AMOUNT", "", "", totalBankAmt, "", "", ""]);

            const wsBank = XLSX.utils.aoa_to_sheet(bankAoa);
            wsBank['!cols'] = [
                { wch: 6 },
                { wch: 30 },
                { wch: 14 },
                { wch: 22 },
                { wch: 16 },
                { wch: 24 },
                { wch: 22 },
                { wch: 16 }
            ];
            XLSX.utils.book_append_sheet(wb, wsBank, "Bank Payment Details");

            // ==========================================
            // SHEET 3: TA-DA Breakdown
            // ==========================================
            const tadaAoa = [
                [collegeName],
                [`Practical Examiners TA/DA Statement (A.3.P.29) - ${month} ${year}`],
                [`Subject: ${subject}`],
                [],
                ["NO.", "Name of External Examiner", "Designation", "College", "Exam Date", "Class", "TA Route/Details", "TA (Rs.)", "Auto (Rs.)", "DA (Rs.)", "Local (Rs.)", "Total (Rs.)"],
                [1, tada1Name, tada1Desig, tada1College, tada1Date, tada1Class, tada1Details, tada1TA, tada1Auto, tada1DA, tada1Local, tada1Total],
                [2, tada2Name, tada2Desig, tada2College, tada2Date, tada2Class, tada2Details, tada2TA, tada2Auto, tada2DA, tada2Local, tada2Total],
                ["", "", "", "", "", "", "TOTAL TA/DA:", tadaTASum, tadaAutoSum, tadaDASum, tadaLocalSum, tadaGrandTotal]
            ];
            const wsTada = XLSX.utils.aoa_to_sheet(tadaAoa);
            wsTada['!cols'] = [
                { wch: 6 },
                { wch: 28 },
                { wch: 20 },
                { wch: 28 },
                { wch: 14 },
                { wch: 12 },
                { wch: 24 },
                { wch: 12 },
                { wch: 12 },
                { wch: 12 },
                { wch: 12 },
                { wch: 16 }
            ];
            XLSX.utils.book_append_sheet(wb, wsTada, "TA-DA Statement");

            // Generate clean filename
            const cleanSub = subject.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30);
            const cleanMo = month.replace(/[^a-zA-Z0-9_-]/g, '_');
            const cleanYr = year.replace(/[^a-zA-Z0-9_-]/g, '_');
            const fileName = `Page8_Final_Bill_TA_DA_${cleanSub}_${cleanMo}_${cleanYr}.xlsx`;

            // Export to Excel file
            XLSX.writeFile(wb, fileName);
            if (typeof showStatus === 'function') {
                showStatus('✓ Page 8 Excel Downloaded Successfully!', 'success');
            }
        } catch (err) {
            console.error('Error generating Page 8 Excel:', err);
            alert('Failed to generate Excel file: ' + err.message);
        }
    };

    // =============================================================
    // STAFF BANK DATABASE & LIFETIME AUTO-FILL SYSTEM
    // =============================================================
    const DEFAULT_STAFF_DB = [
        { id: 'staff_1', name: 'Dr. S. R. Patil', role: 'Expert', bank: 'Bank of India', acc: '150210110004523', ifsc: 'BKID0001502', college: 'Willingdon College, Sangli' },
        { id: 'staff_2', name: 'Prof. V. M. Kulkarni', role: 'External Examiner', bank: 'State Bank of India', acc: '30987654321', ifsc: 'SBIN0000473', college: 'Willingdon College, Sangli' },
        { id: 'staff_3', name: 'Dr. A. B. Joshi', role: 'Internal Examiner', bank: 'Bank of Maharashtra', acc: '60123456789', ifsc: 'MAHB0000123', college: 'Willingdon College, Sangli' },
        { id: 'staff_4', name: 'Shri. R. K. Jadhav', role: 'Lab. Attendent', bank: 'Central Bank of India', acc: '21098765432', ifsc: 'CBIN0280654', college: 'Willingdon College, Sangli' },
        { id: 'staff_5', name: 'Shri. S. P. Shinde', role: 'Lab. Attendent', bank: 'Union Bank of India', acc: '54321098765', ifsc: 'UBIN0532145', college: 'Willingdon College, Sangli' },
        { id: 'staff_6', name: 'Shri. P. T. Mane', role: 'Peon / Servant', bank: 'Bank of Baroda', acc: '43210987654', ifsc: 'BARB0SANGLI', college: 'Willingdon College, Sangli' },
        { id: 'staff_7', name: 'Dr. M. N. Deshmukh', role: 'External Examiner', bank: 'HDFC Bank', acc: '50100234567890', ifsc: 'HDFC0000215', college: 'Willingdon College, Sangli' },
        { id: 'staff_8', name: 'Prof. S. K. Pawar', role: 'Internal Examiner', bank: 'ICICI Bank', acc: '021501500342', ifsc: 'ICIC0000215', college: 'Willingdon College, Sangli' }
    ];

    const getStaffBankDb = () => {
        try {
            const raw = localStorage.getItem('staff_bank_database');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            }
        } catch (e) {
            console.error('Error loading Staff Bank DB:', e);
        }
        return DEFAULT_STAFF_DB;
    };

    const updateNavBankCountBadge = () => {
        const badge = document.getElementById('nav-bank-db-count-badge');
        if (badge) {
            const db = getStaffBankDb();
            badge.textContent = db.length;
        }
    };

    const saveStaffBankDb = (data) => {
        try {
            localStorage.setItem('staff_bank_database', JSON.stringify(data));
            updateStaffDatalist();
            updateNavBankCountBadge();
        } catch (e) {
            console.error('Error saving Staff Bank DB:', e);
        }
    };

    const updateStaffDatalist = () => {
        const datalist = document.getElementById('staff-name-datalist');
        if (!datalist) return;
        const db = getStaffBankDb();
        datalist.innerHTML = '';
        db.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.name;
            opt.label = `${item.role || 'Staff'} • ${item.bank || 'Bank'} (${item.ifsc || 'IFSC'})`;
            datalist.appendChild(opt);
        });
        updateNavBankCountBadge();
    };

    const findStaffInDb = (nameQuery) => {
        if (!nameQuery) return null;
        const cleanQuery = String(nameQuery).trim().toLowerCase();
        if (!cleanQuery) return null;

        const db = getStaffBankDb();
        // Exact match first
        let match = db.find(s => s.name && s.name.trim().toLowerCase() === cleanQuery);
        if (match) return match;

        // Substring match
        match = db.find(s => {
            if (!s.name) return false;
            const sName = s.name.trim().toLowerCase();
            return sName.includes(cleanQuery) || cleanQuery.includes(sName);
        });
        return match || null;
    };

    const triggerBankAutofillFlash = (element) => {
        if (!element) return;
        element.classList.remove('bank-autofilled');
        void element.offsetWidth; // Force reflow
        element.classList.add('bank-autofilled');
        setTimeout(() => element.classList.remove('bank-autofilled'), 2000);
    };

    // Auto-fill bank details whenever a staff name is typed or chosen (PAGE 8 EXCEL FILE ONLY)
    const autofillBankDetailsForInput = (inputEl, notify = true) => {
        if (!inputEl) return;
        // Strictly only autofill if input is on Page 8 (the Excel file)
        if (!inputEl.closest('#page8')) return;

        const nameVal = inputEl.value ? inputEl.value.trim() : '';
        if (!nameVal) return;

        const staff = findStaffInDb(nameVal);
        if (!staff) return;

        const targetId = inputEl.id;
        const autofilledEls = [];

        const page8 = document.getElementById('page8');
        if (!page8) return;

        const setFieldVal = (id, val) => {
            if (!val) return;
            const el = page8.querySelector('#' + id);
            if (el) {
                el.value = val;
                autofilledEls.push(el);
            }
        };

        // Mapping rules based on input ID (PAGE 8 ONLY)
        if (targetId === 'p7-exp-name') {
            setFieldVal('p8-exp-bank', staff.bank);
            setFieldVal('p8-exp-acc', staff.acc);
            setFieldVal('p8-exp-ifsc', staff.ifsc);
            const desig = page8.querySelector('#p7-exp-desig');
            if (desig && (!desig.value || desig.value === 'Expert')) desig.value = staff.role || 'Expert';
        } else if (targetId === 'p7-ext-name' || targetId === 'p8-ext-name' || targetId === 'p8-tada-ext-name') {
            setFieldVal('p8-ext-bank', staff.bank);
            setFieldVal('p8-tada-bank', staff.bank);
            setFieldVal('p8-ext-acc', staff.acc);
            setFieldVal('p8-tada-acc', staff.acc);
            setFieldVal('p8-ext-ifsc', staff.ifsc);
            setFieldVal('p8-tada-ifsc', staff.ifsc);
            if (staff.college) {
                setFieldVal('p8-ext-college', staff.college);
            }
            const desig = page8.querySelector('#p7-ext-desig');
            if (desig && (!desig.value || desig.value === 'External Examiner')) desig.value = staff.role || 'External Examiner';
            const tadaUpperDesig = page8.querySelector('#p8-tada-upper-desig');
            if (tadaUpperDesig) tadaUpperDesig.value = staff.role || 'External Examiner';
            const tadaDesig1 = page8.querySelector('#p8-tada-desig-1');
            if (tadaDesig1) tadaDesig1.value = staff.role || 'External Examiner';
        } else if (targetId === 'p7-int-name') {
            setFieldVal('p8-int-bank', staff.bank);
            setFieldVal('p8-int-acc', staff.acc);
            setFieldVal('p8-int-ifsc', staff.ifsc);
            const desig = page8.querySelector('#p7-int-desig');
            if (desig && (!desig.value || desig.value === 'Internal Examiner')) desig.value = staff.role || 'Internal Examiner';
        } else if (targetId === 'p7-lab-name-1') {
            setFieldVal('p8-lab1-bank', staff.bank);
            setFieldVal('p8-lab1-acc', staff.acc);
            setFieldVal('p8-lab1-ifsc', staff.ifsc);
            const desig = page8.querySelector('#p7-lab-desig-1');
            if (desig && (!desig.value || desig.value === 'Lab. Attendent')) desig.value = staff.role || 'Lab. Attendent';
        } else if (targetId === 'p7-lab-name-2') {
            setFieldVal('p8-lab2-bank', staff.bank);
            setFieldVal('p8-lab2-acc', staff.acc);
            setFieldVal('p8-lab2-ifsc', staff.ifsc);
            const desig = page8.querySelector('#p7-lab-desig-2');
            if (desig && (!desig.value || desig.value === 'Lab. Attendent')) desig.value = staff.role || 'Lab. Attendent';
        } else if (targetId === 'p8-ext-name-2') {
            if (staff.college) setFieldVal('p8-ext-college-2', staff.college);
            const desig = page8.querySelector('#p8-tada-desig-2');
            if (desig) desig.value = staff.role || 'External Examiner';
        }

        // Animate all filled cells
        if (autofilledEls.length > 0) {
            autofilledEls.forEach(el => triggerBankAutofillFlash(el));
            if (notify && typeof showToastNotification === 'function') {
                showToastNotification(`✓ Auto-filled Bank details for "${staff.name}"`);
            }
            debouncedSave();
        }
    };

    // Automatic Database Update: When user enters new staff name + bank details directly on the Page 8 Excel file, add/update in database!
    let autoAddDbTimeout = null;
    const checkAndAutoAddStaffFromRow = (rowType, triggerEl = null) => {
        // STRICT REQUIREMENT: Only additions/edits made directly on Page 8 (the Excel file)
        // are allowed to be added to the Staff Bank Database.
        // Any inputs entered on other pages (Page 1-7) must NEVER add to the database!
        if (triggerEl && !triggerEl.closest('#page8')) {
            return;
        }
        const activeEl = document.activeElement;
        if (activeEl && activeEl.tagName === 'INPUT' && !activeEl.closest('#page8')) {
            return;
        }

        clearTimeout(autoAddDbTimeout);
        autoAddDbTimeout = setTimeout(() => {
            const currentActive = document.activeElement;
            if (currentActive && currentActive.tagName === 'INPUT' && !currentActive.closest('#page8')) {
                return;
            }

            const page8 = document.getElementById('page8');
            if (!page8) return;

            const getP8Val = (id) => {
                const el = page8.querySelector('#' + id);
                return el && el.value ? el.value.trim() : '';
            };

            let name = '', bank = '', acc = '', ifsc = '', role = '', college = '';

            if (rowType === 'exp') {
                name = getP8Val('p7-exp-name');
                bank = getP8Val('p8-exp-bank');
                acc = getP8Val('p8-exp-acc');
                ifsc = getP8Val('p8-exp-ifsc').toUpperCase();
                role = getP8Val('p7-exp-desig') || 'Expert';
            } else if (rowType === 'ext') {
                name = getP8Val('p7-ext-name') || getP8Val('p8-tada-ext-name') || getP8Val('p8-ext-name');
                bank = getP8Val('p8-ext-bank') || getP8Val('p8-tada-bank');
                acc = getP8Val('p8-ext-acc') || getP8Val('p8-tada-acc');
                ifsc = (getP8Val('p8-ext-ifsc') || getP8Val('p8-tada-ifsc')).toUpperCase();
                role = getP8Val('p7-ext-desig') || getP8Val('p8-tada-upper-desig') || 'External Examiner';
                college = getP8Val('p8-ext-college');
            } else if (rowType === 'int') {
                name = getP8Val('p7-int-name');
                bank = getP8Val('p8-int-bank');
                acc = getP8Val('p8-int-acc');
                ifsc = getP8Val('p8-int-ifsc').toUpperCase();
                role = getP8Val('p7-int-desig') || 'Internal Examiner';
                college = 'Willingdon College, Sangli';
            } else if (rowType === 'lab1') {
                name = getP8Val('p7-lab-name-1');
                bank = getP8Val('p8-lab1-bank');
                acc = getP8Val('p8-lab1-acc');
                ifsc = getP8Val('p8-lab1-ifsc').toUpperCase();
                role = getP8Val('p7-lab-desig-1') || 'Lab. Attendent';
            } else if (rowType === 'lab2') {
                name = getP8Val('p7-lab-name-2');
                bank = getP8Val('p8-lab2-bank');
                acc = getP8Val('p8-lab2-acc');
                ifsc = getP8Val('p8-lab2-ifsc').toUpperCase();
                role = getP8Val('p7-lab-desig-2') || 'Lab. Attendent';
            } else if (rowType === 'tada') {
                name = getP8Val('p8-tada-ext-name') || getP8Val('p8-ext-name') || getP8Val('p7-ext-name');
                bank = getP8Val('p8-tada-bank') || getP8Val('p8-ext-bank');
                acc = getP8Val('p8-tada-acc') || getP8Val('p8-ext-acc');
                ifsc = (getP8Val('p8-tada-ifsc') || getP8Val('p8-ext-ifsc')).toUpperCase();
                role = getP8Val('p8-tada-upper-desig') || 'External Examiner';
                college = getP8Val('p8-ext-college');
            }

            // Must have a valid staff name and at least an account number or bank name
            if (!name || name.length < 2 || (!acc && !bank)) return;

            const db = getStaffBankDb();
            const existingIdx = db.findIndex(s => s.name && s.name.trim().toLowerCase() === name.toLowerCase());

            if (existingIdx === -1) {
                // Automatically add new staff member to database!
                const newStaff = {
                    id: 'staff_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
                    name: name,
                    role: role || 'Staff',
                    bank: bank || '',
                    acc: acc || '',
                    ifsc: ifsc || '',
                    college: college || 'Willingdon College, Sangli'
                };
                db.push(newStaff);
                saveStaffBankDb(db);
                if (typeof showToastNotification === 'function') {
                    showToastNotification(`✓ Added "${name}" to Staff Bank List!`);
                }
            } else {
                // Automatically update details if changed
                const existing = db[existingIdx];
                let hasChanges = false;
                if (bank && existing.bank !== bank) { existing.bank = bank; hasChanges = true; }
                if (acc && existing.acc !== acc) { existing.acc = acc; hasChanges = true; }
                if (ifsc && existing.ifsc !== ifsc) { existing.ifsc = ifsc; hasChanges = true; }
                if (college && existing.college !== college) { existing.college = college; hasChanges = true; }

                if (hasChanges) {
                    db[existingIdx] = existing;
                    saveStaffBankDb(db);
                    if (typeof showToastNotification === 'function') {
                        showToastNotification(`✓ Updated "${name}" in Staff Bank List!`);
                    }
                }
            }
        }, 500);
    };

    // Attach autofill and auto-add event listeners to all staff name and bank inputs (PAGE 8 ONLY)
    const setupStaffAutofillListeners = () => {
        const staffNameInputIds = [
            'p7-exp-name', 'p7-ext-name', 'p7-int-name', 'p7-lab-name-1', 'p7-lab-name-2',
            'p8-tada-ext-name', 'p8-ext-name', 'p8-ext-name-2'
        ];

        staffNameInputIds.forEach(id => {
            const el = document.getElementById(id);
            if (el && el.closest('#page8') && !el.dataset.hasBankAutofill) {
                el.dataset.hasBankAutofill = 'true';
                ['input', 'change', 'blur'].forEach(evt => {
                    el.addEventListener(evt, () => {
                        autofillBankDetailsForInput(el, evt !== 'input');
                    });
                });
            }
        });

        // Auto-save listeners on bank/account cells to auto-add new staff to DB (STRICTLY for Page 8 Excel sheet)
        const rowBindings = [
            { type: 'exp', ids: ['p7-exp-name', 'p8-exp-bank', 'p8-exp-acc', 'p8-exp-ifsc', 'p7-exp-desig', 'p8-exp-class'] },
            { type: 'ext', ids: ['p7-ext-name', 'p8-ext-bank', 'p8-ext-acc', 'p8-ext-ifsc', 'p7-ext-desig', 'p8-ext-college', 'p8-ext-class', 'p8-ext-name'] },
            { type: 'int', ids: ['p7-int-name', 'p8-int-bank', 'p8-int-acc', 'p8-int-ifsc', 'p7-int-desig', 'p8-int-class'] },
            { type: 'lab1', ids: ['p7-lab-name-1', 'p8-lab1-bank', 'p8-lab1-acc', 'p8-lab1-ifsc', 'p7-lab-desig-1', 'p8-lab1-class'] },
            { type: 'lab2', ids: ['p7-lab-name-2', 'p8-lab2-bank', 'p8-lab2-acc', 'p8-lab2-ifsc', 'p7-lab-desig-2', 'p8-lab2-class'] },
            { type: 'tada', ids: ['p8-tada-ext-name', 'p8-tada-bank', 'p8-tada-acc', 'p8-tada-ifsc', 'p8-tada-upper-desig', 'p8-tada-upper-class'] }
        ];

        rowBindings.forEach(binding => {
            binding.ids.forEach(id => {
                const el = document.getElementById(id);
                if (el && el.closest('#page8') && !el.dataset.hasAutoAddDb) {
                    el.dataset.hasAutoAddDb = 'true';
                    ['change', 'blur'].forEach(evt => {
                        el.addEventListener(evt, () => {
                            checkAndAutoAddStaffFromRow(binding.type, el);
                        });
                    });
                }
            });
        });
    };

    // Modal controls
    const openStaffBankDbModal = () => {
        const modal = document.getElementById('staff-bank-db-modal-backdrop');
        if (!modal) return;
        renderStaffDbTable();
        toggleStaffAddForm(false);
        modal.style.display = 'flex';
        const searchInput = document.getElementById('staff-db-search-input');
        if (searchInput) {
            searchInput.value = '';
            setTimeout(() => searchInput.focus(), 100);
        }
    };

    const closeStaffBankDbModal = () => {
        const modal = document.getElementById('staff-bank-db-modal-backdrop');
        if (modal) modal.style.display = 'none';
        toggleStaffAddForm(false);
    };

    const escapeHtml = (str) => {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    const fallbackCopyText = (text, successMsg = '✓ Copied to clipboard!') => {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            if (typeof showToastNotification === 'function') {
                showToastNotification(successMsg);
            }
        } catch (err) {
            prompt('Copy to clipboard: Ctrl+C, Enter', text);
        }
        textArea.remove();
    };

    // Copy entire staff list with exact columns: Staff Name \t Class \t Bank Name \t Account Number \t IFSC Code
    const copyStaffDbToClipboard = () => {
        try {
            const db = getStaffBankDb();
            if (!db || db.length === 0) {
                alert('No staff records found in database to copy.');
                return;
            }
            const searchInput = document.getElementById('staff-db-search-input');
            const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
            const listToCopy = query
                ? db.filter(s =>
                    (s.name && s.name.toLowerCase().includes(query)) ||
                    (s.bank && s.bank.toLowerCase().includes(query)) ||
                    (s.acc && s.acc.toLowerCase().includes(query)) ||
                    (s.ifsc && s.ifsc.toLowerCase().includes(query)) ||
                    (s.role && s.role.toLowerCase().includes(query))
                )
                : db;

            // Tab-delimited format (perfect for direct Excel/Sheet pasting)
            let text = "Staff Name\tClass\tBank Name\tAccount Number\tIFSC Code\n";
            listToCopy.forEach(s => {
                text += `${s.name || ''}\t${s.role || 'Staff'}\t${s.bank || ''}\t${s.acc || ''}\t${(s.ifsc || '').toUpperCase()}\n`;
            });

            const successMsg = `✓ Copied ${listToCopy.length} staff records (Staff Name, Class, Bank, Acc, IFSC) to clipboard!`;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    if (typeof showToastNotification === 'function') {
                        showToastNotification(successMsg);
                    }
                }).catch(() => fallbackCopyText(text, successMsg));
            } else {
                fallbackCopyText(text, successMsg);
            }
        } catch (e) {
            console.error('Error copying staff database:', e);
            alert('Copy failed: ' + e.message);
        }
    };

    // Copy a single staff member row (Staff Name, Class, Bank Name, Account Number, IFSC Code)
    const copySingleStaffRow = (id) => {
        const db = getStaffBankDb();
        const staff = db.find(s => s.id === id);
        if (!staff) return;

        const rowText = `${staff.name || ''}\t${staff.role || 'Staff'}\t${staff.bank || ''}\t${staff.acc || ''}\t${(staff.ifsc || '').toUpperCase()}`;
        const successMsg = `✓ Copied "${staff.name}" details to clipboard!`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rowText).then(() => {
                if (typeof showToastNotification === 'function') {
                    showToastNotification(successMsg);
                }
            }).catch(() => fallbackCopyText(rowText, successMsg));
        } else {
            fallbackCopyText(rowText, successMsg);
        }
    };

    const renderStaffDbTable = (filterQuery = '') => {
        const tbody = document.getElementById('staff-db-tbody');
        const countSpan = document.getElementById('staff-db-total-count');
        if (!tbody) return;

        const db = getStaffBankDb();
        if (countSpan) countSpan.textContent = `${db.length} staff registered`;

        const query = filterQuery.trim().toLowerCase();
        const filtered = query
            ? db.filter(s =>
                (s.name && s.name.toLowerCase().includes(query)) ||
                (s.bank && s.bank.toLowerCase().includes(query)) ||
                (s.acc && s.acc.toLowerCase().includes(query)) ||
                (s.ifsc && s.ifsc.toLowerCase().includes(query)) ||
                (s.role && s.role.toLowerCase().includes(query)) ||
                (s.college && s.college.toLowerCase().includes(query))
            )
            : db;

        tbody.innerHTML = '';
        if (filtered.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td colspan="7" style="text-align: center; padding: 24px; color: #94a3b8; font-style: italic;">
                    ${query ? `No staff matching "${escapeHtml(filterQuery)}" found.` : 'No staff registered yet. Click "Add New Staff" to create one!'}
                </td>
            `;
            tbody.appendChild(tr);
            return;
        }

        filtered.forEach((staff, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="text-align: center; font-weight: 600; color: #64748b;">${index + 1}</td>
                <td>
                    <div class="staff-db-name-cell">
                        <span style="font-weight: 700; color: #0f172a;">${escapeHtml(staff.name || '')}</span>
                        ${staff.college ? `<span style="font-size: 0.72rem; color: #64748b;">${escapeHtml(staff.college)}</span>` : ''}
                    </div>
                </td>
                <td><span class="staff-db-role-badge">${escapeHtml(staff.role || 'Staff')}</span></td>
                <td style="font-weight: 600; color: #1e293b;">${escapeHtml(staff.bank || '')}</td>
                <td><span class="staff-db-acc-code">${escapeHtml(staff.acc || '')}</span></td>
                <td><span class="staff-db-ifsc-code">${escapeHtml((staff.ifsc || '').toUpperCase())}</span></td>
                <td style="text-align: center;">
                    <div class="staff-db-actions-cell" style="justify-content: center; gap: 4px;">
                        <button type="button" class="staff-btn staff-btn-secondary" onclick="copySingleStaffRow('${staff.id}')" title="Copy (Staff Name, Class, Bank, Acc, IFSC)" style="padding: 4px 7px; font-size: 0.74rem; color: #0284c7; border-color: #bae6fd;">
                            <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                            Copy
                        </button>
                        <button type="button" class="staff-btn staff-btn-secondary" onclick="editStaffMember('${staff.id}')" title="Edit details" style="padding: 4px 7px; font-size: 0.74rem;">
                            <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                            Edit
                        </button>
                        <button type="button" class="staff-btn staff-btn-secondary" onclick="deleteStaffMember('${staff.id}')" title="Delete staff" style="padding: 4px 7px; font-size: 0.74rem; color: #ef4444; border-color: #fca5a5;">
                            <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    const filterStaffDbTable = (query) => {
        renderStaffDbTable(query);
    };

    const toggleStaffAddForm = (show, editId = null) => {
        const panel = document.getElementById('staff-form-panel');
        const titleEl = document.getElementById('staff-form-title');
        const editIdInput = document.getElementById('staff-form-edit-id');
        const nameInput = document.getElementById('staff-form-name');
        const roleInput = document.getElementById('staff-form-role');
        const bankInput = document.getElementById('staff-form-bank');
        const accInput = document.getElementById('staff-form-acc');
        const ifscInput = document.getElementById('staff-form-ifsc');
        const collegeInput = document.getElementById('staff-form-college');

        if (!panel) return;

        if (!show) {
            panel.style.display = 'none';
            if (editIdInput) editIdInput.value = '';
            return;
        }

        panel.style.display = 'block';
        if (editId) {
            const db = getStaffBankDb();
            const staff = db.find(s => s.id === editId);
            if (staff) {
                if (titleEl) titleEl.textContent = `Edit Staff: ${staff.name}`;
                if (editIdInput) editIdInput.value = staff.id;
                if (nameInput) nameInput.value = staff.name || '';
                if (roleInput) roleInput.value = staff.role || 'Expert';
                if (bankInput) bankInput.value = staff.bank || '';
                if (accInput) accInput.value = staff.acc || '';
                if (ifscInput) ifscInput.value = (staff.ifsc || '').toUpperCase();
                if (collegeInput) collegeInput.value = staff.college || 'Willingdon College, Sangli';
            }
        } else {
            if (titleEl) titleEl.textContent = 'Add New Staff Member';
            if (editIdInput) editIdInput.value = '';
            if (nameInput) nameInput.value = '';
            if (roleInput) roleInput.value = 'Expert';
            if (bankInput) bankInput.value = '';
            if (accInput) accInput.value = '';
            if (ifscInput) ifscInput.value = '';
            if (collegeInput) collegeInput.value = 'Willingdon College, Sangli';
        }

        setTimeout(() => {
            if (nameInput) nameInput.focus();
        }, 80);
    };

    const editStaffMember = (id) => {
        toggleStaffAddForm(true, id);
    };

    const deleteStaffMember = (id) => {
        const db = getStaffBankDb();
        const staff = db.find(s => s.id === id);
        if (!staff) return;

        if (confirm(`Are you sure you want to delete "${staff.name}" from Staff Bank Database?`)) {
            const updated = db.filter(s => s.id !== id);
            saveStaffBankDb(updated);
            renderStaffDbTable(document.getElementById('staff-db-search-input')?.value || '');
            if (typeof showToastNotification === 'function') {
                showToastNotification(`✓ Deleted "${staff.name}" from database.`);
            }
        }
    };

    const submitStaffMemberForm = () => {
        const nameInput = document.getElementById('staff-form-name');
        const roleInput = document.getElementById('staff-form-role');
        const bankInput = document.getElementById('staff-form-bank');
        const accInput = document.getElementById('staff-form-acc');
        const ifscInput = document.getElementById('staff-form-ifsc');
        const collegeInput = document.getElementById('staff-form-college');
        const editIdInput = document.getElementById('staff-form-edit-id');

        const name = (nameInput?.value || '').trim();
        const role = (roleInput?.value || 'Staff').trim();
        const bank = (bankInput?.value || '').trim();
        const acc = (accInput?.value || '').trim();
        const ifsc = (ifscInput?.value || '').trim().toUpperCase();
        const college = (collegeInput?.value || 'Willingdon College, Sangli').trim();
        const editId = (editIdInput?.value || '').trim();

        if (!name) {
            alert('Please enter the Staff Full Name.');
            if (nameInput) nameInput.focus();
            return;
        }
        if (!bank) {
            alert('Please enter the Bank Name.');
            if (bankInput) bankInput.focus();
            return;
        }
        if (!acc) {
            alert('Please enter the Account Number.');
            if (accInput) accInput.focus();
            return;
        }
        if (!ifsc) {
            alert('Please enter the IFSC Code.');
            if (ifscInput) ifscInput.focus();
            return;
        }

        const db = getStaffBankDb();
        if (editId) {
            // Update existing
            const index = db.findIndex(s => s.id === editId);
            if (index !== -1) {
                db[index] = { ...db[index], name, role, bank, acc, ifsc, college };
            }
        } else {
            // Add new
            const newId = 'staff_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
            db.push({ id: newId, name, role, bank, acc, ifsc, college });
        }

        saveStaffBankDb(db);
        toggleStaffAddForm(false);
        renderStaffDbTable(document.getElementById('staff-db-search-input')?.value || '');

        // Auto-refresh any inputs on Page 8 (Excel file) matching this staff
        document.querySelectorAll('#page8 input, #page8 textarea').forEach(inp => {
            if (inp.id && inp.id.includes('name') && inp.value && inp.value.trim().toLowerCase() === name.toLowerCase()) {
                autofillBankDetailsForInput(inp, false);
            }
        });

        if (typeof showToastNotification === 'function') {
            showToastNotification(`✓ Successfully saved "${name}" to Staff Bank Database!`);
        }
    };

    const exportStaffDbJson = () => {
        try {
            const db = getStaffBankDb();
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", `Willingdon_Staff_Bank_Database_Backup_${new Date().toISOString().slice(0, 10)}.json`);
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
            if (typeof showToastNotification === 'function') {
                showToastNotification('✓ Staff Bank Database JSON backup exported!');
            }
        } catch (e) {
            alert('Export failed: ' + e.message);
        }
    };

    const exportStaffDbCsv = () => {
        try {
            const db = getStaffBankDb();
            let csv = "Staff Name,Class,Bank Name,Account Number,IFSC Code\n";
            db.forEach((s) => {
                const escapeCsv = (str) => `"${String(str || '').replace(/"/g, '""')}"`;
                csv += `${escapeCsv(s.name)},${escapeCsv(s.role || 'Staff')},${escapeCsv(s.bank)},${escapeCsv(s.acc)},${escapeCsv((s.ifsc || '').toUpperCase())}\n`;
            });

            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `Willingdon_Staff_Bank_Details_${new Date().toISOString().slice(0, 10)}.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            if (typeof showToastNotification === 'function') {
                showToastNotification('✓ Staff Bank Details CSV exported!');
            }
        } catch (e) {
            alert('Export failed: ' + e.message);
        }
    };

    const triggerStaffDbImport = () => {
        const fileInput = document.getElementById('staff-db-import-file');
        if (fileInput) {
            fileInput.value = '';
            fileInput.click();
        }
    };

    const handleStaffDbFileImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target.result;
                let imported = [];

                if (file.name.endsWith('.json')) {
                    const parsed = JSON.parse(content);
                    if (Array.isArray(parsed)) {
                        imported = parsed;
                    } else {
                        throw new Error('Invalid JSON structure: Expected an array of staff objects.');
                    }
                } else if (file.name.endsWith('.csv')) {
                    const lines = content.split(/\r?\n/).filter(l => l.trim().length > 0);
                    if (lines.length > 1) {
                        for (let i = 1; i < lines.length; i++) {
                            const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
                            if (cols.length >= 4) {
                                imported.push({
                                    id: 'staff_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
                                    name: cols[1] || cols[0] || '',
                                    role: cols[2] || 'Staff',
                                    bank: cols[3] || '',
                                    acc: cols[4] || '',
                                    ifsc: (cols[5] || '').toUpperCase(),
                                    college: cols[6] || 'Willingdon College, Sangli'
                                });
                            }
                        }
                    }
                }

                if (imported.length === 0) {
                    alert('No valid staff records found in the uploaded file.');
                    return;
                }

                const currentDb = getStaffBankDb();
                let addedCount = 0;
                imported.forEach(newStaff => {
                    if (newStaff.name && newStaff.bank) {
                        const existingIdx = currentDb.findIndex(s => s.name.trim().toLowerCase() === newStaff.name.trim().toLowerCase());
                        if (existingIdx !== -1) {
                            currentDb[existingIdx] = { ...currentDb[existingIdx], ...newStaff, id: currentDb[existingIdx].id };
                        } else {
                            currentDb.push({
                                id: newStaff.id || ('staff_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4)),
                                name: newStaff.name,
                                role: newStaff.role || 'Staff',
                                bank: newStaff.bank || '',
                                acc: newStaff.acc || '',
                                ifsc: (newStaff.ifsc || '').toUpperCase(),
                                college: newStaff.college || 'Willingdon College, Sangli'
                            });
                        }
                        addedCount++;
                    }
                });

                saveStaffBankDb(currentDb);
                renderStaffDbTable();
                if (typeof showToastNotification === 'function') {
                    showToastNotification(`✓ Successfully imported ${addedCount} staff records!`);
                }
            } catch (err) {
                console.error('Import error:', err);
                alert('Failed to import file: ' + err.message);
            }
        };
        reader.readAsText(file);
    };

    const resetStaffDbToDefaults = () => {
        if (confirm('Reset Staff Bank Database to default Willingdon College sample staff list?')) {
            saveStaffBankDb(DEFAULT_STAFF_DB);
            renderStaffDbTable();
            if (typeof showToastNotification === 'function') {
                showToastNotification('✓ Staff Bank Database reset to college samples.');
            }
        }
    };

    // Expose functions globally
    window.openShareModal = openShareModal;
    window.closeShareModal = closeShareModal;
    window.copyShareUrl = copyShareUrl;
    window.shareNative = shareNative;
    window.saveAllBillDataManually = saveAllBillDataManually;
    window.saveAllData = saveAllData;
    window.loadAllData = loadAllData;
    window.clearAllBillData = clearAllBillData;
    window.attemptLogin = attemptLogin;
    window.toggleLoginPassword = toggleLoginPassword;
    window.logout = logout;
    window.printPage = printPage;
    window.checkFormFilledStatus = checkFormFilledStatus;
    window.openDownloadConfirmModal = openDownloadConfirmModal;
    window.closeDownloadConfirmModal = closeDownloadConfirmModal;
    window.openDownloadFilenameModal = openDownloadFilenameModal;
    window.closeDownloadFilenameModal = closeDownloadFilenameModal;
    window.resetDefaultPdfFilename = resetDefaultPdfFilename;
    window.confirmAndStartPdfDownload = confirmAndStartPdfDownload;
    window.focusFirstMissingField = focusFirstMissingField;
    window.handleDownloadPdf = handleDownloadPdf;
    window.startPdfDownload = startPdfDownload;
    window.downloadPage8Excel = downloadPage8Excel;
    window.scrollToPage = (pageId) => {
        if (!pageId) return;
        if (pageId.startsWith('#')) pageId = pageId.substring(1);
        const target = document.getElementById(pageId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const jumpSelect = document.getElementById('quick-sheet-jump');
            if (jumpSelect) jumpSelect.value = pageId;
            const navTabs = document.querySelectorAll('.nav-tab');
            navTabs.forEach(t => {
                if (t.getAttribute('href') === `#${pageId}`) {
                    navTabs.forEach(x => x.classList.remove('active'));
                    t.classList.add('active');
                }
            });
            const dockPills = document.querySelectorAll('.dock-pill');
            const pageIndex = ['page1','page2','page3','page4','page5','page6','page7','page8'].indexOf(pageId);
            if (pageIndex >= 0 && dockPills[pageIndex]) {
                dockPills.forEach(dp => dp.classList.remove('active'));
                dockPills[pageIndex].classList.add('active');
            }
        }
    };
    window.updateExecutiveStats = () => {
        try {
            const courseEl = document.getElementById('course-dropdown');
            const partEl = document.getElementById('part-dropdown');
            const barClass = document.getElementById('bar-class-val');
            if (barClass && courseEl) {
                const cVal = courseEl.value || 'B.SC.IT';
                const pVal = partEl ? partEl.value : 'Part - I';
                barClass.textContent = `${cVal} \u2022 ${pVal}`;
            }

            const presentCountEl = document.getElementById('p1-total-present') || document.querySelector('.page4-total-present');
            const barAtt = document.getElementById('bar-attendance-val');
            if (barAtt) {
                const val = (presentCountEl ? (presentCountEl.value || presentCountEl.textContent) : '0') || '0';
                barAtt.textContent = `${val.trim()} Present`;
            }

            const totalEl = document.getElementById('final-grand-total') || document.getElementById('bill-grand-total');
            const barTot = document.getElementById('bar-total-val');
            if (barTot) {
                const num = parseFloat(totalEl ? (totalEl.value || totalEl.textContent || 0) : 0) || 0;
                barTot.textContent = `\u20B9${Math.round(num).toLocaleString('en-IN')}`;
            }
        } catch (e) {
            console.error('Error updating executive stats:', e);
        }
    };

    // Staff Bank DB Global Exposes
    window.openStaffBankDbModal = openStaffBankDbModal;
    window.closeStaffBankDbModal = closeStaffBankDbModal;
    window.filterStaffDbTable = filterStaffDbTable;
    window.toggleStaffAddForm = toggleStaffAddForm;
    window.submitStaffMemberForm = submitStaffMemberForm;
    window.editStaffMember = editStaffMember;
    window.deleteStaffMember = deleteStaffMember;
    window.copyStaffDbToClipboard = copyStaffDbToClipboard;
    window.copySingleStaffRow = copySingleStaffRow;
    window.exportStaffDbJson = exportStaffDbJson;
    window.exportStaffDbCsv = exportStaffDbCsv;
    window.triggerStaffDbImport = triggerStaffDbImport;
    window.handleStaffDbFileImport = handleStaffDbFileImport;
    window.resetStaffDbToDefaults = resetStaffDbToDefaults;
    window.autofillBankDetailsForInput = autofillBankDetailsForInput;
    window.updateNavBankCountBadge = updateNavBankCountBadge;

    // Initial sequence
    assignPermanentFieldKeys();
    checkAuth();
    loadAllData();
    updateStaffDatalist();
    updateNavBankCountBadge();
    setupStaffAutofillListeners();

    // Login input listeners for dynamic button reveal & 3D state
    const loginUserEl = document.getElementById('login-username');
    const loginPassEl = document.getElementById('login-password');
    const loginBtnEl = document.getElementById('login-btn');
    if (loginUserEl && loginPassEl) {
        loginUserEl.addEventListener('input', updateLoginButtonState);
        loginPassEl.addEventListener('input', updateLoginButtonState);
        loginUserEl.addEventListener('focus', updateLoginButtonState);
        loginPassEl.addEventListener('focus', updateLoginButtonState);
        loginUserEl.addEventListener('blur', updateLoginButtonState);
        loginPassEl.addEventListener('blur', updateLoginButtonState);
        updateLoginButtonState();
    }

    // Setup Navigation Tabs active state switching and smooth scrolling
    const initNavTabs = () => {
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        navTabs.forEach(t => t.classList.remove('active'));
                        this.classList.add('active');
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });

        // Sync active tab with currently visible page section on scroll
        const pages = document.querySelectorAll('.page');
        if ('IntersectionObserver' in window && pages.length > 0) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const pageId = entry.target.id;
                        navTabs.forEach(tab => {
                            if (tab.getAttribute('href') === `#${pageId}`) {
                                navTabs.forEach(t => t.classList.remove('active'));
                                tab.classList.add('active');
                            }
                        });
                        const jumpSelect = document.getElementById('quick-sheet-jump');
                        if (jumpSelect) jumpSelect.value = pageId;
                        const dockPills = document.querySelectorAll('.dock-pill');
                        const pIdx = ['page1','page2','page3','page4','page5','page6','page7','page8'].indexOf(pageId);
                        if (pIdx >= 0 && dockPills[pIdx]) {
                            dockPills.forEach(dp => dp.classList.remove('active'));
                            dockPills[pIdx].classList.add('active');
                        }
                    }
                });
            }, {
                root: null,
                rootMargin: '-20% 0px -70% 0px',
                threshold: 0
            });

            pages.forEach(p => observer.observe(p));
        }
        // Setup Staff Bank DB navigation button click listener
        const staffBankNavBtn = document.getElementById('nav-tab-bank-db');
        if (staffBankNavBtn) {
            staffBankNavBtn.addEventListener('click', (e) => {
                e.preventDefault();
                openStaffBankDbModal();
            });
        }
    };
    initNavTabs();

    // Setup Floating Back-to-Top Button
    const scrollTopBtn = document.getElementById('scroll-to-top-btn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 350) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }, { passive: true });
    }

    // Global ESC key listener to dismiss open dialogs
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (typeof closeDownloadFilenameModal === 'function') closeDownloadFilenameModal();
            if (typeof closeDownloadConfirmModal === 'function') closeDownloadConfirmModal();
            if (typeof closeShareModal === 'function') closeShareModal();
            if (typeof closeStaffBankDbModal === 'function') closeStaffBankDbModal();
        }
    });

    // Listeners for live Executive stats
    document.addEventListener('input', () => {
        if (typeof window.updateExecutiveStats === 'function') window.updateExecutiveStats();
    });
    document.addEventListener('change', () => {
        if (typeof window.updateExecutiveStats === 'function') window.updateExecutiveStats();
    });

    setTimeout(() => {
        setupPageDatePickers();
        syncAllDisplays();
        updateTableTotals();
        updateStaffTotals();
        updatePage7Totals();
        updateTadaTotals();
        if (typeof window.updateExecutiveStats === 'function') window.updateExecutiveStats();
    }, 100);

    // =========================================================================
    // FRONT ENTER PORTAL (1. Exam details, 2. Examiners, 3. Lab staff, 4. Attendance, Rate chart)
    // + AUTOMATIC COPY / SYNC LOGIC TO ORIGINAL PAGES (#page1 - #page8)
    // =========================================================================
    (function initEnterPortal() {
        const portal = document.getElementById('enter-portal');
        if (!portal) return;

        const DEF_RATES = {
            a5: [
                { id: "a1", label: "B.A. I – Compulsory Physical Education", rate: 2 },
                { id: "a2", label: "B.A. I, II, III – All practical subjects", rate: 12 },
                { id: "a3", label: "B.Sc., B.C.S. I, II – All practical (except Chemistry)", rate: 14 },
                { id: "a4", label: "B.Sc., B.C.S. III – All practical (except Chemistry)", rate: 21 },
                { id: "a5", label: "B.Sc. I – Chemistry", rate: 10 },
                { id: "a6", label: "B.Sc. II – Chemistry", rate: 14 },
                { id: "a7", label: "B.Sc. III – Chemistry", rate: 21 },
                { id: "a8", label: "B.Sc., B.C.S. I, II – Professional courses", rate: 7 },
                { id: "a9", label: "B.Sc., B.C.S. III – Professional courses", rate: 9 },
                { id: "a10", label: "PG M.A., M.Sc. I, II – All subjects", rate: 13 },
                { id: "a11", label: "Project Report UG (≤ 50 marks)", rate: 26 },
                { id: "a12", label: "Project Report UG (> 50 marks)", rate: 49 },
                { id: "a13", label: "Project Report PG (≤ 50 marks)", rate: 35 },
                { id: "a14", label: "Project Report PG (> 50 marks)", rate: 70 },
                { id: "a15", label: "Out of turn (per candidate)", rate: 210 }
            ],
            lab: { supervisor: 60, expert: 56, labasst: 28, field: 28, peon: 21 },
            da: { asst: 120, assoc: 130 },
            ta: { local: 90, petrol: 9, diesel: 7, bike: 2 },
            qp: { ug: 100, pg: 200 },
            daysUG: false,
            qpUG: true,
            minRem: 0,
            stamp: 5000
        };
        const ROLES = {
            expert: "Expert Practical Assistant",
            labasst: "Lab Assistant",
            field: "Field Collector / Machine / Storekeeper",
            peon: "Peon / Lab Attendant"
        };
        const DESIG = { asst: "Assistant Professor", assoc: "Associate Professor", prof: "Professor" };
        const CERTSTYLE = ["Appreciation (as in sample)", "Formal", "Brief"];
        const TAMODE = {
            none: "No TA",
            local: "Local conveyance / auto (₹ per day)",
            bus: "Bus / Train (actual fare)",
            petrol: "Car – petrol (₹ per km)",
            diesel: "Car – diesel (₹ per km)",
            bike: "Bike (₹ per km)"
        };
        const ST_LABELS = { P: "Present", A: "Absent", OT: "Out of turn" };

        const blankAtt = () => ({
            batches: [{ b: "I", date: "", time: "", called: "", present: "", outTurn: "", absent: "" }],
            seats: Array.from({ length: 180 }, () => ({ no: "", st: "P", b: "I" }))
        });
        const newExaminer = () => ({
            branch: "", name: "", email: "", gender: "M", desig: "asst", bank: "", ifsc: "", acno: "",
            mobile: "", wording: "0", type: "External", college: "", students: "", examDays: "",
            inspDays: 1, setter: false, sets: "", taMode: "bus", km: 0, fare: 0, localAdd: false
        });
        const newStaff = () => ({
            name: "", role: "expert", bank: "", branch: "", ifsc: "", acno: "",
            examDates: "", prepDates: "", cleanDates: "", a: 0, b: 0, c: 0, rate: ""
        });
        const blankState = () => ({
            exam: {
                college: "Willingdon College, Sangli",
                centre: "", vertical: "Major", ay: "2026-27", session: "", level: "UG", classId: "a3",
                className: "", subject: "", course: "", credits: "2",
                examDays: 1, examDates: "", inspDate: "", inspTime: "", start: "", end: "",
                hours: 3, practicals: 1, journals: 0, billDate: "",
                cand: 0, outTurn: 0, absent: 0,
                hod: "", coe: "Dr. Ratnadeep G. Jadhav", principal: "Dr. Siddheshwar D. Jadhav",
                payer: "Willingdon College, Sangli", payMode: "through bank account",
                refPrefix: "WCS / 2026-27 /", refStart: 1, letterDate: "", certDate: "", reportTime: "", venue: ""
            },
            examiners: [],
            sup: { name: "", days: 0, dates: "", noStaffExaminer: true, bank: "", branch: "", ifsc: "", acno: "" },
            staff: [],
            cert: { instruments: true, chemicals: false },
            att: blankAtt(),
            rates: JSON.parse(JSON.stringify(DEF_RATES))
        });

        const sampleState = () => {
            const s = blankState();
            Object.assign(s.exam, {
                centre: "Department of Computer Science / IT",
                session: "March 2026",
                classId: "a3",
                className: "B.SC.IT Part - I",
                subject: "C Programming and HTML",
                course: "IT-101 Practical",
                credits: "4",
                examDays: 2,
                examDates: "12-13 March 2026",
                reportTime: "7.30 am",
                venue: "Computer Lab 1",
                letterDate: "02/03/2026",
                certDate: "13/03/2026",
                inspDate: "11/03/2026",
                inspTime: "11:00 am",
                start: "8.00 am",
                end: "1.30 pm",
                hours: 4,
                practicals: 2,
                journals: 21,
                billDate: "30/03/2026",
                cand: 21
            });
            s.examiners = [
                { ...newExaminer(), name: "Dr. Swati Vishnu Patil", gender: "F", bank: "Bank of Maharashtra", branch: "Sangli", ifsc: "MAHB0000123", acno: "60123456789", desig: "asst", type: "External", college: "Chintamanrao College of Commerce, Sangli", setter: true, taMode: "local" },
                { ...newExaminer(), name: "Dr. Ratnadeep Govind Jadhav", gender: "M", bank: "State Bank of India", branch: "Willingdon", ifsc: "SBIN0001234", acno: "30123456789", desig: "assoc", type: "Internal", college: "Willingdon College, Sangli", taMode: "none", inspDays: 0 }
            ];
            s.sup = { name: "Shri. Subhash B. Teli", days: 2, dates: "12 and 13 March, 2026", noStaffExaminer: false, bank: "Bank of India", branch: "Sangli", ifsc: "BKID0001501", acno: "15011010001234" };
            s.staff = [
                { ...newStaff(), name: "Dr. R. G. Jadhav", role: "expert", examDates: "12/03/2026", prepDates: "2026-03-11", cleanDates: "2026-03-14", a: 2, b: 1, c: 1, bank: "State Bank of India", branch: "Sangli", ifsc: "SBIN0001234", acno: "11112222333" },
                { ...newStaff(), name: "Shri. B. B. Yadav", role: "peon", examDates: "12/03/2026", prepDates: "2026-03-11", cleanDates: "2026-03-14", a: 2, b: 1, c: 1, bank: "Bank of Maharashtra", branch: "Sangli", ifsc: "MAHB0000123", acno: "22223333444" },
                { ...newStaff(), name: "Shri. D. D. Kamble", role: "peon", examDates: "12/03/2026", prepDates: "2026-03-11", cleanDates: "2026-03-14", a: 2, b: 1, c: 1, bank: "Bank of Maharashtra", branch: "Sangli", ifsc: "MAHB0000123", acno: "33334444555" }
            ];
            s.att.batches = [{ b: "I", date: "12/03/2026", time: "08.00 am to 01.30 pm" }];
            return s;
        };

        const ENTER_KEY = 'wcs_enter_bill_v1';
        const mergeDeep = (base, o) => {
            if (Array.isArray(base)) return Array.isArray(o) ? o : base;
            if (typeof base !== "object" || base === null) return (o === undefined ? base : o);
            const r = { ...base };
            if (o && typeof o === "object") {
                for (const k in o) r[k] = k in base ? mergeDeep(base[k], o[k]) : o[k];
            }
            return r;
        };

        let S;
        try { S = JSON.parse(localStorage.getItem(ENTER_KEY)) || null; } catch (e) { S = null; }
        S = mergeDeep(blankState(), S || {});
        S.rates = JSON.parse(JSON.stringify(DEF_RATES));
        if (!S.att || !Array.isArray(S.att.seats)) S.att = blankAtt();
        while (S.att.seats.length < 180) S.att.seats.push({ no: "", st: "P", b: (S.att.batches[0] && S.att.batches[0].b) || "I" });

        const saveEnter = () => {
            try { localStorage.setItem(ENTER_KEY, JSON.stringify(S)); } catch (e) { }
        };

        const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
        const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
        const rs = v => { const n = Math.round(num(v) * 100) / 100; return n.toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
        const getK = path => path.split(".").reduce((o, k) => o?.[k], S);
        const setK = (path, v) => { const ks = path.split("."); let o = S; ks.slice(0, -1).forEach(k => o = o[k]); o[ks[ks.length - 1]] = v; };

        const attSeats = () => [];
        const attUsed = () => false;
        const candNums = () => {
            if (attUsed()) {
                const s = attSeats();
                return {
                    cand: s.filter(x => x.st !== "OT").length,
                    ot: s.filter(x => x.st === "OT").length,
                    abs: s.filter(x => x.st === "A").length
                };
            }
            const batchHasCounts = (S.att.batches || []).some(b =>
                String(b.called || "").trim() !== "" ||
                String(b.present || "").trim() !== "" ||
                String(b.outTurn || "").trim() !== "" ||
                String(b.absent || "").trim() !== ""
            );
            if (batchHasCounts) {
                const countToken = (val) => {
                    const str = String(val || "").trim();
                    if (!str || /^nil$/i.test(str) || str === "-") return 0;
                    if (str.includes(",")) return str.split(",").map(x => x.trim()).filter(Boolean).length;
                    const n = parseFloat(str);
                    return isFinite(n) ? (str.length >= 5 && Number.isInteger(n) ? 1 : n) : 0;
                };
                let cand = 0, ot = 0, abs = 0;
                (S.att.batches || []).forEach(b => {
                    const c = countToken(b.called);
                    const p = countToken(b.present);
                    const o = countToken(b.outTurn);
                    const a = countToken(b.absent);
                    cand += c || (p + a - o > 0 ? p + a - o : 0);
                    ot += o;
                    abs += a;
                });
                return { cand: Math.max(0, cand), ot, abs };
            }
            return { cand: num(S.exam.cand), ot: num(S.exam.outTurn), abs: num(S.exam.absent) };
        };
        const candPresent = () => { const n = candNums(); return Math.max(0, n.cand + n.ot - n.abs); };
        const baseRate = () => num((S.rates.a5.find(x => x.id === S.exam.classId) || {}).rate);
        const classRate = () => baseRate();
        const reqExaminers = () => num(S.exam.credits) >= 4 ? 2 : 1;
        const qpEligible = () => {
            const e = S.exam;
            if (["OJT", "FP"].includes(e.vertical)) return false;
            if (e.level === "PG") return true;
            return /geograph|psycholog/i.test(e.subject || "");
        };
        const qpRule = () => {
            const e = S.exam;
            if (["OJT", "FP"].includes(e.vertical)) return "Paper setting is not applicable for OJT and Field Project courses.";
            return "For UG, paper setting is allowed only for Geography and Psychology. It is allowed for all PG subjects.";
        };

        const calcEx = (ex) => {
            const R = S.rates, e = S.exam, pg = e.level === "PG";
            const rate = classRate();
            const students = ex.students === "" || ex.students == null ? candPresent() : num(ex.students);
            const exDays = ex.examDays === "" || ex.examDays == null ? num(e.examDays) : num(ex.examDays);
            const useDays = pg || R.daysUG;
            const dayF = useDays ? exDays : 1;
            const rem = rate * dayF * students;
            const qpAllowed = qpEligible();
            const sets = ex.sets === "" || ex.sets == null ? Math.max(1, num(e.credits) / 2) : num(ex.sets);
            const qpRate = pg ? num(R.qp.pg) : num(R.qp.ug);
            const qp = ex.setter && qpAllowed ? sets * qpRate : 0;
            const ext = ex.type === "External";
            const taDays = ext ? exDays + num(ex.inspDays) : 0;
            const daRate = ex.desig === "asst" ? num(R.da.asst) : num(R.da.assoc);
            const loc = num(R.ta.local);
            let trip = 0, modeDesc = "";
            if (ext) {
                switch (ex.taMode) {
                    case "local": modeDesc = "Local conveyance"; break;
                    case "bus": trip = num(ex.fare); modeDesc = `Bus/Train ₹${rs(ex.fare)}`; break;
                    case "petrol": case "diesel": case "bike": {
                        const r = num(R.ta[ex.taMode]);
                        trip = num(ex.km) * 2 * r;
                        modeDesc = `${TAMODE[ex.taMode].split(" (")[0]}: ${num(ex.km)} km×2×₹${r}`;
                        break;
                    }
                }
            }
            const daily = ext && ex.taMode !== "none" && (ex.taMode === "local" || !!ex.localAdd);
            let ta = 0, da = 0, localAmt = 0;
            if (ext && ex.taMode !== "none") {
                if (daily) {
                    ta = trip * taDays;
                    localAmt = loc * taDays;
                    da = 0;
                } else {
                    ta = trip;
                    da = taDays * daRate;
                }
            } else if (ext) {
                da = taDays * daRate;
            }
            return { rate, students, exDays, dayF, useDays, rem, qp, sets, qpRate, qpAllowed, ext, taDays, daRate, da, ta, localAmt, modeDesc, daily, total: rem + qp + ta + da + localAmt };
        };
        const staffRate = (st) => num(S.rates.lab[st.role]);
        const staffAmt = (st) => (num(st.a) + num(st.b) + num(st.c)) * staffRate(st);

        // Helper to convert DD/MM/YYYY -> YYYY-MM-DD for <input type="date">
        const toIsoDate = (val) => {
            if (!val) return "";
            const s = String(val).trim();
            if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
            const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
            if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
            return "";
        };

        // =====================================================================
        // AUTO-COPY SYNC ENGINE: Copies Enter Portal Data -> Original Pages 1-8
        // =====================================================================
        const syncEnterToPages = () => {
            const e = S.exam;

            // 1. Course / Part / Month / Year / Subject
            const courseSel = document.getElementById('course-dropdown');
            const partSel = document.getElementById('part-dropdown');
            const monthSel = document.getElementById('month-dropdown');
            const yearSel = document.getElementById('year-dropdown');
            const subjInp = document.getElementById('subject-input');

            if (e.className) {
                const upper = e.className.toUpperCase();
                if (courseSel) {
                    const opt = [...courseSel.options].find(o => upper.includes(o.value.toUpperCase()));
                    if (opt) courseSel.value = opt.value;
                    document.querySelectorAll('.course-display').forEach(el => {
                        el.textContent = opt ? opt.value : e.className;
                    });
                }
                if (partSel) {
                    const partMatch = e.className.match(/Part\s*[-–]?\s*(I{1,3}|IV|V|VI|1|2|3|4|5|6)\b/i);
                    const romanMap = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V', '6': 'VI' };
                    if (partMatch) {
                        const r = romanMap[partMatch[1]] || partMatch[1].toUpperCase();
                        const targetPart = `Part - ${r}`;
                        if ([...partSel.options].some(o => o.value === targetPart)) {
                            partSel.value = targetPart;
                        }
                        document.querySelectorAll('.part-display').forEach(el => el.textContent = targetPart);
                    }
                }
            }

            if (e.session) {
                const mMatch = e.session.match(/\b(March|April|Oct|October|Dec|December|Nov|November)\b/i);
                const yMatch = e.session.match(/\b(20\d{2})\b/);
                if (mMatch && monthSel) {
                    const mNorm = mMatch[1].slice(0, 3).toLowerCase() === 'oct' ? 'Oct' :
                        mMatch[1].slice(0, 3).toLowerCase() === 'dec' ? 'Dec' :
                            mMatch[1].charAt(0).toUpperCase() + mMatch[1].slice(1).toLowerCase();
                    if ([...monthSel.options].some(o => o.value === mNorm)) monthSel.value = mNorm;
                    document.querySelectorAll('.month-display').forEach(el => el.textContent = mMatch[1]);
                }
                if (yMatch && yearSel) {
                    if ([...yearSel.options].some(o => o.value === yMatch[1])) yearSel.value = yMatch[1];
                    document.querySelectorAll('.year-display').forEach(el => el.textContent = yMatch[1]);
                }
            }

            const subjectText = [e.subject, e.course ? `(${e.course})` : ''].filter(Boolean).join(' ');
            if (subjInp && subjectText) {
                subjInp.value = subjectText;
                if (typeof updateSubjectDisplays === 'function') updateSubjectDisplays(subjectText);
            }

            // Dates -> Page 2 Inspection Date & Pages 3-6 Bill/Cert Date
            if (e.inspDate) {
                const isoInsp = toIsoDate(e.inspDate);
                if (isoInsp) {
                    document.querySelectorAll('#page2 .inspection-date-input').forEach(el => { el.value = isoInsp; });
                }
            }
            const docDateIso = toIsoDate(e.billDate || e.certDate);
            if (docDateIso && typeof updateSinglePageDate === 'function') {
                ['p3-date-input', 'p4-date-input', 'p5-date-input', 'p6-date-input'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) { el.value = docDateIso; updateSinglePageDate(el); }
                });
            }

            // 2. Examiners -> Page 1, Page 5 (Ext), Page 6 (Int), Page 8 (Final Bill & TA/DA)
            const extList = S.examiners.filter(x => x.type === 'External');
            const intList = S.examiners.filter(x => x.type === 'Internal');
            const ext1 = extList[0] || null;
            const ext2 = extList[1] || null;
            const int1 = intList[0] || null;

            const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
            const fmtBank = (x) => [x.bank, x.branch].filter(Boolean).join(', ');
            const pracDateIso = toIsoDate(e.examDates || (S.att.batches[0] && S.att.batches[0].date));
            const tadaPickers = document.querySelectorAll('#page8 .tada-date-picker');

            if (ext1) {
                setVal('p1-ext-name', ext1.name);
                setVal('p1-ext-college', ext1.college);
                document.querySelectorAll('.examiner-display').forEach(el => { el.textContent = ext1.name || ''; });
                document.querySelectorAll('.college-display').forEach(el => { el.textContent = ext1.college || ''; });
                setVal('p7-ext-name', ext1.name);
                setVal('p7-ext-desig', DESIG[ext1.desig] || 'External Examiner');
                setVal('p8-ext-bank', fmtBank(ext1));
                setVal('p8-ext-acc', ext1.acno);
                setVal('p8-ext-ifsc', ext1.ifsc);
                setVal('p8-tada-ext-name', ext1.name);
                setVal('p8-tada-upper-desig', DESIG[ext1.desig] || 'External Examiner');
                setVal('p8-tada-bank', fmtBank(ext1));
                setVal('p8-tada-acc', ext1.acno);
                setVal('p8-tada-ifsc', ext1.ifsc);
                setVal('p8-ext-name', ext1.name);
                setVal('p8-ext-college', ext1.college);
                setVal('p8-tada-desig-1', DESIG[ext1.desig] || 'External Examiner');
                if (tadaPickers[0] && pracDateIso) tadaPickers[0].value = pracDateIso;
                const c1 = calcEx(ext1);
                setVal('p8-tada-details-1', c1.modeDesc);
                setVal('p8-tada-upper-amt', Math.round(c1.ta + c1.da + c1.localAmt));
                const r1ta = document.querySelector('.tada-val-input[data-row="1"][data-type="ta"]');
                const r1da = document.querySelector('.tada-val-input[data-row="1"][data-type="da"]');
                const r1loc = document.querySelector('.tada-val-input[data-row="1"][data-type="local"]');
                if (r1ta) r1ta.value = Math.round(c1.ta);
                if (r1da) r1da.value = Math.round(c1.da);
                if (r1loc) r1loc.value = Math.round(c1.localAmt);
            }
            if (ext2) {
                setVal('p8-ext-name-2', ext2.name);
                setVal('p8-ext-college-2', ext2.college);
                setVal('p8-tada-desig-2', DESIG[ext2.desig] || 'External Examiner');
                if (tadaPickers[1] && pracDateIso) tadaPickers[1].value = pracDateIso;
                const c2 = calcEx(ext2);
                setVal('p8-tada-details-2', c2.modeDesc);
                const r2ta = document.querySelector('.tada-val-input[data-row="2"][data-type="ta"]');
                const r2da = document.querySelector('.tada-val-input[data-row="2"][data-type="da"]');
                const r2loc = document.querySelector('.tada-val-input[data-row="2"][data-type="local"]');
                if (r2ta) r2ta.value = Math.round(c2.ta);
                if (r2da) r2da.value = Math.round(c2.da);
                if (r2loc) r2loc.value = Math.round(c2.localAmt);
            }
            if (int1) {
                setVal('p1-int-name', int1.name);
                setVal('p1-int-college', int1.college);
                document.querySelectorAll('.examiner2-display').forEach(el => { el.textContent = int1.name || ''; });
                document.querySelectorAll('.college2-display').forEach(el => { el.textContent = int1.college || ''; });
                setVal('p7-int-name', int1.name);
                setVal('p7-int-desig', DESIG[int1.desig] || 'Internal Examiner');
                setVal('p8-int-bank', fmtBank(int1));
                setVal('p8-int-acc', int1.acno);
                setVal('p8-int-ifsc', int1.ifsc);
            }

            // Class labels on Page 8
            const clsLabel = e.className || (e.level === 'PG' ? 'M.Sc.' : 'B.Sc.');
            ['p8-exp-class', 'p8-ext-class', 'p8-int-class', 'p8-lab1-class', 'p8-lab2-class', 'p8-tada-upper-class', 'p8-tada-class-1', 'p8-tada-class-2'].forEach(id => {
                setVal(id, clsLabel);
            });

            // Paper setting total -> Page 8 Final Summary List
            const totalQp = S.examiners.reduce((sum, x) => sum + calcEx(x).qp, 0);
            const qpInp = document.querySelector('#page8 .sum-manual-input');
            if (qpInp) qpInp.value = Math.round(totalQp);

            // 3. Attendance -> Page 1 Batch Rows
            const p1Table = document.getElementById('p1-attendance-table');
            if (p1Table) {
                const seats = attSeats();
                const batches = S.att.batches && S.att.batches.length ? S.att.batches : [{ b: "I", date: e.examDates || "", time: "" }];
                const addBatchBtn = document.getElementById('add-batch-row-btn');
                while (p1Table.querySelectorAll('tr.batch-row').length < batches.length && addBatchBtn) {
                    addBatchBtn.click();
                }
                const batchRows = p1Table.querySelectorAll('tr.batch-row');
                batches.forEach((bt, idx) => {
                    const row = batchRows[idx];
                    if (!row) return;
                    const dd = row.querySelector('.batch-dropdown');
                    const bVal = `Batch ${bt.b || 'I'}`;
                    if (dd && [...dd.options].some(o => o.value === bVal)) dd.value = bVal;
                    const dInp = row.querySelector('.batch-date-input');
                    if (dInp) dInp.value = [bt.date, bt.time].filter(Boolean).join(' ');

                    const c2 = row.querySelector('.col-2-input');
                    const c3 = row.querySelector('.col-3-input');
                    const c4 = row.querySelector('.col-4-input');
                    const c5 = row.querySelector('.col-5-input');

                    const hasBtVals = String(bt.called || '').trim() !== '' ||
                        String(bt.present || '').trim() !== '' ||
                        String(bt.outTurn || '').trim() !== '' ||
                        String(bt.absent || '').trim() !== '';
                    if (hasBtVals) {
                        if (c2) c2.value = bt.called ?? '';
                        if (c3) c3.value = bt.present ?? '';
                        if (c4) c4.value = bt.outTurn ?? '';
                        if (c5) {
                            c5.value = bt.absent ?? '';
                            if (String(bt.absent || '').trim() !== '') c5.dataset.userEdited = 'true';
                            else delete c5.dataset.userEdited;
                        }
                    } else if (idx === 0) {
                        if (c2) c2.value = num(e.cand) || '';
                        if (c3) c3.value = candPresent() || '';
                        if (c4) c4.value = num(e.outTurn) || '';
                        if (c5) {
                            c5.value = num(e.absent) || '';
                            if (num(e.absent) > 0) c5.dataset.userEdited = 'true';
                        }
                    } else {
                        if (c2) c2.value = '';
                        if (c3) c3.value = '';
                        if (c4) c4.value = '';
                        if (c5) { c5.value = ''; delete c5.dataset.userEdited; }
                    }
                });
            }

            // 4. Remuneration -> Page 5 (Ext) & Page 6 (Int)
            const activeRate = classRate();
            const reqEx = reqExaminers();
            const rowSuffix = e.level === 'PG' || /project|ogt/i.test(e.className || '') ? 'ogt' :
                (/Part\s*[-–]?\s*III/i.test(e.className || '') ? '3' :
                    (/Part\s*[-–]?\s*II/i.test(e.className || '') ? '2' : '1'));

            const syncRemunPage = (prefix, exObj) => {
                ['1', '2', '3', 'ogt'].forEach(sfx => {
                    const sc = document.getElementById(`${prefix}-student-count-${sfx}`);
                    if (sc) sc.value = '';
                });
                if (!exObj) return;
                const c = calcEx(exObj);
                const effPerStudent = c.useDays ? (c.rate * c.exDays) : c.rate;
                const rInp = document.getElementById(`${prefix}-rate-${rowSuffix}`);
                const exInp = document.getElementById(`${prefix}-examiners-${rowSuffix}`);
                const psInp = document.getElementById(`${prefix}-per-student-${rowSuffix}`);
                const scInp = document.getElementById(`${prefix}-student-count-${rowSuffix}`);
                if (rInp) rInp.value = activeRate;
                if (exInp) exInp.value = reqEx;
                if (psInp) psInp.value = effPerStudent;
                if (scInp) scInp.value = c.students || '';
            };
            syncRemunPage('p5', ext1);
            syncRemunPage('p6', int1);

            // 5. Lab Staff (+ Lab Supervisor if entered) -> Page 7 & Page 8
            const p7Table = document.getElementById('p7-staff-table');
            const combinedStaff = [...S.staff];
            if (S.sup && (S.sup.name || S.sup.bank || S.sup.acno || S.sup.ifsc)) {
                const alreadyIn = combinedStaff.some(x => x.name && S.sup.name && x.name.trim().toLowerCase() === S.sup.name.trim().toLowerCase());
                if (!alreadyIn) {
                    combinedStaff.push({
                        name: S.sup.name,
                        role: 'supervisor',
                        examDates: S.sup.dates || '',
                        prepDates: '',
                        cleanDates: '',
                        a: S.sup.days || 0,
                        b: 0,
                        c: 0,
                        bank: S.sup.bank || '',
                        branch: S.sup.branch || '',
                        ifsc: S.sup.ifsc || '',
                        acno: S.sup.acno || ''
                    });
                }
            }

            if (p7Table && combinedStaff.length > 0) {
                while (p7Table.querySelectorAll('tr.staff-row').length < combinedStaff.length && typeof addStaffRow === 'function') {
                    addStaffRow();
                }
                const staffRows = p7Table.querySelectorAll('tr.staff-row');
                combinedStaff.forEach((st, i) => {
                    const row = staffRows[i];
                    if (!row) return;
                    const nameEl = row.querySelector('.staff-name-input');
                    const desigEl = row.querySelector(`#p6-desig-${i + 1}`) || row.querySelector('td:nth-child(3) input');
                    const exDateEl = row.querySelector('.staff-exam-date');
                    const prepDateEl = row.querySelector('.staff-prep-date');
                    const cleanDateEl = row.querySelector('.staff-clean-date');
                    const dayInps = row.querySelectorAll('.day-input');
                    const rateEl = row.querySelector('.rate-input');

                    if (nameEl) nameEl.value = st.name || '';
                    if (desigEl) desigEl.value = st.role === 'supervisor' ? 'Laboratory Supervisor' : (ROLES[st.role] || st.role || '');
                    if (exDateEl) exDateEl.value = st.examDates || '';
                    if (prepDateEl) prepDateEl.value = toIsoDate(st.prepDates);
                    if (cleanDateEl) cleanDateEl.value = toIsoDate(st.cleanDates);
                    if (dayInps[0]) dayInps[0].value = st.a || '';
                    if (dayInps[1]) dayInps[1].value = st.b || '';
                    if (dayInps[2]) dayInps[2].value = st.c || '';
                    if (rateEl) rateEl.value = `${staffRate(st)}/-`;
                });
            }

            // Trigger all original page calculations & summaries first
            if (typeof updateTableTotals === 'function') updateTableTotals();
            if (typeof updateStaffTotals === 'function') updateStaffTotals();
            if (typeof updateTadaTotals === 'function') updateTadaTotals();
            if (typeof updatePage7Totals === 'function') updatePage7Totals();

            // Copy staff bank details AFTER updateStaffTotals/syncPage7To8 so they are preserved on Page 8
            combinedStaff.forEach((st, i) => {
                const bankStr = fmtBank(st);
                if (i === 0) {
                    setVal('p8-exp-bank', bankStr);
                    setVal('p8-exp-acc', st.acno);
                    setVal('p8-exp-ifsc', st.ifsc);
                } else if (i === 1) {
                    setVal('p8-lab1-bank', bankStr);
                    setVal('p8-lab1-acc', st.acno);
                    setVal('p8-lab1-ifsc', st.ifsc);
                } else if (i === 2) {
                    setVal('p8-lab2-bank', bankStr);
                    setVal('p8-lab2-acc', st.acno);
                    setVal('p8-lab2-ifsc', st.ifsc);
                }
            });

            if (typeof window.updateExecutiveStats === 'function') window.updateExecutiveStats();

            const badge = document.getElementById('enter-sync-badge');
            if (badge) {
                badge.textContent = 'Synced to Sheets 1–8 ✓';
            }
        };

        // Render helpers for Enter Portal
        const fillClassSelect = () => {
            const sel = document.getElementById('enter-selClass');
            if (!sel) return;
            sel.innerHTML = S.rates.a5.map(x => `<option value="${x.id}">${esc(x.label)} – ₹${x.rate}</option>`).join("");
            sel.value = S.exam.classId || 'a3';
        };

        const updCand = () => {
            const p = document.getElementById('enter-candPresent');
            const t = document.getElementById('enter-candTotal');
            const w = document.getElementById('enter-candWarn');
            if (!p || !t) return;
            const pres = candPresent();
            p.value = pres;
            t.value = pres;
            const nn = candNums();
            const bad = nn.abs > nn.cand + nn.ot;
            if (w) w.innerHTML = bad ? `<div class="enter-warn" style="margin-top:8px">Absent candidates are more than programme + out of turn. Please check the numbers.</div>` : '';
        };

        const bindCandLock = () => {
            const u = attUsed();
            const n = candNums();
            [['exam.cand', 'cand'], ['exam.outTurn', 'ot'], ['exam.absent', 'abs']].forEach(([k, f]) => {
                const el = portal.querySelector(`[data-ek="${k}"]`);
                if (!el) return;
                el.disabled = u;
                el.value = u ? n[f] : (getK(k) ?? '');
            });
            const nt = document.getElementById('enter-candAttNote');
            if (nt) nt.innerHTML = u ? `<div class="enter-okb" style="margin-top:8px">These numbers are taken from the <b>4. Attendance</b> tab (${attSeats().length} seat numbers entered).</div>` : '';
        };

        const exWarn = () => {
            const el = document.getElementById('enter-exWarn');
            if (!el) return;
            const n = S.examiners.length, req = reqExaminers();
            const ext = S.examiners.filter(x => x.type === 'External').length;
            const setters = S.examiners.filter(x => x.setter).length;
            const msgs = [];
            if (n && n !== req) msgs.push(`A ${S.exam.credits}-credit practical needs <b>${req}</b> examiner${req > 1 ? 's' : ''} (${req === 2 ? '1 External + 1 Internal' : '1 examiner'}). ${n} entered.`);
            if (req === 2 && n === 2 && ext !== 1) msgs.push('For a 4-credit paper, enter 1 External and 1 Internal examiner.');
            if (setters > 1) msgs.push('More than one examiner is marked as paper setter.');
            if (setters === 1) {
                const s = S.examiners.find(x => x.setter);
                if (s && s.type === 'Internal' && ext > 0) msgs.push('An external examiner is appointed, so by rule the external examiner sets the paper.');
            }
            if (setters && !qpEligible()) msgs.push('Paper setter is marked, but paper setting cannot be paid here. ' + qpRule());
            el.innerHTML = msgs.length ? `<div class="enter-warn">${msgs.join('<br>')}</div>` : (n ? `<div class="enter-okb">Examiner allocation matches the ${S.exam.credits}-credit rule.</div>` : '');
        };

        const updExAmt = (i) => {
            const el = document.getElementById(`enter-exAmt${i}`);
            if (el && S.examiners[i]) el.textContent = `Total ₹ ${rs(calcEx(S.examiners[i]).total)}`;
        };

        const renderEx = () => {
            const box = document.getElementById('enter-exList');
            if (!box) return;
            if (!S.examiners.length) {
                box.innerHTML = `<p style="color:#64748b;font-size:13px;">No examiners yet. Click “+ Add External Examiner” or “+ Add Internal Examiner”.</p>`;
                exWarn();
                return;
            }
            box.innerHTML = S.examiners.map((x, i) => {
                const ext = x.type === 'External', d = f => `data-ex="${i}:${f}"`;
                const kmOn = ext && ['petrol', 'diesel', 'bike'].includes(x.taMode);
                const busOn = ext && x.taMode === 'bus';
                return `<div class="enter-person">
                    <div class="enter-ph"><b>Examiner ${i + 1}</b><span class="enter-pill">${x.type}</span><span class="enter-amt" id="enter-exAmt${i}"></span><button type="button" class="enter-btn-del" data-delex="${i}">Remove</button></div>
                    <div class="enter-vform">
                        <label>Name<input ${d('name')} value="${esc(x.name)}" placeholder="Dr. Full Name"></label>
                        <label>Gender<select ${d('gender')}><option value="M" ${x.gender !== 'F' ? 'selected' : ''}>Male</option><option value="F" ${x.gender === 'F' ? 'selected' : ''}>Female</option></select></label>
                        <label>Designation<select ${d('desig')}>${Object.entries(DESIG).map(([k, v]) => `<option value="${k}" ${x.desig === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
                        <label>Type<select ${d('type')}><option ${ext ? 'selected' : ''}>External</option><option ${!ext ? 'selected' : ''}>Internal</option></select></label>
                        <label>College / address<input ${d('college')} value="${esc(x.college)}"></label>
                        <label>Students assessed<input type="number" min="0" ${d('students')} value="${esc(x.students)}" placeholder="${candPresent()} (from exam)"></label>
                        <label>Exam days attended<input type="number" min="0" ${d('examDays')} value="${esc(x.examDays)}" placeholder="${esc(S.exam.examDays)} (from exam)"></label>
                        <label class="enter-chk"><input type="checkbox" ${d('setter')} ${x.setter && qpEligible() ? 'checked' : ''} ${qpEligible() ? '' : 'disabled'}> Paper setter${qpEligible() ? '' : ` <span class="enter-note" style="margin:0">(not allowed: ${qpRule()})</span>`}</label>
                        <label>No. of question paper sets<input type="number" min="0" ${d('sets')} value="${esc(x.sets)}" placeholder="${Math.max(1, num(S.exam.credits) / 2)} (by credits)"></label>
                        <label>Mobile No.<input ${d('mobile')} value="${esc(x.mobile)}"></label>
                        <label>Email<input type="email" ${d('email')} value="${esc(x.email)}" placeholder="name@example.com"></label>
                        <label>Bank name<input ${d('bank')} value="${esc(x.bank)}"></label>
                        <label>Bank A/c No.<input ${d('acno')} value="${esc(x.acno)}"></label>
                        <label>Branch<input ${d('branch')} value="${esc(x.branch || '')}"></label>
                        <label>IFSC<input ${d('ifsc')} value="${esc(x.ifsc)}" placeholder="SBIN0001234"></label>
                        ${ext ? `
                        <label>Certificate wording<select ${d('wording')}>${CERTSTYLE.map((v, k) => `<option value="${k}" ${String(x.wording) === String(k) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
                        <label>Inspection days<input type="number" min="0" ${d('inspDays')} value="${esc(x.inspDays)}"></label>
                        <label>TA mode<select ${d('taMode')}>${Object.entries(TAMODE).map(([k, v]) => `<option value="${k}" ${x.taMode === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
                        ${kmOn ? `<label>Distance one way (km)<input type="number" min="0" ${d('km')} value="${esc(x.km)}"></label>` : ''}
                        ${busOn ? `<label>Bus/Train fare, to &amp; fro (₹)<input type="number" min="0" ${d('fare')} value="${esc(x.fare)}"></label>` : ''}
                        ${busOn || kmOn ? `<label class="enter-chk"><input type="checkbox" ${d('localAdd')} ${x.localAdd ? 'checked' : ''}> Add local conveyance ₹${S.rates.ta.local} per day (daily travel)</label>` : ''}
                        ` : ''}
                    </div>
                </div>`;
            }).join('');
            S.examiners.forEach((_, i) => updExAmt(i));
            exWarn();
        };

        const updStAmt = (i) => {
            const el = document.getElementById(`enter-stAmt${i}`);
            if (el && S.staff[i]) el.textContent = `Amount ₹ ${rs(staffAmt(S.staff[i]))}`;
        };

        const renderSt = () => {
            const box = document.getElementById('enter-stList');
            if (!box) return;
            if (!S.staff.length) {
                box.innerHTML = `<p style="color:#64748b;font-size:13px;">No staff yet. Click “+ Add person”.</p>`;
                return;
            }
            box.innerHTML = S.staff.map((x, i) => {
                const d = f => `data-st="${i}:${f}"`;
                return `<div class="enter-person">
                    <div class="enter-ph"><b>Person ${i + 1}</b><span class="enter-amt" id="enter-stAmt${i}"></span><button type="button" class="enter-btn-del" data-delst="${i}">Remove</button></div>
                    <div class="enter-vform">
                        <label>Name<input ${d('name')} value="${esc(x.name)}"></label>
                        <label>Designation<select ${d('role')}>${Object.entries(ROLES).map(([k, v]) => `<option value="${k}" ${x.role === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
                        <label>Dates of examination worked<input ${d('examDates')} value="${esc(x.examDates)}" placeholder="DD/MM/YYYY"></label>
                        <label>Dates of preparation<input ${d('prepDates')} value="${esc(x.prepDates)}" placeholder="YYYY-MM-DD"></label>
                        <label>Dates of cleaning<input ${d('cleanDates')} value="${esc(x.cleanDates)}" placeholder="YYYY-MM-DD"></label>
                        <label>Exam days (a)<input type="number" min="0" ${d('a')} value="${esc(x.a)}"></label>
                        <label>Preparation days (b)<input type="number" min="0" ${d('b')} value="${esc(x.b)}"></label>
                        <label>Cleaning days (c)<input type="number" min="0" ${d('c')} value="${esc(x.c)}"></label>
                        <label>Rate per day (₹, Annexure 8)<input value="${S.rates.lab[x.role]}" disabled></label>
                        <label>Bank name<input ${d('bank')} value="${esc(x.bank || '')}"></label>
                        <label>Branch<input ${d('branch')} value="${esc(x.branch || '')}"></label>
                        <label>IFSC<input ${d('ifsc')} value="${esc(x.ifsc || '')}" placeholder="SBIN0001234"></label>
                        <label>Bank A/c No.<input ${d('acno')} value="${esc(x.acno || '')}"></label>
                    </div>
                </div>`;
            }).join('');
            S.staff.forEach((_, i) => updStAmt(i));
        };

        const updAttInfo = () => {
            const el = document.getElementById('enter-attInfo');
            if (!el) return;
            const n = candNums();
            const pres = candPresent();
            el.innerHTML = `<div class="enter-okb">Batches: <b>${(S.att.batches || []).length}</b> · Called: <b>${n.cand}</b> · Present: <b>${pres}</b> · Out of turn: <b>${n.ot}</b> · Absent: <b>${n.abs}</b></div>`;
        };

        const renderAtt = () => {
            const batBox = document.getElementById('enter-attBatches');
            if (!batBox) return;
            batBox.innerHTML = (S.att.batches || []).map((b, i) => `<tr>
                <td><input data-bt="${i}:b" value="${esc(b.b)}" placeholder="I"></td>
                <td><input data-bt="${i}:date" value="${esc(b.date)}" placeholder="DD/MM/YYYY"></td>
                <td><input data-bt="${i}:time" value="${esc(b.time)}" placeholder="08.00 am - 01.30 pm"></td>
                <td><input data-bt="${i}:called" value="${esc(b.called ?? '')}" placeholder="0"></td>
                <td><input data-bt="${i}:present" value="${esc(b.present ?? '')}" placeholder="0 or seat nos."></td>
                <td><input data-bt="${i}:outTurn" value="${esc(b.outTurn ?? '')}" placeholder="Nil / seat nos."></td>
                <td><input data-bt="${i}:absent" value="${esc(b.absent ?? '')}" placeholder="- / seat nos."></td>
                <td style="text-align:center;">${S.att.batches.length > 1 ? `<button type="button" class="enter-btn-del" data-delb="${i}" title="Remove batch row">&times;</button>` : ''}</td>
            </tr>`).join('');
            updAttInfo();
        };

        const renderRates = () => {
            const gA5 = document.getElementById('enter-gA5');
            const gA8 = document.getElementById('enter-gA8');
            const gOther = document.getElementById('enter-gOther');
            if (gA5) gA5.innerHTML = S.rates.a5.map((x, i) => `<label>${i + 1}. ${esc(x.label)}<input type="number" value="${x.rate}" disabled></label>`).join('');
            const f = (k, l) => `<label>${l}<input type="number" value="${getK('rates.' + k)}" disabled></label>`;
            if (gA8) gA8.innerHTML = f('lab.supervisor', 'Laboratory Supervisor') + f('lab.expert', 'Expert Practical Assistant') + f('lab.labasst', 'Lab Assistant') + f('lab.field', 'Field Collector / Machine / Storekeeper') + f('lab.peon', 'Peon / Lab Attendant') + f('da.asst', 'DA – Asst. Professor (per day)') + f('da.assoc', 'DA – Assoc. Prof. & Professor (per day)');
            if (gOther) gOther.innerHTML = f('qp.ug', 'Practical paper setting UG (per set)') + f('qp.pg', 'Practical paper setting PG (per set)') + f('ta.local', 'Local conveyance / auto (per day)') + f('ta.petrol', 'Car – petrol (per km)') + f('ta.diesel', 'Car – diesel (per km)') + f('ta.bike', 'Bike (per km)');
        };

        const bindFields = () => {
            portal.querySelectorAll('[data-ek]').forEach(el => {
                const v = getK(el.dataset.ek);
                if (el.type === 'checkbox') el.checked = !!v;
                else el.value = v ?? '';
            });
            updCand();
            bindCandLock();
        };

        const switchEnterView = (viewId, scrollToEnter = false) => {
            document.querySelectorAll('.enter-tab[data-enter-view]').forEach(b => b.classList.toggle('on', b.dataset.enterView === viewId));
            portal.querySelectorAll('.enter-view').forEach(v => v.classList.toggle('on', v.id === viewId));
            if (scrollToEnter) {
                portal.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };

        document.addEventListener('click', (e) => {
            const tab = e.target.closest('.enter-tab[data-enter-view]');
            if (tab) { switchEnterView(tab.dataset.enterView, true); return; }
        });

        portal.addEventListener('click', (e) => {
            const nxt = e.target.closest('[data-enter-next]');
            if (nxt) { switchEnterView(nxt.dataset.enterNext, true); return; }

            const delEx = e.target.closest('[data-delex]');
            if (delEx) { S.examiners.splice(+delEx.dataset.delex, 1); renderEx(); saveEnter(); syncEnterToPages(); return; }
            const delSt = e.target.closest('[data-delst]');
            if (delSt) { S.staff.splice(+delSt.dataset.delst, 1); renderSt(); saveEnter(); syncEnterToPages(); return; }
            const delB = e.target.closest('[data-delb]');
            if (delB) { S.att.batches.splice(+delB.dataset.delb, 1); renderAtt(); saveEnter(); syncEnterToPages(); return; }
        });

        document.getElementById('enter-addExt')?.addEventListener('click', () => {
            S.examiners.push(newExaminer());
            renderEx(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-addInt')?.addEventListener('click', () => {
            S.examiners.push({ ...newExaminer(), type: 'Internal', college: S.exam.college, inspDays: 0, taMode: 'none', localAdd: false });
            renderEx(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-addSt')?.addEventListener('click', () => {
            const last = S.staff[S.staff.length - 1], n = newStaff();
            if (last) ['examDates', 'prepDates', 'cleanDates', 'a', 'b', 'c'].forEach(k => n[k] = last[k]);
            else { n.examDates = S.exam.examDates || ''; n.a = num(S.exam.examDays) || 0; }
            S.staff.push(n);
            renderSt(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-addBatch')?.addEventListener('click', () => {
            const rom = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
            const nextB = rom[S.att.batches.length] || String(S.att.batches.length + 1);
            S.att.batches.push({ b: nextB, date: '', time: '', called: '', present: '', outTurn: '', absent: '' });
            renderAtt(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-rng-apply')?.addEventListener('click', () => {
            const fromIdx = Math.max(1, parseInt(document.getElementById('enter-rng-from')?.value, 10) || 1) - 1;
            const toIdx = Math.min(180, parseInt(document.getElementById('enter-rng-to')?.value, 10) || 1) - 1;
            const targetB = document.getElementById('enter-rng-batch')?.value || 'I';
            for (let i = Math.min(fromIdx, toIdx); i <= Math.max(fromIdx, toIdx); i++) {
                if (S.att.seats[i]) S.att.seats[i].b = targetB;
            }
            renderAtt(); updCand(); bindCandLock(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-clrSeats')?.addEventListener('click', () => {
            S.att.seats = blankAtt().seats;
            renderAtt(); updCand(); bindCandLock(); saveEnter(); syncEnterToPages();
        });
        document.getElementById('enter-submit-att')?.addEventListener('click', () => {
            updCand();
            updAttInfo();
            saveEnter();
            syncEnterToPages();
            if (typeof debouncedSave === 'function') debouncedSave();
            const info = document.getElementById('enter-attInfo');
            if (info) {
                const n = candNums();
                info.innerHTML = `<div class="enter-okb"><b>Submitted to Main Sheet (Sheet 1)!</b> Batches: <b>${(S.att.batches || []).length}</b> · Called: <b>${n.cand}</b> · Present: <b>${candPresent()}</b> · Out of turn: <b>${n.ot}</b> · Absent: <b>${n.abs}</b></div>`;
            }
        });
        document.getElementById('enter-load-sample')?.addEventListener('click', () => {
            S = sampleState();
            fillClassSelect(); bindFields(); renderEx(); renderSt(); renderAtt();
            saveEnter(); syncEnterToPages();
            if (typeof debouncedSave === 'function') debouncedSave();
        });

        const handleEnterInput = (ev) => {
            const el = ev.target;
            if (!portal.contains(el)) return;
            const val = el.type === 'checkbox' ? el.checked : el.value;
            if (el.dataset.ek) {
                setK(el.dataset.ek, val);
                updCand();
                if (['exam.level', 'exam.credits', 'exam.cand', 'exam.outTurn', 'exam.absent', 'exam.examDays', 'exam.subject', 'exam.vertical'].includes(el.dataset.ek)) {
                    renderEx();
                }
                saveEnter();
                syncEnterToPages();
            } else if (el.dataset.ex) {
                const [i, f] = el.dataset.ex.split(':');
                S.examiners[i][f] = val;
                if (f === 'type') {
                    const x = S.examiners[i];
                    if (val === 'Internal') { x.taMode = 'none'; x.inspDays = 0; x.localAdd = false; }
                    else if (x.taMode === 'none') { x.taMode = 'bus'; x.inspDays = 1; }
                }
                if (f === 'type' || f === 'taMode') renderEx();
                else updExAmt(i);
                exWarn();
                saveEnter();
                syncEnterToPages();
            } else if (el.dataset.st) {
                const [i, f] = el.dataset.st.split(':');
                S.staff[i][f] = val;
                if (['examDates', 'prepDates', 'cleanDates', 'a', 'b', 'c'].includes(f) && +i === 0) {
                    S.staff.forEach((y, j) => {
                        if (j > 0) {
                            y[f] = val;
                            const inp = portal.querySelector(`[data-st="${j}:${f}"]`);
                            if (inp) inp.value = val;
                            updStAmt(j);
                        }
                    });
                }
                if (f === 'role') renderSt();
                else updStAmt(i);
                saveEnter();
                syncEnterToPages();
            } else if (el.dataset.at) {
                const [i, f] = el.dataset.at.split(':');
                if (f === 'no') el.value = el.value.replace(/\D/g, '').slice(0, 6);
                S.att.seats[i][f] = el.value;
                if (f === 'st' || f === 'no') {
                    const seatDiv = el.closest('.enter-seat');
                    if (seatDiv) seatDiv.className = 'enter-seat ' + (S.att.seats[i].no ? ('st' + S.att.seats[i].st) : '');
                }
                if (!S.att.seats[i].b) S.att.seats[i].b = (S.att.batches[0] || {}).b || 'I';
                updAttInfo();
                updCand();
                bindCandLock();
                saveEnter();
                syncEnterToPages();
            } else if (el.dataset.bt) {
                const [i, f] = el.dataset.bt.split(':');
                const old = S.att.batches[i][f];
                S.att.batches[i][f] = val;
                if (f === 'b') {
                    S.att.seats.forEach(x => { if (x.b === old) x.b = val; });
                }
                updCand();
                updAttInfo();
                saveEnter();
                syncEnterToPages();
            }
        };

        portal.addEventListener('input', handleEnterInput);
        portal.addEventListener('change', (ev) => {
            handleEnterInput(ev);
            if (ev.target.dataset && ev.target.dataset.bt && ev.target.dataset.bt.endsWith(':b')) renderAtt();
        });

        // Initial render
        fillClassSelect();
        bindFields();
        renderEx();
        renderSt();
        renderAtt();
        renderRates();

        // Only auto-sync on load if user has previously entered data in Enter portal
        if (localStorage.getItem(ENTER_KEY)) {
            setTimeout(syncEnterToPages, 150);
        }

        // Hook clearAllBillData to also reset Enter portal
        const origClear = window.clearAllBillData;
        if (typeof origClear === 'function') {
            window.clearAllBillData = () => {
                origClear();
                if (!localStorage.getItem('exam_bill_data')) {
                    localStorage.removeItem(ENTER_KEY);
                    S = blankState();
                    fillClassSelect();
                    bindFields();
                    renderEx();
                    renderSt();
                    renderAtt();
                }
            };
        }
    })();
});
