import * as React from "react";
import { Box, Popover, TextField } from "@mui/material";
import { DateCalendar, PickersDay } from "@mui/x-date-pickers";
import { isAfter, isBefore, isSameDay, startOfToday } from "date-fns";
import { formatDateRangeShort } from "../../utils/dateFormatter";

interface DateRangePickerProps {
    startDate: Date | null;
    setStartDate: (x: any) => {};
    endDate: Date | null;
    setEndDate: (x: any) => {};
    fontSize?: string;
    oneWay?: boolean;
}
export default function DateRangePicker(
    {startDate, setStartDate, endDate, setEndDate, fontSize, oneWay = false}: DateRangePickerProps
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
        
        // Prevent selecting past dates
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
            // Round trip: allow selecting both dates
            if (!startDate || (startDate && endDate)) {
                // first click resets the range
                setStartDate(date);
                setEndDate(null);
            } else if (startDate && !endDate) {
                if(date) {
                    // Ensure return date is not before today
                    if (isBefore(date, today)) {
                        return;
                    }
                    // If return date is before start date, swap them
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
        const today = startOfToday();
        const isPastDate = isBefore(day, today);
        // When selecting return date, also disable dates before start date
        const isBeforeStartDate = !oneWay && startDate && !endDate && isBefore(day, startDate);
        const isSelectedStart = startDate && isSameDay(day, startDate);
        const isSelectedEnd = !oneWay && endDate && isSameDay(day, endDate);
        const inRange = !oneWay &&
        startDate &&
        (endDate || hoverDate) &&
        isAfter(day, startDate) &&
        isBefore(day, endDate || hoverDate!);

    return (
        <PickersDay
              {...pickersDayProps}
              disabled={isPastDate || isBeforeStartDate}
              onMouseEnter={oneWay ? undefined : () => setHoverDate(day)}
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
                onClick={handleClick}
                value={formatRange()}
                size="small"
                sx={{
                    width: '100%',
                    '& .MuiInputBase-root': {
                        height: { xs: '32px', sm: '40px' },
                        fontSize: fontSize || { xs: '0.65rem', sm: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                        fontSize: fontSize || { xs: '0.65rem', sm: '1rem' },
                        padding: { xs: '5px 8px', sm: '10px 14px' },
                        height: { xs: '32px', sm: '40px' },
                        cursor: 'pointer'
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
                minDate={startDate && !endDate && !oneWay ? startDate : startOfToday()}
                />
            </Popover>
        </>
    );
}
