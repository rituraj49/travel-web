import * as React from "react";
import { Popover, TextField } from "@mui/material";
import { DateCalendar, PickersDay } from "@mui/x-date-pickers";
import { isAfter, isBefore, isSameDay, startOfToday } from "date-fns";
import { formatDateRangeShort } from "../../utils/dateFormatter";

interface DateRangePickerProps {
    startDate: Date | null;
    setStartDate: (x: any) => {};
    endDate: Date | null;
    setEndDate: (x: any) => {};
    sx?: any;
    oneWay?: boolean;
}
export default function DateRangePicker(
    { startDate, setStartDate, endDate, setEndDate, sx, oneWay = false }: DateRangePickerProps
) {
    const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
    const [hoverDate, setHoverDate] = React.useState<Date | null>(null);

    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelectDate = (date: Date | null) => {
        if (!date) return;

        const today = startOfToday();
        if (isBefore(date, today)) {
            return;
        }

        if (oneWay) {
            // One-way: only set start date and close immediately
            setStartDate(date);
            setEndDate(null);
            handleClose();
        } else {
            if (!startDate || (startDate && endDate)) {
                // first click resets the range
                setStartDate(date);
                setEndDate(null);
            } else if (startDate && !endDate) {
                if (date) {
                    if (isBefore(date, startDate)) {
                        setEndDate(startDate);
                        setStartDate(date);
                    } else {
                        setEndDate(date);
                    }
                }
                handleClose();
            }
        }
    };

    const renderDay = (pickersDayProps: any) => {
        const { day } = pickersDayProps;
        const isSelectedStart = startDate && isSameDay(day, startDate);
        const isSelectedEnd = endDate && isSameDay(day, endDate);
        const inRange =
            startDate &&
            (endDate || hoverDate) &&
            isAfter(day, startDate) &&
            isBefore(day, endDate || hoverDate!);

        return (
            <PickersDay
                {...pickersDayProps}
                onMouseEnter={() => setHoverDate(day)}
                sx={{
                    bgcolor: isSelectedStart || isSelectedEnd ? "primary.main" : inRange ? "primary.light" : undefined,
                    color: isSelectedStart || isSelectedEnd ? "white" : undefined,
                    borderRadius: isSelectedStart || isSelectedEnd ? "50%" : 0,
                }}
            />
        );
    };

    const formatRange = () => {
        if (!startDate && !endDate) return "Select dates";
        if (startDate && !endDate) return formatDateRangeShort(startDate);
        if (startDate && endDate)
            return `${formatDateRangeShort(startDate)} – ${formatDateRangeShort(endDate)}`;
        return "Select dates";
    };

    return (
        <>
            {/* <Button onClick={handleClick} variant="outlined">
                {startDate
                ? endDate
                    ? `${startDate.toDateString()} → ${endDate.toDateString()}`
                    : startDate.toDateString()
                : "Select Dates"}
            </Button> */}
            <TextField
                fullWidth
                onClick={handleClick}
                value={formatRange()}
                sx={{
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    '& .MuiInputBase-root': { height: '100%', cursor: 'pointer', outline: 'none' },
                    '& .MuiInput-underline:before': { borderBottom: 'none' },
                    '& .MuiInput-underline:after': { borderBottom: 'none' },
                    '& .MuiInput-underline:hover:not(.Mui-disabled):before': { borderBottom: 'none' },
                    '& .MuiInputBase-input': { fontWeight: 600, color: '#1e293b', textAlign: 'center' },
                    ...sx
                }}
                variant="standard"
                slotProps={{
                    input: {
                        readOnly: true,
                        autoComplete: 'off'
                    }
                }}
            />
            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
                <DateCalendar
                    onChange={handleSelectDate}
                    slots={{ day: renderDay }}
                />
            </Popover>
        </>
    );
}
